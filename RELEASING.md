# Releasing the official packages

## Public boundary and first publication

Only this standalone directory belongs in `evoost-ai/evoost-data-sdk`. Start the public repository
from curated files (including its lockfile), not from the private portal's git history. The
OpenAPI JSON and generated types are public contracts; no catalogue or portal implementation is copied.
The standalone workflows assume this directory is the repository root.

The public repository and its `v1.0.0` downloadable distribution are now available.
The release tarballs are the exact CI outputs verified on Node 22, 24 and 26.
`main` requires all three runtime checks and disallows force-pushes/deletion.
This is a GitHub distribution, not npm registry publication.

At preparation time `npm whoami` reports `ENEEDAUTH`; both desired package names returned 404.
Neither establishes permission to publish under `@evoost-ai`. Publication is an external prerequisite,
not a completed release. Obtain organization package-creation permission and authenticated npm access.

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
5. Create GitHub environment `npm`, add release reviewers if desired, and allow Actions to create
   PRs. The release job requests `contents: write`, `pull-requests: write` and `id-token: write`.
   Verify the repository URL in both package manifests matches this public repository for provenance.
   Only after first publication and trusted-publisher setup, set repository Actions variable
   `NPM_RELEASE_ENABLED=true`. Until then the publish job is deliberately disabled.
   On 2026-12-23 the repository-level permission request returned HTTP 409:
   the organization does not allow Actions to create or approve pull requests.
   An organization owner must approve that policy change, or provide a narrowly
   scoped, approved GitHub App integration for the version/synchronization PRs.
   Do not weaken the organization policy or reuse a personal token as a workaround.
   The normal build/test checks are active; automatic PR creation remains an
   external prerequisite and will fail explicitly if a synchronization needs one.
6. Verify installation **from the registry**, not a workspace: in a fresh consumer project install
   both packages, run `evoost-data --version`, `evoost-data countries`, and import the SDK.
   Update the package/public-site “first release pending” wording only after this succeeds.

Version 1.0.0 is the initial intended version, not evidence it exists in the registry.
Never republish an existing version. Changesets creates tags/releases for subsequent published versions.
If the first SDK upload succeeds but the CLI upload fails, retry only the unpublished CLI version.

## Normal SemVer releases

Every public behavior or type change gets `npm run changeset`; choose patch (compatible fix),
minor (compatible API addition), major (breaking request/result or behavior change). The packages
are a fixed Changesets group and version together; CLI dependency ranges update with them.
Do not tie the SDK's SemVer mechanically to the REST URL version.

After reviewed code reaches `main`, `release.yml` runs the full gate and opens/updates a version PR
using `npm run version-packages`. Review changelogs, versions and dependency lockfile. Merging that
PR causes the same workflow to run `npm run release`: checks then `changeset publish`, using OIDC
and `NPM_CONFIG_PROVENANCE=true`. Missing authorization makes publication fail visibly.
The first manual release is not bypassed automatically.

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
types and the operation map, runs the full gate, and opens/updates a reviewed PR with a Changeset.
It never auto-merges.

`contract-change.mjs` classifies a removed/renamed operation or **any semantic change in an existing
operation or a reachable schema** as major (deliberately conservative, including some safe additions);
new paths without changes to old contracts are minor; documentation-only changes are patch.
Tests guard referenced-type changes and removals. Maintainers may reduce an over-conservative bump
after reviewing the diff, but must never approve a breaking change as patch/minor.
Generator or runtime changes still require a human-authored Changeset.

The scheduled PR uses the built-in `GITHUB_TOKEN`; GitHub does not automatically trigger other
workflows on that bot's commits. The sync job itself runs all required checks. If branch protection
requires PR CI status on that generated commit, explicitly run CI with an approved repository App
token or manually push a reviewed commit; do not silently bypass branch protection.

## Commands

- `npm run generate` / `generate:check`: generate or verify OpenAPI-derived types and operation map.
- `npm run sync:api`: prepare a public-contract update and Changeset; no commit or publication.
- `npm run build`, `typecheck`, `test`, `test:pack`, `check`: the release gate.
- `npm run test:live`: optional five-request schema smoke against the real public API.
- `npm run changeset`, `version-packages`, `release`: reviewed SemVer/version/publication lifecycle.

No website deployment is performed by this repository.
