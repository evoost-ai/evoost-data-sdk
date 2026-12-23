import assert from "node:assert/strict";
import Ajv from "ajv/dist/2020.js";
import { readFile } from "node:fs/promises";
import { EvoostDataClient, EvoostDataError } from "../packages/sdk/dist/index.js";

// Explicit opt-in. These are real, anonymous, read-only network requests.
const spec = JSON.parse(
  await readFile(new URL("../openapi/openapi.json", import.meta.url), "utf8"),
);
const ajv = new Ajv({ strict: false, validateFormats: false });
const client = new EvoostDataClient({ maxRetries: 1 });
const validate = (path, value) => {
  const schema = spec.paths[path].get.responses["200"].content["application/json"].schema;
  const check = ajv.compile({ ...schema, components: spec.components });
  assert.ok(check(value), `${path}: ${JSON.stringify(check.errors)}`);
};
validate("/countries", await client.listCountries());
const catalogue = await client.listDatasets({ country: "ES" });
validate("/datasets", catalogue);
const id = catalogue.datasets[0]?.id;
assert.ok(id, "No public ES dataset to inspect.");
validate("/datasets/{id}", await client.getDataset(id));
validate("/datasets/{id}/rows", await client.queryRows(id, { limit: 2 }));
validate("/territories", await client.searchTerritories({ q: "Palma", country: "ES" }));
console.log("Five live anonymous REST responses passed their generated schemas.");

const timings = [];
const timed = async (name, run) => {
  const start = performance.now();
  const result = await run();
  timings.push({ name, milliseconds: Math.round(performance.now() - start) });
  return result;
};
let sequence = 0;
let protocolVersion;
const rpc = async (method, params = {}, notification = false) => {
  const response = await fetch("https://data.evoost.ai/mcp", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      ...(protocolVersion ? { "MCP-Protocol-Version": protocolVersion } : {}),
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      ...(notification ? {} : { id: ++sequence }),
      method,
      params,
    }),
    signal: AbortSignal.timeout(30_000),
  });
  assert.ok(response.ok, `MCP ${method}: HTTP ${response.status}`);
  if (notification) {
    await response.body?.cancel();
    return;
  }
  const body = await response.json();
  assert.equal(body.error, undefined, JSON.stringify(body.error));
  assert.ok(body.result, `MCP ${method}: missing result`);
  return body.result;
};
const initialization = await rpc("initialize", {
  protocolVersion: "2025-11-25",
  capabilities: {},
  clientInfo: { name: "evoost-data-live-journeys", version: "1.0.0" },
});
protocolVersion = initialization.protocolVersion;
await rpc("notifications/initialized", {}, true);
const { tools } = await rpc("tools/list");
const callTool = async (name, args) => {
  const result = await rpc("tools/call", { name, arguments: args });
  assert.equal(result.isError, false, JSON.stringify(result.content));
  const tool = tools.find((item) => item.name === name);
  assert.ok(tool?.outputSchema, `${name}: missing output contract`);
  const check = ajv.compile(tool.outputSchema);
  assert.ok(check(result.structuredContent), JSON.stringify(check.errors));
  assert.ok(result.content.some((item) => item.type === "text" && item.text.length > 0));
  return result.structuredContent;
};
const municipalityIds = ["ES:ine:28079", "ES:ine:08019", "ES:ine:46250"];

await timed("municipal comparison: SDK and MCP, same editions", async () => {
  const report = await client.compareTerritories(["Madrid", "Barcelona", "Valencia"]);
  validate("/municipal-market", report);
  assert.deepEqual(report.selection.territories, municipalityIds);
  assert.deepEqual(report.territories.map((place) => place.id), municipalityIds);
  assert.ok(report.panels.length > 0);
  for (const panel of report.panels) {
    assert.equal(panel.series.selection.revision, report.selection.editions[panel.id]);
    assert.ok(panel.series.citation);
    for (const measure of panel.measures) {
      assert.deepEqual(measure.observations.map((point) => point.territory), municipalityIds);
      assert.ok(measure.observations.every((point) => point.period === panel.period));
    }
  }
  assert.deepEqual(await callTool("get_municipal_market", report.selection), report);
});

