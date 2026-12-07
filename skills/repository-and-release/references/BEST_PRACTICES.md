# Repository and Release Best Practices

Standards for repository history, versioning, release preparation, tagging, deployment and rollback.

## Navigation

| Read when | Sections |
|---|---|
| Any release task | [1. Versioning](#1-versioning), [2. What goes into a release](#2-what-goes-into-a-release), [3. Tags](#3-tags), [4. Builds and artifacts](#4-builds-and-artifacts) |
| Preparing a hotfix | [7. Hotfixes](#7-hotfixes) |
| The release includes deployment | [5. Deployment](#5-deployment) |
| The project publishes packages or app builds | [6. Publishing packages and apps](#6-publishing-packages-and-apps) |
| Branches, commits, pull requests or merges | [8. Branches and commits](#8-branches-and-commits), [9. Pull requests and merges](#9-pull-requests-and-merges) |
| A rollback | [10. Rollback](#10-rollback) |

## 1. Versioning

- Use the project's scheme. Where none is set and the user asks for a recommendation, propose Semantic Versioning: major for breaking changes, minor for new features, patch for fixes.
- What counts as breaking: anything a user or consumer must change to keep working, such as removed or renamed API fields, endpoints, flags or exit codes, stricter validation, changed defaults, and migrations that drop data. For libraries, a breaking change to the public API (removed or renamed symbols, changed signatures, types, defaults, error types or documented behavior) needs a major version.

- A breaking change never ships under a minor or patch version.
- Pre-releases use the scheme's pre-release form (for example `2.0.0-rc.1`) and are never promoted by retagging; the final release gets its own tag.
- One version string everywhere: version files, changelog, tag, release notes and build metadata.

## 2. What goes into a release

- Release only from a commit that has passed the project's checks; never from a working tree with uncommitted changes.
- The release contains exactly what the changelog says: compare the changes since the last tag with the entry before tagging.
- Unfinished work stays out of the release branch, or ships disabled behind a feature flag the user approved.

## 3. Tags

- Tags are annotated (`git tag -a`), named in the project's format (often `vX.Y.Z`), on the merged release commit.
- Signed tags where the project signs them.
- Tags are never moved or reused. A wrong tag is deleted and recreated only with explicit approval, never silently, and the mistake is recorded.

## 4. Builds and artifacts

- Build release artifacts from the tagged commit in a clean environment, with pinned dependency and tool versions.
- Run release candidate tests in an isolated environment with synthetic or test-generated data. Preserve the tested revision and results.
- Record checksums for published artifacts, and the commit and version each artifact was built from.
- Never include secrets, development configuration, test data or debug builds in release artifacts.

## 5. Deployment

- **Database changes ship in compatible steps (expand and contract):** add new columns or tables first, deploy code that works with both old and new schema, migrate data, and only in a later release remove what's no longer used. A release whose code needs a migration lists it with the required order (before or after the code).
- **Have a rollback plan before deploying:** which previous version to return to, and whether its migrations can be reversed. A release whose migrations can't be reversed says so in the notes.
- Deploy through the project's established path only; record what was deployed, where and when.
- Observe approved live health checks, errors and metrics for the project's defined period. Use read-only checks that avoid collecting customer records, secrets or raw personal data. Report these observations separately from candidate checks.

## 6. Publishing packages and apps

- Package registries and app stores are permanent: a published version can't be replaced, only superseded or withdrawn. Verify the artifact before publishing.
- Publishing is a separate approval from tagging.
- App store releases use staged rollouts where available.

## 7. Hotfixes

- Base the hotfix branch on the released tag. Ship it as a patch version and merge the fix back into the development branch.
- A hotfix contains only the fix; anything else waits for the next regular release.

## 8. Branches and commits

- Name branches in the project's convention and base them on an up-to-date remote branch.
- Each commit holds one logical change with a message in the project's format. Keep generated files, local configuration and secrets out.
- Where the project has no message format, use a type prefix such as `feat`, `fix`, `refactor`, `test`, `docs` or `chore`, a short summary, and a body explaining why.
- Before committing, read the staged diff and check staged files and content for secrets, keys and environment files.
- Never commit to the release or default branch directly unless the project's workflow does so.

## 9. Pull requests and merges

- A pull request describes what changed, why, how it was verified and anything the reviewer must check, including what was intentionally left untouched and any remaining concerns.
- Use the project's merge method. Keep history rewrites, force pushes and branch deletion behind explicit approval.
- Resolve conflicts from both sides' intent, then rerun the affected checks before continuing the merge.

## 10. Rollback

- Roll back through the project's established deploy path to a recorded previous version.
- Check migration reversibility first. A migration that can't be reversed needs a forward fix instead.
- Record what was rolled back, where, when and why, and open a task for the cause.
