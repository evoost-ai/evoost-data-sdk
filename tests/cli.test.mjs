import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readFile } from "node:fs/promises";
import { fixture } from "./fixture.mjs";
import { formatOutput } from "../packages/cli/dist/format.js";

const exec = promisify(execFile);
async function cli(args) {
  try {
    return { ...(await exec(process.execPath, ["packages/cli/dist/bin.js", ...args])), code: 0 };
  } catch (error) {
    return { stdout: error.stdout, stderr: error.stderr, code: error.code };
  }
}

test("machine-readable help, version and shell completion never need network access", async () => {
  const result = await cli(["--help", "--json"]);
  assert.equal(result.code, 0);
  const help = JSON.parse(result.stdout);
  assert.equal(help.name, "evoost-data");
  assert.ok(help.operations.getHousingCycle);
  assert.ok(help.operations.getCapabilities);
  const manifest = JSON.parse(
    await readFile(new URL("../packages/cli/package.json", import.meta.url), "utf8"),
  );
  assert.equal((await cli(["--version"])).stdout.trim(), manifest.version);
  for (const shell of ["bash", "zsh", "fish"])
    assert.equal((await cli(["completion", shell])).code, 0);
  assert.equal((await cli(["completion", "unknown"])).code, 2);
});

test("CLI commands use shared SDK and preserve actual command semantics", async () => {
  const api = await fixture();
  try {
    const run = (args) => cli([...args, "--base-url", api.baseUrl, "--retries", "0"]);
    for (const args of [
      ["countries"],
      ["datasets", "--country", "ES"],
      ["territory", "Palma"],
      ["compare", "Madrid", "Barcelona", "Valencia"],
      ["series", "--dataset", "sample"],
      ["series", "--dataset", "sample", "--measure", "value", "--territories", "ES:test:madrid"],
      ["query", "--dataset", "sample", "--all", "--limit", "2", "--filter", "year_gte=2020"],
      ["findings"],
      ["indices"],
      ["capabilities"],
      ["api", "listCountries"],
      ["api", "queryDataset", "--path", "id=sample", "--param", "limit=1"],
    ]) {
      const result = await run(args);
      assert.equal(result.code, 0, result.stderr);
      assert.doesNotThrow(() => JSON.parse(result.stdout));
    }
    const all = JSON.parse(
      (await run(["query", "--dataset", "sample", "--all", "--limit", "2"])).stdout,
    );
    assert.deepEqual(
      all.rows.map((row) => row.value),
      [1, null, 0],
    );
    assert.equal(all.returned, 3);
    assert.equal(all.dataset.source.url, "https://example.org/source");
    const indices = JSON.parse((await run(["indices"])).stdout);
    assert.equal(indices.count, 1);
    const csv = await run(["download", "--dataset", "sample", "--format", "csv"]);
    assert.equal(csv.stdout, "year,value\n2020,1\n2021,\n2022,0\n");
    assert.equal(csv.code, 0);
    const raw = await run(["api", "downloadCsv", "--path", "id=sample"]);
    assert.equal(raw.stdout, csv.stdout);
    assert.ok(api.requests.some((url) => url.searchParams.get("year_gte") === "2020"));
  } finally {
    await api.close();
  }
});

test("CLI rejects ambiguity, unsupported flags, duplicate filters and partial pagination", async () => {
  const api = await fixture();
  try {
    const cases = [
      [["compare", "Palma"], 2, "AMBIGUOUS_TERRITORY"],
      [["query"], 2, "INVALID_CONFIG"],
      [["query", "--dataset", "sample", "--limit", "wat"], 2, "INVALID_CONFIG"],
      [
        ["query", "--dataset", "sample", "--filter", "year=1", "--filter", "year=2"],
        2,
        "INVALID_CONFIG",
      ],
      [["countries", "--country", "ES"], 2, "INVALID_CONFIG"],
      [["api", "invented"], 2, "INVALID_CONFIG"],
      [["query", "--dataset", "absent"], 3, "API_ERROR"],
      [
        ["query", "--dataset", "sample", "--all", "--limit", "1", "--max-pages", "1"],
        5,
        "PAGINATION_ERROR",
      ],
    ];
    for (const [args, code, errorCode] of cases) {
      const result = await cli([...args, "--base-url", api.baseUrl]);
      assert.equal(result.code, code, result.stderr);
      assert.equal(result.stdout, "");
      assert.equal(JSON.parse(result.stderr).error.code, errorCode);
    }
  } finally {
    await api.close();
  }
});

test("CSV quotes multiline/commas and retains full provenance and zero/null values", () => {
  const data = {
    dataset: { source: "official", revision: "pinned" },
    total: 2,
    rows: [
      { label: 'a,"b"\nc', value: 0 },
      { label: "d", value: null },
    ],
  };
  const csv = formatOutput(data, "csv");
  assert.match(csv, /meta.dataset/);
  assert.match(csv, /pinned/);
  assert.match(csv, /"a,""b""\nc",0/);
  assert.ok(csv.endsWith(",d,\r\n"));
  assert.match(formatOutput({ rows: [{ unsafe: "\u001b[31m" }] }, "table"), /\\u001b/);
  assert.match(formatOutput({ count: 0, rows: [] }, "csv"), /\[\]/);
});
