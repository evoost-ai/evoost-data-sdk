import { DEFAULT_BASE_URL, operationCatalog } from "./generated/operations.js";
import { EvoostDataError, invalid } from "./errors.js";
import type { ProblemDetails } from "./errors.js";
import type {
  ApiPath,
  ClientOptions,
  DataRow,
  JsonResult,
  OperationId,
  OperationParameters,
  PaginationOptions,
  PathOperation,
  Query,
  QueryValue,
  RequestOptions,
  ResponseMode,
  Result,
  RowPage,
  RowQuery,
} from "./types.js";

const transient = new Set([408, 429, 500, 502, 503, 504]);
type RuntimeParameters = { path?: Record<string, unknown>; query?: Record<string, unknown> };
type Parameter = { name: string; in: string; required: boolean; schema: Record<string, unknown> };
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const requireRecord = (value: unknown, name: string): void => {
  if (!isRecord(value)) invalid(`${name} must be an object.`);
};
const bounded = (value: number, name: string, min: number, max: number) => {
  if (!Number.isSafeInteger(value) || value < min || value > max)
    invalid(`${name} must be an integer from ${min} to ${max}.`);
  return value;
};
const cancelled = (cause?: unknown) =>
  new EvoostDataError("CANCELLED", "Request cancelled.", { cause });
const fold = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Mn}/gu, "")
    .toLowerCase()
    .trim();

export function retryAfterMilliseconds(value: string | null, now = Date.now()): number | undefined {
  if (value === null) return undefined;
  if (/^[+-]?\d+(?:\.\d+)?$/.test(value.trim())) {
    const milliseconds = Math.ceil(Number(value) * 1000);
    return /^\d/.test(value.trim()) && Number.isFinite(milliseconds) ? milliseconds : undefined;
  }
  const date = Date.parse(value);
  return Number.isNaN(date) ? undefined : Math.max(0, date - now);
}

async function wait(ms: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) throw cancelled(signal.reason);
  await new Promise<void>((resolve, reject) => {
    const finish = () => {
      signal?.removeEventListener("abort", abort);
      resolve();
    };
    const timer = setTimeout(finish, ms);
    const abort = () => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
      reject(cancelled(signal?.reason));
    };
    signal?.addEventListener("abort", abort, { once: true });
  });
}

export class EvoostDataClient {
  readonly baseUrl: string;
  private readonly fetcher: typeof globalThis.fetch;
  private readonly timeoutMs: number;
  private readonly maxRetries: number;
  private readonly retryDelayMs: number;
  private readonly maxRetryDelayMs: number;

  constructor(options: ClientOptions = {}) {
    requireRecord(options, "Client options");
    let base: URL;
    try {
      base = new URL(options.baseUrl ?? DEFAULT_BASE_URL);
    } catch {
      invalid("baseUrl must be an absolute HTTP(S) API URL.");
    }
    if (
      !["https:", "http:"].includes(base.protocol) ||
      base.username ||
      base.password ||
      base.search ||
      base.hash
    )
      invalid("baseUrl must be an HTTP(S) API URL without credentials, query or fragment.");
    this.baseUrl = base.href.replace(/\/+$/, "");
    this.fetcher = options.fetch ?? globalThis.fetch;
    if (typeof this.fetcher !== "function")
      invalid("A Fetch-compatible implementation is required.");
    this.timeoutMs = bounded(options.timeoutMs ?? 30_000, "timeoutMs", 1, 300_000);
    this.maxRetries = bounded(options.maxRetries ?? 2, "maxRetries", 0, 10);
    this.maxRetryDelayMs = bounded(options.maxRetryDelayMs ?? 10_000, "maxRetryDelayMs", 0, 60_000);
    this.retryDelayMs = bounded(
      options.retryDelayMs ?? 250,
      "retryDelayMs",
      0,
      this.maxRetryDelayMs,
    );
  }

