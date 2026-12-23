#!/usr/bin/env node
import { parseArgs } from "node:util";
import { readFile, writeFile } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { EvoostDataClient, EvoostDataError, operationCatalog } from "@evoost-ai/data-sdk";
import type {
  ClientOptions,
  OperationId,
  OperationParameters,
  QueryValue,
  RowQuery,
} from "@evoost-ai/data-sdk";
import { commands, completion, help, options, textHelp } from "./help.js";
import { formatOutput } from "./format.js";

const controller = new AbortController();
// A closed downstream pipe is an output failure, not an uncaught EventEmitter exception.
process.stdout.on("error", () => {});
const stdout = (value: string) =>
  new Promise<void>((resolve, reject) => {
    process.stdout.write(value, (error) => (error ? reject(error) : resolve()));
  });
const interrupt = () => controller.abort();
process.once("SIGINT", interrupt);
process.once("SIGTERM", interrupt);
const request = { signal: controller.signal };
const usage = (message: string): never => {
  throw new EvoostDataError("INVALID_CONFIG", message);
};
const number = (value: string | undefined, name: string): number | undefined => {
  if (value === undefined) return undefined;
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)))
    usage(`${name} must be a nonnegative integer.`);
  return Number(value);
};
const pairs = (values: string[] = []): Record<string, string> => {
  const result: Record<string, string> = Object.create(null) as Record<string, string>;
  for (const value of values) {
    const at = value.indexOf("=");
    if (at < 1) usage(`Expected name=value, received '${value}'.`);
    const key = value.slice(0, at);
    if (Object.hasOwn(result, key))
      usage(`Duplicate parameter '${key}'. Use a comma-separated _in filter where appropriate.`);
    result[key] = value.slice(at + 1);
  }
  return result;
};
const defined = <T extends Record<string, unknown>>(value: T) =>
  Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined)) as {
    [K in keyof T]?: Exclude<T[K], undefined>;
  };

