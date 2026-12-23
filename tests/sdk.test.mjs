import { test } from "node:test";
import assert from "node:assert/strict";
import {
  EvoostDataClient,
  EvoostDataError,
  retryAfterMilliseconds,
  operationCatalog,
} from "../packages/sdk/dist/index.js";

const json = (value, status = 200, headers = {}) =>
  new Response(JSON.stringify(value), {
    status,
    headers: { "content-type": "application/json", ...headers },
  });
const client = (fetch, options = {}) => new EvoostDataClient({ fetch, maxRetries: 0, ...options });
const rejects = (code) => (error) => error instanceof EvoostDataError && error.code === code;
const page = (offset, rows, total = 3, revision = "stable") => ({
  dataset: { id: "sample", revision: { id: revision } },
  columns: [],
  offset,
  rows,
  total,
  returned: rows.length,
});

test("typed convenience methods encode filters and territory IDs, preserving envelopes", async () => {
  const seen = [];
  const c = client(async (url, init) => {
    seen.push([new URL(url), init]);
    return json({ count: 1, datasets: [{ id: "sample", source: "official" }] });
  });
  assert.equal(
    (await c.listDatasets({ country: "ES", topic: "income" })).datasets[0].source,
    "official",
  );
  await c.get("/territories/{id}", { path: { id: "ES:ine:28079" } });
  await c.queryRows("sample", {
    territory: "ES:ine:28079",
    year_gte: 2020,
    value_in: "1,2",
    limit: 2,
  });
  assert.equal(seen[0][0].searchParams.get("country"), "ES");
  assert.match(seen[1][0].pathname, /ES%3Aine%3A28079$/);
  assert.equal(seen[2][0].searchParams.get("year_gte"), "2020");
  assert.equal(seen[2][1].credentials, "omit");
});

test("configuration and runtime input errors fail before fetching", async () => {
  for (const config of [
    { baseUrl: "invalid" },
    { baseUrl: "https://user:secret@example.com" },
    { baseUrl: "file:///x" },
    { maxRetries: -1 },
    { timeoutMs: 0 },
    { retryDelayMs: Infinity },
    { maxRetries: 11 },
  ])
    assert.throws(() => client(() => assert.fail("fetch"), config), rejects("INVALID_CONFIG"));
  const c = client(() => assert.fail("fetch"));
  for (const run of [
    () => c.operation("missing", {}),
    () => c.listCountries({ signal: "not-a-signal" }),
    () => c.getSeries({ dataset: "x" }),
    () => c.getDataset(".."),
    () => c.getDataset("one/two"),
    () => c.operation("getRegulation", { path: { id: "x" }, query: { country: "ES" } }),
    () => c.queryRows("x", { limit: 0 }),
    () => c.queryRows("x", { limit: 1.2 }),
    () => c.operation("downloadCsv", { path: { id: "x" } }),
    () => c.getSeries({ dataset: "x", measure: "y", territories: "z", format: "csv" }),
  ])
    await assert.rejects(run, rejects("INVALID_CONFIG"));
});

test("territory search makes its cap explicit instead of claiming complete coverage", async () => {
  const c = client(async (url) => {
    assert.equal(new URL(url).searchParams.get("limit"), "1");
    return json({ count: 1, territories: [{ id: "x" }] });
  });
  const result = await c.searchTerritories({ q: "Palma", limit: 1 });
  assert.deepEqual(result.search, { limit: 1, possiblyTruncated: true, countIsReturnedOnly: true });
});

test("HTTP errors retain RFC 9457 and retry metadata without retrying 4xx", async () => {
  let calls = 0;
  const c = client(
    async () => {
      calls++;
      return json(
        { type: "about:blank", title: "Not found", status: 404, detail: "No such dataset" },
        404,
        { "retry-after": "3" },
      );
    },
    { maxRetries: 2 },
  );
  await assert.rejects(
    c.getDataset("missing"),
    (error) =>
      error.status === 404 &&
      error.problem.detail === "No such dataset" &&
      error.retryAfterMs === 3000,
  );
  assert.equal(calls, 1);
});