  /** Full operationId coverage. Query keys and response fields come from the public OpenAPI. */
  operation<K extends OperationId, M extends ResponseMode = "json">(
    id: K,
    parameters: OperationParameters<K>,
    options?: RequestOptions<M>,
  ): Promise<Result<K, M>>;
  async operation(
    id: OperationId,
    parameters: RuntimeParameters = {},
    options: RequestOptions<ResponseMode> = {},
  ): Promise<unknown> {
    if (!Object.hasOwn(operationCatalog, id)) invalid(`Unknown operation: ${String(id)}.`);
    requireRecord(parameters, "Parameters");
    requireRecord(options, "Request options");
    if (
      options.signal !== undefined &&
      (typeof options.signal?.aborted !== "boolean" ||
        typeof options.signal?.addEventListener !== "function" ||
        typeof options.signal?.removeEventListener !== "function")
    )
      invalid("signal must be an AbortSignal.");
    const spec = operationCatalog[id];
    const path = parameters.path ?? {};
    const query = parameters.query ?? {};
    if (!isRecord(path) || !isRecord(query)) invalid("path and query must be objects.");
    const declarations: readonly Parameter[] = spec.parameters;
    for (const [location, values] of [
      ["path", path],
      ["query", query],
    ] as const) {
      for (const [key, value] of Object.entries(values)) {
        if (value === undefined) continue;
        const parameter = declarations.find((entry) => entry.in === location && entry.name === key);
        if (!parameter && !(location === "query" && spec.columnFilters))
          invalid(`Unknown ${location} parameter '${key}' for ${id}.`);
        if (
          !["string", "number", "boolean"].includes(typeof value) ||
          (typeof value === "number" && !Number.isFinite(value))
        )
          invalid(`Parameter '${key}' must be a finite scalar. JSON-encode structured filters.`);
        const schema = parameter?.schema;
        if (schema?.["enum"] && !(schema["enum"] as unknown[]).includes(value))
          invalid(`Invalid '${key}'; use ${(schema["enum"] as unknown[]).join(", ")}.`);
        if (schema?.["type"] === "integer")
          bounded(
            Number(value),
            key,
            Number(schema["minimum"] ?? 0),
            Number(schema["maximum"] ?? Number.MAX_SAFE_INTEGER),
          );
      }
    }
    for (const parameter of declarations) {
      const value = (parameter.in === "path" ? path : query)[parameter.name];
      if (parameter.required && (value === undefined || value === ""))
        invalid(`Missing ${parameter.in} parameter '${parameter.name}' for ${id}.`);
    }
    const mode = options.responseType ?? "json";
    if (!["json", "text", "response", "stream"].includes(mode)) invalid("Invalid responseType.");
    if (
      mode === "json" &&
      (!spec.mediaTypes.some((type) => type === "application/json") ||
        (query["format"] !== undefined && query["format"] !== "json"))
    )
      invalid(
        "This is a text/download response. Use responseType: 'text', 'stream' or 'response'.",
      );
    const resolved = spec.path.replace(/\{([^}]+)\}/g, (_, key: string) => {
      const value = String(path[key]);
      if (value === "." || value === ".." || /[/\\?#]/.test(value))
        invalid(`Invalid path segment '${key}'.`);
      return encodeURIComponent(value);
    });
    const url = new URL(this.baseUrl + (resolved === "/" ? "" : resolved));
    for (const [name, value] of Object.entries(query))
      if (value !== undefined) url.searchParams.set(name, String(value));
    const timeout = bounded(options.timeoutMs ?? this.timeoutMs, "timeoutMs", 1, 300_000);
    return this.execute(url, mode, timeout, options.signal);
  }

  /** Full OpenAPI path-template access, not an arbitrary-URL fetch. */
  get<P extends ApiPath, M extends ResponseMode = "json">(
    path: P,
    parameters: OperationParameters<PathOperation<P>>,
    options?: RequestOptions<M>,
  ): Promise<Result<PathOperation<P>, M>> {
    const id = (Object.keys(operationCatalog) as OperationId[]).find(
      (key) => operationCatalog[key].path === path,
    );
    if (!id) invalid(`Unknown API path: ${String(path)}.`);
    return this.operation(id, parameters as OperationParameters<typeof id>, options) as Promise<
      Result<PathOperation<P>, M>
    >;
  }

  private async execute(
    url: URL,
    mode: ResponseMode,
    timeout: number,
    signal?: AbortSignal,
  ): Promise<unknown> {
    for (let attempt = 0; ; attempt++) {
      if (signal?.aborted) throw cancelled(signal.reason);
      const controller = new AbortController();
      let streamOwnsCleanup = false;
      const onAbort = () => controller.abort(signal?.reason);
      signal?.addEventListener("abort", onAbort, { once: true });
      const timer = setTimeout(() => {
        controller.abort();
      }, timeout);
      const cleanup = () => {
        clearTimeout(timer);
        signal?.removeEventListener("abort", onAbort);
      };
      const abortError = (cause?: unknown) =>
        signal?.aborted
          ? cancelled(cause)
          : new EvoostDataError("TIMEOUT", `Request exceeded ${timeout} ms.`, { cause });
      let failure: EvoostDataError | undefined;
      try {
        const response = await this.fetcher(url, {
          method: "GET",
          credentials: "omit",
          headers: { accept: mode === "json" ? "application/json" : "*/*" },
          signal: controller.signal,
        });
        if (!response.ok) {
          let problem: ProblemDetails | undefined;
          const body = await response.text();
          try {
            const parsed: unknown = JSON.parse(body);
            if (isRecord(parsed)) problem = parsed;
          } catch {
            /* The edge can return plain text. */
          }
          const retryAfterMs = retryAfterMilliseconds(response.headers.get("retry-after"));
          throw new EvoostDataError(
            "API_ERROR",
            typeof problem?.detail === "string"
              ? problem.detail
              : `HTTP ${response.status}: ${response.statusText}`,
            {
              status: response.status,
              ...(problem ? { problem } : {}),
              ...(retryAfterMs === undefined ? {} : { retryAfterMs }),
            },
          );
        }
        if (mode === "text") return await response.text();
        if (mode === "json") {
          const contentType = response.headers.get("content-type")?.split(";")[0]?.trim();
          if (contentType !== "application/json" && !contentType?.endsWith("+json")) {
            await response.body?.cancel();
            throw new EvoostDataError(
              "INVALID_RESPONSE",
              `Expected JSON, received ${contentType ?? "no Content-Type"}.`,
            );
          }
          try {
            const value: unknown = await response.json();
            if (!isRecord(value))
              throw new EvoostDataError("INVALID_RESPONSE", "Expected a JSON object envelope.");
            return value;
          } catch (cause) {
            if (controller.signal.aborted) throw abortError(cause);
            if (cause instanceof EvoostDataError) throw cause;
            throw new EvoostDataError("INVALID_RESPONSE", "The API returned invalid JSON.", {
              cause,
            });
          }
        }
        if (!response.body) {
          if (mode === "response") return response;
          throw new EvoostDataError("INVALID_RESPONSE", "The download has no body.");
        }
        const reader = response.body.getReader();
        // Transfer the deadline and abort listener to the stream; do not buffer downloads.
        const stream = new ReadableStream<Uint8Array>({
          async pull(sink) {
            try {
              const result = await reader.read();
              if (result.done) {
                cleanup();
                sink.close();
              } else sink.enqueue(result.value);
            } catch (cause) {
              cleanup();
              sink.error(
                controller.signal.aborted
                  ? abortError(cause)
                  : new EvoostDataError("NETWORK_ERROR", "Download interrupted.", { cause }),
              );
            }
          },
          async cancel(reason) {
            cleanup();
            controller.abort(reason);
            await reader.cancel(reason);
          },
        });
        streamOwnsCleanup = true;
        return mode === "stream"
          ? stream
          : new Response(stream, {
              status: response.status,
              statusText: response.statusText,
              headers: response.headers,
            });
      } catch (cause) {
        failure = controller.signal.aborted
          ? abortError(cause)
          : cause instanceof EvoostDataError
            ? cause
            : new EvoostDataError("NETWORK_ERROR", "Could not reach eVoost Data.", { cause });
      } finally {
        if (!streamOwnsCleanup) cleanup();
      }
      const retryable =
        failure.code === "NETWORK_ERROR" ||
        failure.code === "TIMEOUT" ||
        (failure.code === "API_ERROR" && transient.has(failure.status ?? 0));
      if (
        !retryable ||
        attempt >= this.maxRetries ||
        (failure.retryAfterMs ?? 0) > this.maxRetryDelayMs
      )
        throw failure;
      const delay =
        failure.retryAfterMs ?? Math.min(this.maxRetryDelayMs, this.retryDelayMs * 2 ** attempt);
      await wait(delay, signal);
    }
  }

  listCountries(options?: RequestOptions) {
    return this.operation("listCountries", {}, options);
  }
  listDatasets(query: Query<"listDatasets"> = {}, options?: RequestOptions) {
    return this.operation("listDatasets", { query }, options);
  }
  getDataset(id: string, options?: RequestOptions) {
    return this.operation("getDataset", { path: { id } }, options);
  }
  async searchTerritories(query: Query<"findTerritories"> = {}, options?: RequestOptions) {
    const limit = query.limit ?? 500;
    const result = await this.operation("findTerritories", { query: { ...query, limit } }, options);
    return {
      ...result,
      search: { limit, possiblyTruncated: result.count >= limit, countIsReturnedOnly: true },
    };
  }
  getTerritory(id: string, query: Query<"getTerritory"> = {}, options?: RequestOptions) {
    return this.operation("getTerritory", { path: { id }, query }, options);
  }
  listFindings(options?: RequestOptions) {
    return this.operation("listFindings", {}, options);
  }
  getFinding(slug: string, options?: RequestOptions) {
    return this.operation("getFinding", { path: { slug } }, options);
  }
  listSeries(query: Query<"listSeries"> = {}, options?: RequestOptions) {
    return this.operation("listSeries", { query }, options);
  }
  getSeries(query: Query<"getSeries">, options?: RequestOptions) {
    return this.operation("getSeries", { query }, options);
  }
  queryRows(id: string, query: RowQuery = {}, options?: RequestOptions) {
    return this.operation("queryDataset", { path: { id }, query }, options);
  }
  downloadCsv(id: string, options?: RequestOptions<"stream">) {
    return this.operation("downloadCsv", { path: { id } }, { ...options, responseType: "stream" });
  }

  async *iteratePages(
    id: string,
    query: RowQuery = {},
    options: PaginationOptions = {},
  ): AsyncGenerator<RowPage> {
    const maxPages =
      options.maxPages === undefined
        ? Infinity
        : bounded(options.maxPages, "maxPages", 1, Number.MAX_SAFE_INTEGER);
    let offset = query.offset ?? 0;
    let expectedTotal: number | undefined;
    let expectedRevision: string | undefined;
    for (let count = 0; ; count++) {
      if (count >= maxPages)
        throw new EvoostDataError(
          "PAGINATION_ERROR",
          `maxPages (${maxPages}) reached before all rows were read.`,
        );
      const page = await this.queryRows(id, { ...query, offset }, options);
      if (
        !Array.isArray(page.rows) ||
        !Number.isSafeInteger(page.total) ||
        page.total < 0 ||
        page.offset !== offset ||
        page.returned !== page.rows.length ||
        !page.dataset?.revision?.id ||
        (page.rows.length === 0 && offset < page.total) ||
        (page.rows.length > 0 && offset + page.rows.length > page.total)
      )
        throw new EvoostDataError(
          "PAGINATION_ERROR",
          "The API returned inconsistent pagination metadata.",
        );
      const revision = page.dataset.revision.id;
      if (
        (expectedTotal !== undefined && page.total !== expectedTotal) ||
        (expectedRevision !== undefined && revision !== expectedRevision)
      )
        throw new EvoostDataError(
          "PAGINATION_ERROR",
          "The dataset changed during pagination. Retry or download an immutable revision.",
        );
      expectedTotal = page.total;
      expectedRevision = revision;
      yield page;
      offset += page.rows.length;
      if (offset >= page.total) return;
    }
  }

  async *iterateRows(
    id: string,
    query: RowQuery = {},
    options: PaginationOptions = {},
  ): AsyncGenerator<DataRow> {
    for await (const page of this.iteratePages(id, query, options)) {
      for (const row of page.rows) {
        if (options.signal?.aborted) throw cancelled(options.signal.reason);
        yield row;
      }
    }
  }

  /** Resolve only exact names within the server's complete municipal comparison catalogue. */
  async compareTerritories(
    namesOrIds: readonly string[],
    options?: RequestOptions,
  ): Promise<JsonResult<"getMunicipalMarket">> {
    if (namesOrIds.length < 1 || namesOrIds.length > 3)
      invalid("Compare one to three municipalities.");
    const catalogue = await this.operation("listMunicipalMarkets", {}, options);
    const ids = namesOrIds.map((name) => {
      const matches = catalogue.territories.filter(
        (place) => place.id === name || fold(place.name) === fold(name),
      );
      if (matches.length !== 1)
        throw new EvoostDataError(
          "AMBIGUOUS_TERRITORY",
          matches.length
            ? `Ambiguous municipality '${name}': ${matches.map((p) => `${p.id} (${p.within ?? p.country})`).join(", ")}. Use an exact ID.`
            : `No exact supported municipality '${name}'. Use listMunicipalMarkets and an exact ID; no partial-name fallback is made.`,
        );
      return matches[0]!.id;
    });
    if (new Set(ids).size !== ids.length) invalid("Comparison municipalities must be distinct.");
    return this.operation("getMunicipalMarket", { query: { territories: ids.join(",") } }, options);
  }

  async capabilities(options?: RequestOptions) {
    return this.operation("getCapabilities", {}, options);
  }
}
