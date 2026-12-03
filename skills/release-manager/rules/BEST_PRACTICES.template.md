# Release Best Practices

Standards for versioning, release preparation, tagging and deployment. Read with [SKILL.md](../SKILL.md), which defines the approval-gated release steps. Rules and authorization: AGENTS.md. Process: WORKFLOW.md. The changelog entry follows the docs-specialist rules section 6.

All sections apply; section 5 where the release includes deployment, section 6 where the project publishes packages or app builds.

## 1. Versioning

- Use the project's scheme (PROJECT.md). Where none is set and the user asks for a recommendation, propose Semantic Versioning: major for breaking changes, minor for new features, patch for fixes.
- What counts as breaking: anything a user or consumer must change to keep working, such as removed or renamed API fields, endpoints, flags or exit codes, stricter validation, changed defaults, and migrations that drop data. Libraries also follow the backend-specialist rules A1.
- Pre-releases use the scheme's pre-release form (for example `2.0.0-rc.1`) and are never promoted by retagging; the final release gets its own tag.
- One version string everywhere: version files, changelog, tag, release notes and build metadata.

## 2. What goes into a release

- Release only from a commit that has passed the project's checks; never from a working tree with uncommitted changes.
- The release contains exactly what the changelog says: compare the changes since the last tag with the entry before tagging.
- Unfinished work stays out of the release branch, or ships disabled behind a feature flag the user approved.

## 3. Tags

- Tags are annotated (`git tag -a`), named in the project's format (often `vX.Y.Z`), on the merged release commit (SKILL.md step 6).
- Signed tags where the project signs them.
- Tags are never moved or reused. A wrong tag is handled as SKILL.md principle 5 says, never silently.

## 4. Builds and artifacts

- Build release artifacts from the tagged commit in a clean environment, with pinned dependency and tool versions.
- Record checksums for published artifacts, and the commit and version each artifact was built from.
- Never include secrets, development configuration, test data or debug builds in release artifacts.

## 5. Deployment

- **Database changes ship in compatible steps (expand and contract):** add new columns or tables first, deploy code that works with both old and new schema, migrate data, and only in a later release remove what's no longer used. A release whose code needs a migration lists it with the required order (before or after the code).
- **Have a rollback plan before deploying:** which previous version to return to, and whether its migrations can be reversed. A release whose migrations can't be reversed says so in the notes.
- Deploy through the project's established path only; record what was deployed, where and when.
- Watch the release after deploying (errors, health checks) for the period the project defines, and report what was observed.

## 6. Publishing packages and apps

- Package registries and app stores are permanent: a published version can't be replaced, only superseded or withdrawn. Verify the artifact before publishing.
- Publishing is a separate approval from tagging (AGENTS.md section 3).
- App store releases use staged rollouts where available (frontend-specialist rules A4).

## 7. Hotfixes

- Branch from the released tag, fix with the owning specialist, release as a patch version, and merge the fix back into the development branch so it isn't lost in the next release.
- A hotfix contains only the fix; anything else waits for the next regular release.