test("bounded retries honor Retry-After and never retry earlier than a long server delay", async () => {
  let calls = 0;
  const c = client(
    async () =>
      ++calls < 3 ? json({ detail: "busy" }, 429, { "retry-after": "0" }) : json({ countries: [] }),
    { maxRetries: 2, retryDelayMs: 0 },
  );
  assert.deepEqual(await c.listCountries(), { countries: [] });
  assert.equal(calls, 3);
  calls = 0;
  const limited = client(
    async () => {
      calls++;
      return json({}, 503, { "retry-after": "600" });
    },
    { maxRetries: 2 },
  );
  await assert.rejects(limited.listCountries(), (e) => e.retryAfterMs === 600000);
  assert.equal(calls, 1);
  assert.equal(
    retryAfterMilliseconds("Wed, 21 Oct 2015 07:28:00 GMT", Date.parse("2015-10-21T07:27:58Z")),
    2000,
  );
  assert.equal(retryAfterMilliseconds("nonsense"), undefined);
});

test("network retries are bounded and the error is structured", async () => {
  let calls = 0;
  await assert.rejects(
    client(
      async () => {
        calls++;
        throw new TypeError("offline");
      },
      { maxRetries: 2, retryDelayMs: 0 },
    ).listCountries(),
    rejects("NETWORK_ERROR"),
  );
  assert.equal(calls, 3);
});

test("abort before request, during backoff, and during body reading", async () => {
  const aborted = new AbortController();
  aborted.abort();
  await assert.rejects(
    client(() => assert.fail("fetch")).listCountries({ signal: aborted.signal }),
    rejects("CANCELLED"),
  );
  const controller = new AbortController();
  let calls = 0;
  const pending = client(
    async () => {
      calls++;
      return json({}, 429, { "retry-after": "5" });
    },
    { maxRetries: 2 },
  ).listCountries({ signal: controller.signal });
  setTimeout(() => controller.abort(), 5);
  await assert.rejects(pending, rejects("CANCELLED"));
  assert.equal(calls, 1);
  const bodyAbort = new AbortController();
  const bodyClient = client(
    async (_url, { signal }) =>
      new Response(
        new ReadableStream({
          start(sink) {
            signal.addEventListener("abort", () => sink.error(signal.reason), { once: true });
          },
        }),
        { headers: { "content-type": "application/json" } },
      ),
  );
  const body = bodyClient.listCountries({ signal: bodyAbort.signal });
  setTimeout(() => bodyAbort.abort(), 5);
  await assert.rejects(body, rejects("CANCELLED"));
});

test("per-attempt timeout includes response body, malformed JSON is not retried", async () => {
  const c = client(
    async (_url, { signal }) =>
      new Response(
        new ReadableStream({
          start(sink) {
            signal.addEventListener("abort", () => sink.error(new Error("aborted")), {
              once: true,
            });
          },
        }),
        { headers: { "content-type": "application/json" } },
      ),
    { timeoutMs: 5 },
  );
  await assert.rejects(c.listCountries(), rejects("TIMEOUT"));
  await assert.rejects(
    client(
      async () => new Response("{", { headers: { "content-type": "application/json" } }),
    ).listCountries(),
    rejects("INVALID_RESPONSE"),
  );
  await assert.rejects(
    client(async () => new Response("<html>")).listCountries(),
    rejects("INVALID_RESPONSE"),
  );
});

test("pagination exhausts pages, retains source, supports a nonzero offset and early stop", async () => {
  const offsets = [];
  const c = client(async (url) => {
    const offset = Number(new URL(url).searchParams.get("offset"));
    offsets.push(offset);
    return json(page(offset, offset === 0 ? [{ n: 0 }, { n: 1 }] : [{ n: 2 }]));
  });
  const rows = [];
  for await (const row of c.iterateRows("sample", { limit: 2 })) rows.push(row.n);
  assert.deepEqual(rows, [0, 1, 2]);
  assert.deepEqual(offsets, [0, 2]);
  offsets.length = 0;
  for await (const row of c.iterateRows("sample", { offset: 2 })) assert.equal(row.n, 2);
  assert.deepEqual(offsets, [2]);
  offsets.length = 0;
  for await (const row of c.iterateRows("sample")) {
    assert.equal(row.n, 0);
    break;
  }
  assert.deepEqual(offsets, [0]);
});

