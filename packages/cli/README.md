# @evoost-ai/data-cli

Official command-line client for [eVoost Data](https://data.evoost.ai/en/developers/cli).
Executable: `evoost-data`. Node >=22.18. No authentication or config file. No interactive prompts.
It uses `@evoost-ai/data-sdk`, not a second HTTP implementation.

**Release status:** prepared for first publication, not yet advertised as available on npm.
Use the validated source/tarballs first; after publication:
`npm install -g @evoost-ai/data-cli`.

```sh
evoost-data countries
evoost-data datasets --country ES
evoost-data territory "Palma"
evoost-data compare Madrid Barcelona Valencia
evoost-data series --dataset DATASET_ID
evoost-data series --dataset DATASET_ID --measure MEASURE --territories ES:ine:28079
evoost-data query --dataset DATASET_ID --filter territory=ES:ine:28079 --all
evoost-data findings
evoost-data indices
evoost-data capabilities
evoost-data api getDefinitions --param country=ES
evoost-data download --dataset DATASET_ID --format csv --output data.csv
```

Replace `DATASET_ID` with an ID from `datasets`, and `MEASURE` with one from `series --dataset`.
No dataset or measure is invented by the CLI.

- `territory` returns all search matches up to the explicitly reported API cap; it never picks a
  name silently. `compare` resolves exact names against the complete supported municipal catalogue
  and fails on ambiguity; exact IDs disambiguate. It never substitutes provincial observations.
- `indices` is a labelled text discovery over real catalogue titles/descriptions for index/índice,
  **not** a new indices endpoint, generated score or investment ranking.
- `series --dataset ID` describes available measures, places and periods; values additionally need
  `--measure` and `--territories` (comma-separated exact IDs). Optional `--from`, `--to`, `--revision`.
- `query` returns one page by default, with total, offset, returned count and provenance. `--all`
  exhausts pages, treating `--limit` as page size. `--max-pages N` is an error bound, not truncation.
  `--offset`, `--columns a,b`, `--order-by COLUMN`, `--order asc|desc` and repeated
  `--filter column_op=value` are supported. `--all` accumulates results before writing; for very
  large complete datasets prefer the streaming `download`.
- `api OPERATION_ID --path key=value --param key=value` covers every documented REST operation.
  Both flags repeat. JSON-encode structured query values. For native report exports, use
  `--param format=csv` or `--param format=markdown`; their original bytes are streamed.
- `download` streams a whole CSV/JSON dataset without buffering. `--revision HASH` requires CSV.
  Interrupted file downloads can leave partial files; an unsuccessful exit never means complete data.

## Output, help and automation

`--format json|csv|table` (default JSON), `--output FILE` / `-o FILE`, or redirect stdout.
Nested objects are JSON cells in CSV/table; envelope metadata is retained, including sources.
No automatic column or row truncation. CSV is RFC 4180, **not spreadsheet-sanitized**; treat cells
as data. Native CSV exports retain the API/source's own dialect and metadata.

`--base-url https://data.evoost.ai/api/v1`, `--timeout MS`, `--retries N`.
All errors are JSON on stderr; successful data goes to stdout (or the specified file).
`--help --json` is the machine-readable command/option/operation contract; `--help` is human help.
`--version` prints the package version.

| Exit | Meaning |
|---|---|
| 0 | Success |
| 1 | Unexpected error or output I/O |
| 2 | Usage/configuration error or ambiguous/unsupported place |
| 3 | HTTP API error |
| 4 | Network failure or timeout |
| 5 | Invalid response or incomplete/inconsistent pagination |
| 130 | Cancellation (SIGINT or SIGTERM) |

```sh
evoost-data completion bash > evoost-data.bash
source evoost-data.bash
evoost-data completion zsh > _evoost-data
# Source after compinit, or install in your completion directory.
evoost-data completion fish > evoost-data.fish
```

MIT code. Dataset licences, source attribution and limitations remain those returned by the API.
