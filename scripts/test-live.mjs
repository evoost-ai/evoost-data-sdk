import assert from "node:assert/strict";
import Ajv from "ajv/dist/2020.js";
import { readFile } from "node:fs/promises";
import { EvoostDataClient } from "../packages/sdk/dist/index.js";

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
