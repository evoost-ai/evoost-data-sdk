const ignored = new Set([
  "description",
  "summary",
  "title",
  "examples",
  "example",
  "externalDocs",
  "default",
]);
function canonical(value, propertyMap = false) {
  if (Array.isArray(value)) return value.map((entry) => canonical(entry));
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.keys(value)
      .sort()
      .filter((key) => propertyMap || !ignored.has(key))
      .map((key) => [
        key,
        canonical(
          value[key],
          ["properties", "patternProperties", "definitions", "$defs"].includes(key),
        ),
      ]),
  );
}
function operationContract(operation, document) {
  const references = {};
  const visit = (value) => {
    if (!value || typeof value !== "object") return;
    if (typeof value.$ref === "string" && !Object.hasOwn(references, value.$ref)) {
      if (!value.$ref.startsWith("#/"))
        throw new Error("Only self-contained public contract references are supported.");
      const target = decodeURIComponent(value.$ref.slice(2))
        .split("/")
        .reduce((node, token) => {
          const key = token.replaceAll("~1", "/").replaceAll("~0", "~");
          return node != null && Object.hasOwn(node, key) ? node[key] : undefined;
        }, document);
      if (!target) throw new Error(`Unresolved schema reference: ${value.$ref}`);
      references[value.$ref] = target;
      visit(target);
    }
    Object.values(value).forEach(visit);
  };
  visit(operation);
  return JSON.stringify(canonical({ operation, references }));
}

/** Conservative: every changed existing wire contract is major until explicitly reviewed otherwise. */
export function classifyContractChange(previous, next) {
  for (const key of ["servers", "security"]) {
    if (JSON.stringify(canonical(previous[key])) !== JSON.stringify(canonical(next[key])))
      return "major";
  }
  let added = false;
  for (const [path, item] of Object.entries(previous.paths)) {
    if (!next.paths[path]?.get || next.paths[path].get.operationId !== item.get.operationId)
      return "major";
    if (operationContract(item.get, previous) !== operationContract(next.paths[path].get, next))
      return "major";
  }
  for (const path of Object.keys(next.paths)) if (!previous.paths[path]) added = true;
  return added ? "minor" : "patch";
}
