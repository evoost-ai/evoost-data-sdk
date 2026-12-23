import { readFile, writeFile } from "node:fs/promises";
import openapiTS, { astToString } from "openapi-typescript";

const document = JSON.parse(
  await readFile(new URL("../openapi/openapi.json", import.meta.url), "utf8"),
);
const check = process.argv.includes("--check");
const entries = Object.entries(document.paths).map(([path, item]) => {
  if (!item.get?.operationId) throw new Error(`Missing GET operationId: ${path}`);
  const operation = item.get;
  if ([...Object.keys(item), ...Object.keys(operation)].some((key) => key.startsWith("/")))
    throw new Error(`Nested path: ${path}`);
  return [
    operation.operationId,
    {
      path,
      summary: operation.summary,
      parameters: (operation.parameters ?? []).map(({ name, in: location, required, schema }) => ({
        name,
        in: location,
        required: !!required,
        schema,
      })),
      mediaTypes: Object.keys(operation.responses["200"].content),
      columnFilters: operation["x-evoost-column-filters"] === true,
      pagination: operation["x-evoost-pagination"] ?? null,
    },
  ];
});
if (new Set(entries.map(([id]) => id)).size !== entries.length)
  throw new Error("Duplicate operationId");
const types = astToString(await openapiTS(document));
if (/[:<]\s*any\b/.test(types)) throw new Error("Generated contract contains any");
const files = {
  "../packages/sdk/src/generated/schema.ts": types,
  "../packages/sdk/src/generated/operations.ts": `// Generated from openapi/openapi.json; do not edit.\nexport const DEFAULT_BASE_URL = ${JSON.stringify(document.servers[0].url)};\nexport const operationCatalog = ${JSON.stringify(Object.fromEntries(entries), null, 2)} as const;\n`,
};
for (const [path, content] of Object.entries(files)) {
  const target = new URL(path, import.meta.url);
  if (check) {
    if ((await readFile(target, "utf8")) !== content)
      throw new Error(`Stale generated file: ${path}`);
  } else await writeFile(target, content);
}
console.log(`${check ? "Checked" : "Generated"} ${entries.length} public operations.`);
