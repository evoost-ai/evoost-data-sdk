# eVoost Data SDK and CLI

Official, standalone TypeScript integrations for the anonymous, read-only
[eVoost Data API](https://data.evoost.ai/en/developers/api).

- [`@evoost-ai/data-sdk`](packages/sdk/README.md): generated useful request/result types,
  all REST operations, provenance-preserving pagination, retry/timeout/cancellation, streamed downloads.
- [`@evoost-ai/data-cli`](packages/cli/README.md): `evoost-data`, JSON/CSV/table, machine-readable help,
  exact territory disambiguation, shell completion and stable exit codes.
- Zero SDK runtime dependencies. CLI has one runtime dependency: the shared SDK.
- Code: MIT. Public data: each source's terms; no rights to underlying data are transferred by MIT.

## Install from npm

```sh
npm install @evoost-ai/data-sdk
npx @evoost-ai/data-cli countries
```

Version 1.0.0 was published on 23 December 2026. Anonymous installation from an empty
consumer project and real SDK/CLI queries passed. No account or key is needed.

## Install a release archive

Alternatively, download both tarballs from the official
[v1.0.0 GitHub release](https://github.com/evoost-ai/evoost-data-sdk/releases/tag/v1.0.0)
and install them together in your project:

```sh
npm install ./evoost-ai-data-sdk-1.0.0.tgz ./evoost-ai-data-cli-1.0.0.tgz
npx --no-install evoost-data countries
```

Both packages are necessary because the CLI depends on the SDK. The release contains
SHA-256 checksums. This distribution requires no credentials to query the public API;
the public npm registry offers the same packages.

## Build and verify

```sh
npm ci
npm run check
# check = generation drift + build + TypeScript consumer checks + tests + real packed install.
# Validated publishable files remain under artifacts/ (ignored by git).
node packages/cli/dist/bin.js countries
node packages/cli/dist/bin.js --help --json
```

Use Node >=22.18. CI exercises Node 22, 24 and 26. Tests use a local synthetic HTTP fixture and
mock Fetch; no network service or private portal dependency is needed. Real endpoint smoke tests
are opt-in via `npm run test:live`; these are read-only and do not run in pull-request CI.
The live gate checks municipal comparison, the 2015–2026 population series against
paginated raw observations, and provincial screening with filters, editions and
pagination. It verifies REST/MCP parity, output schemas, UI resource discovery and
error recovery, and reports elapsed time for each journey. It does not certify
rendering inside ChatGPT or another host.

The [examples](examples/) show catalogue discovery, real series selection, row iteration and
streaming a download. Read the package READMEs before choosing a dataset or asserting completeness.

## Contract and synchronized releases

`openapi/openapi.json` is the public OpenAPI snapshot. `scripts/generate.mjs` uses the established
dev-only `openapi-typescript` generator for types; its small operation table is metadata, not a
home-made schema-to-type compiler. `npm run generate:check` detects drift and validates all
operation IDs and path placement. The portal exports this same document from its route definition.
Public synchronization reads only `https://data.evoost.ai/api/v1/openapi.json`; it never clones a
private repository, catalogue or implementation.

`.github/workflows/ci.yml` validates builds, contracts and packed installs.
`.github/workflows/sync-api.yml` runs daily and manually, producing a verified patch
and Changeset for maintainer review when the public contract changes.
`.github/workflows/release.yml` publishes reviewed SemVer versions using
npm trusted publishing; maintainers create version PRs. See [RELEASING.md](RELEASING.md) for publication, permissions,
OIDC setup, release gates and API/SemVer classification.

This directory is the entire intended public repository:
`https://github.com/evoost-ai/evoost-data-sdk`. Export **this subtree only**, never the enclosing
private portal history or files. Nothing here imports `../../src`, catalogue entries, private
service clients, credentials or a server implementation.