async function main() {
  const parsed = (() => {
    try {
      return parseArgs({ options, allowPositionals: true, strict: true });
    } catch (error) {
      return usage(error instanceof Error ? error.message : String(error));
    }
  })();
  const { values: flags, positionals } = parsed;
  if (flags.version) {
    const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8")) as {
      version: string;
    };
    await stdout(pkg.version + "\n");
    return;
  }
  if (flags.help || !positionals.length) {
    await stdout(flags.json ? JSON.stringify(help, null, 2) + "\n" : textHelp());
    return;
  }
  const [command, ...args] = positionals;
  if (!command || !Object.hasOwn(commands, command))
    usage(`Unknown command '${command ?? ""}'. Use --help.`);
  const common = ["help", "version", "json", "base-url", "timeout", "retries", "format", "output"];
  const allowed: Record<string, string[]> = {
    countries: [],
    datasets: ["country", "topic"],
    territory: ["country", "limit"],
    compare: [],
    series: ["dataset", "measure", "territories", "from", "to", "revision"],
    query: [
      "dataset",
      "filter",
      "columns",
      "order-by",
      "order",
      "limit",
      "offset",
      "all",
      "max-pages",
    ],
    findings: [],
    indices: ["country"],
    capabilities: [],
    api: ["path", "param"],
    download: ["dataset", "revision"],
    completion: [],
  };
  for (const flag of Object.keys(flags)) {
    if (!common.includes(flag) && !allowed[command!]?.includes(flag))
      usage(`--${flag} is not supported by ${command}.`);
  }
  if (command === "completion") {
    if (args.length !== 1 || !["bash", "zsh", "fish"].includes(args[0]!))
      usage("Use completion bash|zsh|fish.");
    await stdout(completion(args[0]!));
    return;
  }
  const format = flags.json ? "json" : (flags.format ?? "json");
  if (!["json", "csv", "table"].includes(format)) usage("Use --format json|csv|table.");
  if (!["territory", "compare", "findings", "api"].includes(command!) && args.length)
    usage(`${command} takes no positional arguments.`);
  const config: ClientOptions = {
    ...(flags["base-url"] === undefined ? {} : { baseUrl: flags["base-url"] }),
    ...(flags.timeout === undefined ? {} : { timeoutMs: number(flags.timeout, "--timeout")! }),
    ...(flags.retries === undefined ? {} : { maxRetries: number(flags.retries, "--retries")! }),
  };
  const client = new EvoostDataClient(config);
  const requiredDataset = () => flags.dataset || usage("--dataset ID is required.");
  let data: unknown;
  switch (command) {
    case "countries":
      data = await client.listCountries(request);
      break;
    case "datasets":
      data = await client.listDatasets(
        defined({ country: flags.country, topic: flags.topic }),
        request,
      );
      break;
    case "territory":
      if (args.length !== 1) usage("Use territory NAME or territory EXACT_ID.");
      data = args[0]!.includes(":")
        ? await client.getTerritory(args[0]!, {}, request)
        : await client.searchTerritories(
            defined({
              q: args[0],
              country: flags.country,
              limit: number(flags.limit, "--limit") ?? 500,
            }),
            request,
          );
      if (
        typeof data === "object" &&
        data &&
        "count" in data &&
        data.count === (number(flags.limit, "--limit") ?? 500)
      )
        process.stderr.write(
          "Search reached its cap; the API does not provide offset pagination for territory search. Narrow the name or country. No match was selected.\n",
        );
      break;
    case "compare":
      data = await client.compareTerritories(args, request);
      break;
    case "series": {
      const dataset = requiredDataset();
      if (!flags.measure && !flags.territories)
        data = await client.listSeries(defined({ dataset, revision: flags.revision }), request);
      else {
        if (!flags.measure || !flags.territories)
          usage(
            "Series values require both --measure and --territories; use --dataset alone to discover them.",
          );
        data = await client.getSeries(
          {
            dataset,
            measure: flags.measure!,
            territories: flags.territories!,
            ...defined({ from: flags.from, to: flags.to, revision: flags.revision }),
          },
          request,
        );
      }
      break;
    }
    case "query": {
      const dataset = requiredDataset();
      if (flags.order !== undefined && flags.order !== "asc" && flags.order !== "desc")
        usage("--order must be asc or desc.");
      const filters = pairs(flags.filter);
      if (
        Object.keys(filters).some((key) =>
          ["columns", "order_by", "order", "limit", "offset"].includes(key),
        )
      )
        usage(
          "Use the dedicated pagination/selection flags, not --filter, for reserved query keys.",
        );
      const query: RowQuery = {
        ...filters,
        ...defined({
          columns: flags.columns,
          order_by: flags["order-by"],
          order: flags.order as "asc" | "desc" | undefined,
          limit: number(flags.limit, "--limit"),
          offset: number(flags.offset, "--offset"),
        }),
      };
      if (flags.all) {
        const maxPages = number(flags["max-pages"], "--max-pages");
        const pages = client.iteratePages(dataset, query, {
          ...request,
          ...(maxPages === undefined ? {} : { maxPages }),
        });
        let result: Awaited<ReturnType<typeof client.queryRows>> | undefined;
        for await (const page of pages) {
          if (!result) result = { ...page, rows: [...page.rows] };
          else result.rows.push(...page.rows);
        }
        if (!result) throw new EvoostDataError("PAGINATION_ERROR", "No page returned.");
        result.returned = result.rows.length;
        data = result;
      } else {
        if (flags["max-pages"]) usage("--max-pages requires --all.");
        data = await client.queryRows(dataset, query, request);
      }
      break;
    }
    case "findings":
      if (args.length > 1) usage("Use findings [SLUG].");
      data = args.length
        ? await client.getFinding(args[0]!, request)
        : await client.listFindings(request);
      break;
    case "indices": {
      const catalogue = await client.listDatasets(defined({ country: flags.country }), request);
      const datasets = catalogue.datasets.filter((dataset) =>
        /(?:^|[^\p{L}])(?:index|indices|índice|índices)(?=$|[^\p{L}])/iu.test(
          `${dataset.title.en} ${dataset.title.es} ${dataset.description.en} ${dataset.description.es}`,
        ),
      );
      data = {
        count: datasets.length,
        discovery:
          "Text match for index/índice in the live public dataset title or description; not a dedicated indices API or an investment ranking. Read each dataset's method.",
        datasets,
      };
      break;
    }
    case "capabilities":
      data = await client.capabilities(request);
      break;
    case "api": {
      if (args.length !== 1 || !Object.hasOwn(operationCatalog, args[0]!))
        usage("Use api OPERATION_ID; --help --json lists every operation.");
      const id = args[0] as OperationId;
      const path = pairs(flags.path);
      const query: Record<string, QueryValue> = pairs(flags.param);
      for (const entry of operationCatalog[id].parameters) {
        if (
          entry.in === "query" &&
          entry.schema.type === "integer" &&
          query[entry.name] !== undefined
        )
          query[entry.name] = number(String(query[entry.name]), entry.name)!;
      }
      const params = { path, query } as OperationParameters<typeof id>;
      const raw =
        (query["format"] !== undefined && query["format"] !== "json") ||
        !operationCatalog[id].mediaTypes.some((media) => media === "application/json");
      if (raw) {
        const stream = await client.operation(id, params, { ...request, responseType: "stream" });
        await streamOutput(stream, flags.output);
        return;
      }
      data = await client.operation(id, params, request);
      break;
    }
    case "download": {
      const id = requiredDataset();
      if (format === "table") usage("Downloads support csv or json, not table.");
      if (flags.revision && format !== "csv")
        usage("Immutable revision downloads are CSV; use --format csv.");
      const stream = flags.revision
        ? await client.operation(
            "downloadDatasetRevision",
            { path: { id, revision: flags.revision } },
            { ...request, responseType: "stream" },
          )
        : await client.operation(
            format === "csv" ? "downloadCsv" : "downloadJson",
            { path: { id } },
            { ...request, responseType: "stream" },
          );
      await streamOutput(stream, flags.output);
      return;
    }
  }
  const output = formatOutput(data, format as "json" | "csv" | "table");
  if (flags.output) await writeFile(flags.output, output);
  else await stdout(output);
}

