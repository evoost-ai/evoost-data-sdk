import { operationCatalog } from "@evoost-ai/data-sdk";

export const commands = {
  countries: "List all covered countries (not paginated).",
  datasets: "List datasets; optional --country and --topic (not paginated).",
  territory: "Search an exact ID or a name; results retain all matches, never guess a place.",
  compare: "Compare 1–3 exact municipality names or IDs using the complete supported catalogue.",
  series:
    "With --dataset alone, describe measures/places; add --measure and --territories for values.",
  query: "Read one page of dataset rows, or --all to exhaust pages without losing provenance.",
  findings: "List published findings, or pass a finding slug.",
  indices: "Discover index datasets in the actual catalogue; no invented composite scores.",
  capabilities: "Read the live public capabilities, access limits and protocol descriptions.",
  api: "Call any operationId; --path name=value and --param name=value are repeatable.",
  download: "Stream a complete dataset (--dataset ID --format csv|json); --revision needs csv.",
  completion: "Print a shell completion script: bash, zsh or fish.",
} as const;

export const options = {
  help: { type: "boolean", short: "h" },
  version: { type: "boolean", short: "v" },
  json: { type: "boolean" },
  "base-url": { type: "string" },
  timeout: { type: "string" },
  retries: { type: "string" },
  format: { type: "string" },
  output: { type: "string", short: "o" },
  country: { type: "string" },
  topic: { type: "string" },
  dataset: { type: "string" },
  measure: { type: "string" },
  territories: { type: "string" },
  from: { type: "string" },
  to: { type: "string" },
  revision: { type: "string" },
  filter: { type: "string", multiple: true },
  columns: { type: "string" },
  "order-by": { type: "string" },
  order: { type: "string" },
  limit: { type: "string" },
  offset: { type: "string" },
  all: { type: "boolean" },
  "max-pages": { type: "string" },
  path: { type: "string", multiple: true },
  param: { type: "string", multiple: true },
} as const;

export const help = {
  name: "evoost-data",
  access: "Public, read-only, no authentication, configuration file or interactive setup.",
  usage: "evoost-data <command> [arguments] [options]",
  commands,
  options,
  output: {
    default: "json",
    formats: ["json", "csv", "table"],
    note: "CSV/table keep nested objects as JSON cells and repeat envelope metadata. JSON retains native types.",
  },
  exitCodes: {
    0: "success",
    1: "unexpected failure or output I/O",
    2: "invalid usage/configuration or ambiguous place",
    3: "API error",
    4: "network or timeout",
    5: "invalid response or incomplete pagination",
    130: "cancelled",
  },
  operations: operationCatalog,
};

export function textHelp(): string {
  return (
    `${help.usage}\n${help.access}\n\n` +
    Object.entries(commands)
      .map(([command, description]) => `  ${command.padEnd(14)} ${description}`)
      .join("\n") +
    "\n\n--format json|csv|table  --output FILE  --base-url URL  --timeout MS  --retries N\n" +
    "--help --json prints the complete machine-readable command, option and operation contract.\n" +
    "Examples:\n  evoost-data datasets --country ES\n  evoost-data territory Palma\n" +
    "  evoost-data compare Madrid Barcelona Valencia\n  evoost-data query --dataset ID --filter year_gte=2020 --all\n"
  );
}

export function completion(shell: string): string {
  const words = [
    ...Object.keys(commands),
    ...Object.keys(options).map((key) => `--${key}`),
    ...Object.keys(operationCatalog),
  ].join(" ");
  if (shell === "bash") return `# Source this file in bash.\ncomplete -W '${words}' evoost-data\n`;
  if (shell === "zsh")
    return `# Source after compinit.\n_evoost_data() { compadd -- ${words}; }\ncompdef _evoost_data evoost-data\n`;
  if (shell === "fish") return `complete -c evoost-data -f -a '${words}'\n`;
  throw new Error("Completion shell must be bash, zsh or fish.");
}