await timed("population 2015-2026: SDK, raw paginated rows and MCP", async () => {
  const series = await client.getSeries({
    dataset: "es-municipal-population",
    measure: "population",
    territories: municipalityIds.join(","),
    from: "2015-01-01",
    to: "2026-01-01",
  });
  validate("/series", series);
  assert.equal(series.periods.length, 12);
  assert.equal(series.periods[0], "2015-01-01");
  assert.equal(series.periods.at(-1), "2026-01-01");
  assert.ok(series.citation);
  assert.ok(series.source.source_url.startsWith("https://www.ine.es/"));
  const rows = [];
  for await (const page of client.iteratePages("es-municipal-population", {
    territory_in: municipalityIds.join(","),
    date_gte: "2015-01-01",
    date_lte: "2026-01-01",
    limit: 7,
  })) {
    assert.equal(page.dataset.revision.id, series.selection.revision);
    rows.push(...page.rows);
  }
  assert.equal(rows.length, 36);
  for (const place of series.territories) {
    assert.equal(place.level, "municipality");
    assert.equal(place.points.length, 12);
    for (const point of place.points) {
      const row = rows.find((item) => item.territory === place.id && item.date === point.period);
      assert.ok(row, `Missing raw observation: ${place.id}/${point.period}`);
      assert.equal(point.value, row.population);
      assert.equal(point.partial, false);
    }
  }
  assert.deepEqual(await callTool("get_series", series.selection), series);
});

await timed("market screening: filters, pagination, pinned MCP and UI resource", async () => {
  const screen = await client.operation("screenMarkets", { query: { limit: 100 } });
  validate("/markets", screen);
  assert.equal(screen.coverage.eligible + screen.coverage.excluded.length, screen.coverage.universe);
  assert.equal(screen.coverage.matched + screen.coverage.nonmatching, screen.coverage.eligible);
  assert.equal(screen.rows.length, screen.coverage.matched);
  for (const row of screen.rows) {
    assert.ok(row.measures.find((item) => item.id === "homes_permitted").change > 0);
    assert.ok(row.measures.find((item) => item.id === "sales_new").change < 0);
    for (const measure of row.measures)
      assert.equal(measure.change, measure.current - measure.previous);
  }
  for (const source of screen.sources) {
    assert.equal(source.revision, screen.query.editions[source.id]);
    assert.ok(source.url && source.retrieved && source.license.en && source.attribution.en);
  }
  assert.deepEqual(await callTool("screen_markets", screen.query), screen);
  const page = await callTool("screen_markets", { ...screen.query, limit: 3, offset: 3 });
  assert.deepEqual(page.rows, screen.rows.slice(3, 6));
  assert.deepEqual(page.coverage, screen.coverage);
  const empty = await callTool("screen_markets", {
    ...screen.query,
    filters: [{ measure: "sales_new", field: "current", op: "lt", value: 0 }],
  });
  assert.equal(empty.rows.length, 0);
  assert.equal(empty.coverage.matched, 0);
  assert.deepEqual(empty.query.editions, screen.query.editions);
  const widget = tools.find((tool) => tool.name === "screen_markets")._meta.ui.resourceUri;
  const resources = await rpc("resources/list");
  assert.ok(resources.resources.some((resource) => resource.uri === widget));
  const resource = await rpc("resources/read", { uri: widget });
  assert.equal(resource.contents[0].uri, widget);
  assert.equal(resource.contents[0].mimeType, "text/html;profile=mcp-app");
  assert.ok(resource.contents[0].text.includes("<html"));
});

await assert.rejects(
  client.getSeries({
    dataset: "es-municipal-population",
    measure: "not-a-real-measure",
    territories: municipalityIds[0],
  }),
  (error) => error instanceof EvoostDataError && error.code === "API_ERROR" && error.status === 400,
);
validate("/countries", await client.listCountries());
console.log(JSON.stringify({ journeys: timings, errorRecovery: "passed" }, null, 2));
console.log("Protocol/resource checks do not certify rendering inside ChatGPT or another host.");
