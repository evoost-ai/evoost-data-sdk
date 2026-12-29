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

test("automated SemVer classification follows URI-encoded JSON Pointer references", () => {
  const previous = structuredClone(original);
  const name = "{label/a~b?:string[];}";
  previous.components.schemas.X = {
    allOf: [{ $ref: "#/components%2Fschemas/%7Blabel~1a~0b%3F%3Astring%5B%5D%3B%7D" }],
  };
  previous.components.schemas[name] = { type: "string" };

  const next = structuredClone(previous);
  next.components.schemas[name].description = "A clearer explanation.";
  assert.equal(classifyContractChange(previous, next), "patch");
  next.components.schemas[name].type = "number";
  assert.equal(classifyContractChange(previous, next), "major");
  delete next.components.schemas[name];
  assert.throws(() => classifyContractChange(previous, next), /Unresolved schema reference:/);

  previous.components.schemas.X.allOf[0].$ref = "#/components/schemas/%74oString";
  assert.throws(() => classifyContractChange(previous, previous), /Unresolved schema reference:/);
});
