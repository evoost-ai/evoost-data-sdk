import { readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { classifyContractChange } from "./contract-change.mjs";

const target = new URL("../openapi/openapi.json", import.meta.url);
const oldText = await readFile(target, "utf8");
const response = await fetch("https://data.evoost.ai/api/v1/openapi.json", {
  signal: AbortSignal.timeout(30_000),
  credentials: "omit",
});
if (!response.ok) throw new Error(`Public contract fetch failed: HTTP ${response.status}`);
const document = await response.json();
if (
  document.openapi !== "3.1.0" ||
  !document.paths ||
  !Array.isArray(document.security) ||
  document.security.length
)
  throw new Error("Unexpected authenticated or unsupported contract; manual review required.");
const checkRefs = (value) => {
  if (!value || typeof value !== "object") return;
  if (typeof value.$ref === "string" && !value.$ref.startsWith("#/"))
    throw new Error("External contract references are not accepted.");
  Object.values(value).forEach(checkRefs);
};
checkRefs(document);
const content = JSON.stringify(document, null, 2) + "\n";
if (content === oldText) {
  console.log("Public API contract is unchanged.");
  process.exit(0);
}
const bump = classifyContractChange(JSON.parse(oldText), document);
await writeFile(target, content);
execFileSync(process.execPath, ["scripts/generate.mjs"], { stdio: "inherit" });
await writeFile(
  new URL("../.changeset/api-sync.md", import.meta.url),
  `---\n"@evoost-ai/data-sdk": ${bump}\n"@evoost-ai/data-cli": ${bump}\n---\n\nSynchronize the public eVoost Data OpenAPI contract. Existing wire-contract changes are conservatively major; review the generated diff before approving.\n`,
);
console.log(
  `Prepared a ${bump} Changeset. Review, run npm run check, and merge through the release workflow.`,
);
