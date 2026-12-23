import { mkdir, readFile, writeFile, rm, lstat } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { fixture } from "../tests/fixture.mjs";

const exec = promisify(execFile);
const root = resolve(".");
const install = resolve(".pack-test");
const artifacts = resolve("artifacts");
await mkdir(artifacts, { recursive: true });
await rm(install, { recursive: true, force: true });
await mkdir(install);
let api;
try {
  // Changesets publishes concurrently; pack the verified build without racing prepack rebuilds.
  const packs = await Promise.all(["sdk", "cli"].map(async (pkg) => {
    const { stdout } = await exec(
      "npm",
      ["--ignore-scripts", "exec", "--", "npm", "pack", `--workspace=@evoost-ai/data-${pkg}`, "--json", "--pack-destination", artifacts],
      { cwd: root },
    );
    const [{ filename, files }] = JSON.parse(stdout);
    assert.ok(files.some((file) => file.path === "LICENSE"));
    assert.ok(files.some((file) => file.path === "README.md"));
    assert.ok(!files.some((file) => /catalog|node_modules|\.env|data\/|test/.test(file.path)));
    return resolve(artifacts, filename);
  }));
  await writeFile(
    resolve(install, "package.json"),
    JSON.stringify({ private: true, type: "module" }),
  );
  await exec(
    "npm",
    [
      "install",
      "--offline",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      "--workspaces=false",
      ...packs,
    ],
    { cwd: install },
  );
  assert.equal(
    (await lstat(resolve(install, "node_modules/@evoost-ai/data-sdk"))).isSymbolicLink(),
    false,
  );
  api = await fixture();
  const binary = resolve(install, "node_modules/.bin/evoost-data");
  const { stdout } = await exec(
    binary,
    ["query", "--dataset", "sample", "--all", "--base-url", api.baseUrl],
    { cwd: install },
  );
  assert.equal(JSON.parse(stdout).returned, 3);
  const help = await exec(binary, ["--help", "--json"], { cwd: install });
  assert.ok(JSON.parse(help.stdout).operations.getCapabilities);
  const csv = await exec(
    binary,
    ["download", "--dataset", "sample", "--format", "csv", "--base-url", api.baseUrl],
    { cwd: install },
  );
  assert.equal(csv.stdout, "year,value\n2020,1\n2021,\n2022,0\n");
  await exec(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      `import {EvoostDataClient} from '@evoost-ai/data-sdk'; const c=new EvoostDataClient({baseUrl:${JSON.stringify(api.baseUrl)}}); if((await c.listCountries()).countries[0].code!=='ES') process.exit(1);`,
    ],
    { cwd: install },
  );
  const sdk = JSON.parse(
    await readFile(resolve(install, "node_modules/@evoost-ai/data-sdk/package.json"), "utf8"),
  );
  assert.equal(Object.keys(sdk.dependencies ?? {}).length, 0);
  console.log(
    `Packed install and executable smoke passed. Tarballs: ${packs.map((path) => path.replace(root + "/", "")).join(", ")}`,
  );
} finally {
  await api?.close();
  await rm(install, { recursive: true, force: true });
}
