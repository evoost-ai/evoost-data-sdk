type RecordValue = Record<string, unknown>;
const record = (value: unknown): value is RecordValue =>
  !!value && typeof value === "object" && !Array.isArray(value);
const scalar = (value: unknown): string =>
  value === null || value === undefined
    ? ""
    : typeof value === "object"
      ? JSON.stringify(value)
      : String(value);

/** Keep the full envelope as repeated metadata rather than dropping sources for tabular output. */
function records(value: unknown): RecordValue[] {
  if (Array.isArray(value)) return value.map((row) => (record(row) ? row : { value: row }));
  if (!record(value)) return [{ value }];
  const key = [
    "rows",
    "countries",
    "datasets",
    "territories",
    "findings",
    "tools",
    "definitions",
  ].find((candidate) => Array.isArray(value[candidate]));
  if (!key) return [value];
  const metadata = Object.fromEntries(
    Object.entries(value)
      .filter(([name]) => name !== key)
      .map(([name, item]) => [`meta.${name}`, item]),
  );
  const rows = value[key] as unknown[];
  return rows.length
    ? rows.map((row) => ({ ...metadata, ...(record(row) ? row : { value: row }) }))
    : [{ ...metadata, [key]: [] }];
}

export function formatOutput(value: unknown, format: "json" | "csv" | "table"): string {
  if (format === "json") return JSON.stringify(value, null, 2) + "\n";
  const rows = records(value);
  const keys = [...new Set(rows.flatMap(Object.keys))];
  const cells = [keys, ...rows.map((row) => keys.map((key) => scalar(row[key])))];
  if (format === "csv") {
    // RFC 4180 data, not spreadsheet formulas: no value-changing apostrophes are added.
    const escape = (value: string) =>
      /[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
    return cells.map((row) => row.map(escape).join(",")).join("\r\n") + "\r\n";
  }
  const safe = cells.map((row) =>
    row.map((cell) =>
      cell.replace(/\p{Cc}/gu, (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`),
    ),
  );
  const widths = keys.map((_, index) =>
    safe.reduce((width, row) => Math.max(width, row[index]?.length ?? 0), 0),
  );
  return (
    safe
      .map((row) =>
        row
          .map((cell, index) => cell.padEnd(widths[index] ?? 0))
          .join(" | ")
          .trimEnd(),
      )
      .join("\n") + "\n"
  );
}
