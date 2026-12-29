# Releasing the official packages

## Public boundary and first publication

Only this standalone directory belongs in `evoost-ai/evoost-data-sdk`. Start the public repository
from curated files (including its lockfile), not from the private portal's git history. The
OpenAPI JSON and generated types are public contracts; no catalogue or portal implementation is copied.
The standalone workflows assume this directory is the repository root.

The public repository, its `v1.0.0` downloadable distribution and both npm packages are available.
The release tarballs are the exact CI outputs verified on Node 22, 24 and 26.
`main` requires all three runtime checks and disallows force-pushes/deletion.
An authorized organization owner published `@evoost-ai/data-sdk@1.0.0` and
`@evoost-ai/data-cli@1.0.0` on 23 December 2026. Both were installed from the public
registry in an empty consumer project without credentials; CLI country discovery
and an SDK comparison of Madrid, Barcelona and Valencia passed.

The first-publication procedure below is retained as a runbook, not a pending task.

1. Create the public repository, review its files and enable Actions. Protect `main`; require CI.
2. Run `npm ci && npm run check` on Node >=22.18. The exact, installed-and-executed tarballs are
   `artifacts/evoost-ai-data-sdk-1.0.0.tgz` and `artifacts/evoost-ai-data-cli-1.0.0.tgz`.
   Inspect `npm pack --dry-run --workspace @evoost-ai/data-sdk` and the equivalent CLI command.
3. Authenticate as an authorized npm organization member (`npm login`, then `npm whoami`).
   Publish the validated SDK first, then the CLI; the latter depends on the former:

   ```sh
   npm publish artifacts/evoost-ai-data-sdk-1.0.0.tgz --access public
   npm publish artifacts/evoost-ai-data-cli-1.0.0.tgz --access public
   npm view @evoost-ai/data-sdk@1.0.0 version repository license
   npm view @evoost-ai/data-cli@1.0.0 version bin dependencies
   ```

   First publication is deliberately manual: npm trusted publishing must first be configured for
   the existing package. Do not commit a token, disable 2FA or promise provenance for a local upload.
4. In **each npm package's publishing settings**, add a GitHub Actions trusted publisher:
   organization `evoost-ai`, repository `evoost-data-sdk`, workflow `release.yml`,
   environment `npm`. These names must match exactly. Use npm >=11.5.1 on the hosted runner
   (Node 24 supplies a compatible npm). No `NPM_TOKEN` or long-lived npm credential is needed.
5. GitHub environment `npm` is configured with a deployment branch policy allowing only `main`.
   The release job requests only `contents: write` and `id-token: write`.
   Verify the repository URL in both package manifests matches this public repository for provenance.
   Only after first publication and trusted-publisher setup, set repository Actions variable
   `NPM_RELEASE_ENABLED=true`. Until then the publish job is deliberately disabled.
   On 2026-12-23 the repository-level permission request returned HTTP 409:
   the organization does not allow Actions to create or approve pull requests.
   That policy is deliberately unchanged. Maintainers create version PRs; the
   release workflow only publishes reviewed versions. Contract synchronization
   produces a verified patch for a maintainer instead of attempting to create a PR.
   No personal token or GitHub App is required to work around the restriction.
6. Verify installation **from the registry**, not a workspace: in a fresh consumer project install
   both packages, run `evoost-data --version`, `evoost-data countries`, and import the SDK.
   Update the package/public-site “first release pending” wording only after this succeeds.

Never republish an existing version. Changesets creates tags for subsequent published versions.
If the first SDK upload succeeds but the CLI upload fails, retry only the unpublished CLI version.

## Normal SemVer releases

Every public behavior or type change gets `npm run changeset`; choose patch (compatible fix),
minor (compatible API addition), major (breaking request/result or behavior change). The packages
are a fixed Changesets group and version together; CLI dependency ranges update with them.
Do not tie the SDK's SemVer mechanically to the REST URL version.

Prepare a maintainer-owned version PR with `npm run version-packages`. This command
automatically applies Changesets' semantic versions and updates the lockfile.
Review changelogs, versions and dependency ranges, run `npm run check`, and merge
only after required CI passes. A merge to `main` (or manual dispatch on `main`)
runs `npm run release`: the full gate followed by `npm --ignore-scripts exec -- changeset publish`,
using OIDC and `NPM_CONFIG_PROVENANCE=true`. Script suppression applies only to
publication, after the ordered build and all checks. Changesets publishes concurrently:
rerunning the SDK's `prepack` would remove its compiled types while the CLI compiles.
Publish the already-verified build instead; standalone `npm pack` still runs `prepack`.
The packed-install test also packs both verified builds concurrently without lifecycle scripts.
Already published versions are not republished.
The workflow pushes the resulting package tags; it never creates or approves a PR.
Missing authorization fails publication visibly. Leave `NPM_RELEASE_ENABLED`
unset until both npm trusted-publisher configurations have been verified.

If a release partially succeeds, fix the failure and rerun the workflow on `main`;
Changesets skips versions already on npm. Check the registry provenance for each
package independently. A failed job may have created a local package tag without
pushing it: recover a missing tag only from the exact commit recorded in that
package's provenance, never from a later recovery commit.

`ci.yml` checks generation, build, typed consumer examples, unit/integration/contract tests and a
real local tarball installation on Node 22/24/26. `test-pack.mjs` leaves validated tarballs but removes
its disposable consumer directory. Uploads contain just compiled package code, package metadata,
README and MIT licence. They do not contain source catalogue data, tests or workspace tooling.

## API synchronization

The enclosing portal's separate contract workflow regenerates JSON Schemas from actual server
TypeScript result types, then exports its OpenAPI and checks this snapshot. A route or response
change therefore cannot silently leave a checked-in client contract stale.

In the public repository, `sync-api.yml` runs daily at 06:17 UTC or on manual dispatch. It fetches
only the public `/api/v1/openapi.json`, rejects authentication/external `$ref` surprises, regenerates
types and the operation map, and runs the full gate. An unchanged contract passes.
A changed contract uploads `public-api-contract.patch` as the `public-api-contract`
workflow artifact and fails explicitly to require maintainer review. Download it,
apply it on a fresh branch with `git apply --index public-api-contract.patch`,
review the generated Changeset, run the checks and open a normal PR.
It never commits, opens a PR, auto-merges or publishes.

`contract-change.mjs` classifies a removed/renamed operation or **any semantic change in an existing
operation or a reachable schema** as major (deliberately conservative, including some safe additions);
new paths without changes to old contracts are minor; documentation-only changes are patch.
The comparison decodes percent-encoded `$ref` fragments before resolving JSON Pointers.
Tests guard referenced-type changes and removals. Maintainers may reduce an over-conservative
bump after reviewing the diff, but must never approve a breaking change as patch/minor.
Generator or runtime changes still require a human-authored Changeset.

The synchronization job needs only `contents: read`. The maintainer's normal PR
triggers required CI without changing organization policy or bypassing branch protection.

## Commands

- `npm run generate` / `generate:check`: generate or verify OpenAPI-derived types and operation map.
- `npm run sync:api`: prepare a public-contract update and Changeset; no commit or publication.
- `npm run build`, `typecheck`, `test`, `test:pack`, `check`: the release gate.
- `npm run test:live`: five REST schema checks plus three anonymous REST/MCP journeys
  (municipal comparison, historical series and interactive screening). Host rendering is separate.
- `npm run changeset`, `version-packages`, `release`: reviewed SemVer/version/publication lifecycle.

No website deployment is performed by this repository.