test("pagination never silently truncates, loops, or mixes source editions", async () => {
  for (const build of [
    (offset) => page(offset, [], 3),
    (offset) => page(offset, [{ n: 0 }], offset ? 4 : 3),
    (offset) => page(offset, [{ n: 0 }], 3, offset ? "changed" : "stable"),
    () => page(7, [{ n: 0 }]),
  ]) {
    const c = client(async (url) => json(build(Number(new URL(url).searchParams.get("offset")))));
    await assert.rejects(async () => {
      for await (const _ of c.iterateRows("x")) {
      }
    }, rejects("PAGINATION_ERROR"));
  }
  const c = client(async () => json(page(0, [{ n: 0 }])));
  await assert.rejects(async () => {
    for await (const _ of c.iterateRows("x", {}, { maxPages: 1 })) {
    }
  }, rejects("PAGINATION_ERROR"));
  let count = 0;
  for await (const _ of client(async () => json(page(0, [], 0))).iterateRows("x")) count++;
  assert.equal(count, 0);
});

test("stream downloads are incremental, preserve media and propagate cancellation", async () => {
  let cancelled = false;
  const c = client(
    async () =>
      new Response(
        new ReadableStream({
          start(sink) {
            sink.enqueue(new TextEncoder().encode("one,"));
          },
          cancel() {
            cancelled = true;
          },
        }),
        {
          headers: {
            "content-type": "text/csv",
            "content-disposition": 'attachment; filename="data.csv"',
          },
        },
      ),
  );
  const response = await c.operation(
    "downloadCsv",
    { path: { id: "sample" } },
    { responseType: "response" },
  );
  assert.equal(response.headers.get("content-type"), "text/csv");
  const reader = response.body.getReader();
  assert.equal(new TextDecoder().decode((await reader.read()).value), "one,");
  await reader.cancel();
  assert.equal(cancelled, true);
  assert.equal(
    await client(
      async () => new Response("a,b\n", { headers: { "content-type": "text/csv" } }),
    ).operation("downloadCsv", { path: { id: "sample" } }, { responseType: "text" }),
    "a,b\n",
  );
});

test("municipal comparison refuses ambiguous/partial names and sends exact IDs", async () => {
  const places = [
    { id: "a", name: "Palma", country: "ES" },
    { id: "b", name: "Palma", country: "ES" },
    { id: "c", name: "Madrid", country: "ES" },
  ];
  const c = client(async (url) =>
    new URL(url).pathname.endsWith("/catalog")
      ? json({ territories: places })
      : json({ chosen: new URL(url).searchParams.get("territories") }),
  );
  await assert.rejects(c.compareTerritories(["Palma"]), rejects("AMBIGUOUS_TERRITORY"));
  await assert.rejects(c.compareTerritories(["Madr"]), rejects("AMBIGUOUS_TERRITORY"));
  assert.deepEqual(await c.compareTerritories(["madrid", "a"]), { chosen: "c,a" });
  await assert.rejects(c.compareTerritories(["Madrid", "c"]), rejects("INVALID_CONFIG"));
});

test("every generated operation has executable operationId and full-path access", async () => {
  const seen = [];
  const c = client(async (url) => {
    seen.push(new URL(url).pathname);
    return json({});
  });
  for (const [id, operation] of Object.entries(operationCatalog)) {
    const parameters = { path: {}, query: {} };
    for (const parameter of operation.parameters.filter((entry) => entry.required)) {
      parameters[parameter.in][parameter.name] =
        parameter.schema.enum?.[0] ?? (parameter.schema.type === "integer" ? 1 : "example");
    }
    await c.operation(id, parameters, { responseType: "response" }).then((r) => r.body.cancel());
    await c
      .get(operation.path, parameters, { responseType: "response" })
      .then((r) => r.body.cancel());
  }
  assert.equal(seen.length, Object.keys(operationCatalog).length * 2);
});
