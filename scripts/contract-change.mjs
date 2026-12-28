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
function resolveReference(reference, document) {
  if (!reference.startsWith("#/"))
    throw new Error("Only self-contained public contract references are supported.");
  const target = reference
    .slice(2)
    .split("/")
    .reduce(
      (node, key) =>
        // A JSON Pointer in a URI fragment is percent-encoded (RFC 6901, section 6).
        node?.[decodeURIComponent(key).replaceAll("~1", "/").replaceAll("~0", "~")],
      document,
    );
  if (!target) throw new Error(`Unresolved schema reference: ${reference}`);
  return target;
}
/** The wire shape of an operation. Schema names are not part of it: each reference becomes its order of appearance. */
function operationContract(operation, document) {
  const order = new Map();
  const references = [];
  const visit = (value) => {
    if (!value || typeof value !== "object") return;
    if (typeof value.$ref === "string" && !order.has(value.$ref)) {
      order.set(value.$ref, order.size);
      const target = canonical(resolveReference(value.$ref, document));
      references.push(target);
      visit(target);
    }
    Object.values(value).forEach(visit);
  };
  const shape = canonical(operation);
  visit(shape);
  return JSON.stringify({ operation: shape, references }, (key, value) =>
    key === "$ref" && typeof value === "string" ? `#${order.get(value)}` : value,
  );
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