async function streamOutput(stream: ReadableStream<Uint8Array>, destination?: string) {
  await pipeline(
    Readable.fromWeb(stream as import("node:stream/web").ReadableStream<Uint8Array>),
    destination ? createWriteStream(destination) : process.stdout,
    { signal: controller.signal },
  );
}

function exitCode(error: EvoostDataError): number {
  switch (error.code) {
    case "INVALID_CONFIG":
    case "AMBIGUOUS_TERRITORY":
      return 2;
    case "API_ERROR":
      return 3;
    case "NETWORK_ERROR":
    case "TIMEOUT":
      return 4;
    case "INVALID_RESPONSE":
    case "PAGINATION_ERROR":
      return 5;
    case "CANCELLED":
      return 130;
  }
}

try {
  await main();
} catch (error) {
  const failure = controller.signal.aborted
    ? new EvoostDataError("CANCELLED", "Request cancelled.")
    : error;
  process.stderr.write(
    JSON.stringify({
      error:
        failure instanceof EvoostDataError
          ? failure.toJSON()
          : {
              code: "INTERNAL_ERROR",
              message: failure instanceof Error ? failure.message : String(failure),
            },
    }) + "\n",
  );
  process.exitCode = failure instanceof EvoostDataError ? exitCode(failure) : 1;
} finally {
  process.removeListener("SIGINT", interrupt);
  process.removeListener("SIGTERM", interrupt);
}
