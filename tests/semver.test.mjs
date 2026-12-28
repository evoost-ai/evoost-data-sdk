import { test } from "node:test";
import assert from "node:assert/strict";
import { classifyContractChange } from "../scripts/contract-change.mjs";

const original = {
  paths: {
    "/x": {
      get: {
        operationId: "x",
        responses: {
          200: { content: { "application/json": { schema: { $ref: "#/components/schemas/X" } } } },
        },
      },
    },
  },
  components: { schemas: { X: { type: "object", properties: { value: { type: "number" } } } } },
};
test("automated SemVer classification catches changed referenced types, operations and descriptions", () => {
  const changed = structuredClone(original);
  changed.components.schemas.X.properties.value.type = "string";
  assert.equal(classifyContractChange(original, changed), "major");
  const removed = structuredClone(original);
  delete removed.paths["/x"];
  assert.equal(classifyContractChange(original, removed), "major");
  const added = structuredClone(original);
  added.paths["/y"] = { get: { operationId: "y", responses: {} } };
  assert.equal(classifyContractChange(original, added), "minor");
  const docs = structuredClone(original);
  docs.paths["/x"].get.description = "A clearer explanation.";
  assert.equal(classifyContractChange(original, docs), "patch");
  const titled = structuredClone(original);
  titled.components.schemas.X.properties.title = { type: "string" };
  const changedTitle = structuredClone(titled);
  changedTitle.components.schemas.X.properties.title.type = "number";
  assert.equal(classifyContractChange(titled, changedTitle), "major");
});

test("renaming a schema, or percent-encoding its reference, is not a contract change", () => {
  const renamed = structuredClone(original);
  renamed.components.schemas = { "Pick<X,\"value\">": original.components.schemas.X };
  renamed.paths["/x"].get.responses[200].content["application/json"].schema.$ref =
    `#/components/schemas/${encodeURIComponent('Pick<X,"value">')}`;
  assert.equal(classifyContractChange(original, renamed), "patch");
  assert.equal(classifyContractChange(renamed, original), "patch");
  const changed = structuredClone(renamed);
  changed.components.schemas['Pick<X,"value">'] = { type: "object", properties: { value: { type: "string" } } };
  assert.equal(classifyContractChange(renamed, changed), "major");
  const missing = structuredClone(renamed);
  missing.components.schemas = {};
  assert.throws(() => classifyContractChange(missing, original), /Unresolved schema reference/);
});

