import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import Ajv from "ajv/dist/2020.js";
import { operationCatalog } from "../packages/sdk/dist/index.js";

const spec = JSON.parse(
  await readFile(new URL("../openapi/openapi.json", import.meta.url), "utf8"),
);
test("OpenAPI contract covers every operation, has real result schemas and no broken refs", () => {
  const ids = Object.values(spec.paths).map((path) => path.get.operationId);
  assert.deepEqual(ids.sort(), Object.keys(operationCatalog).sort());
  assert.ok(spec.paths["/housing-cycle"]);
  assert.equal(spec.paths["/countries"]["/housing-cycle"], undefined);
  assert.match(spec.externalDocs.url, /\/en\/developers\/api$/);
  assert.deepEqual(spec.security, []);
  const ajv = new Ajv({ strict: false, validateFormats: false });
  ajv.addSchema(spec, "evoost");
  for (const [path, item] of Object.entries(spec.paths)) {
    const response = item.get.responses["200"];
    for (const [type, content] of Object.entries(response.content)) {
      assert.ok(content.schema, `${path}: missing ${type} schema`);
      if (type === "application/json") {
        assert.ok(
          content.schema.properties || content.schema.$ref || content.schema.anyOf,
          `${path}: opaque JSON response`,
        );
        ajv.compile({ ...content.schema, components: spec.components });
      }
    }
    assert.ok(item.get.responses["429"], `${path}: missing throttling contract`);
  }
  assert.equal(operationCatalog.queryDataset.pagination.kind, "offset");
  assert.equal(operationCatalog.findTerritories.pagination, null);
  assert.equal(operationCatalog.listDatasets.pagination, null);
});

test("generated contracts do not ship initializer data or untyped any", async () => {
  const text = await readFile(
    new URL("../packages/sdk/src/generated/schema.ts", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(text, /[:<]\s*any\b/);
  assert.ok(text.includes("revision:"));
  assert.ok(text.includes("source:"));
  assert.ok(text.includes("number | null") || text.includes("null | number"));
});
