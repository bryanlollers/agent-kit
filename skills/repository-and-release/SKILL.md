---
name: repository-and-release
description: Prepares and carries out Git, release and live operations. Use when working on branches, commits, pushes, pull requests, merges or conflicts, preparing or publishing versions, releases, tags or hotfixes, or preparing or performing deployments, rollbacks, restarts or scaling.
---

# Repository and Release

## Goal and Why

| Goal | Why |
|---|---|
| Establish which Git, release or live operations are ready and verify the resulting state of authorized operations against the intended target. | Stale refs or evidence from a different revision can publish unintended changes or affect the wrong environment. |

## Prerequisites

- Read `references/best-practices.md` in full.

## When to Use

- Creating or changing branches, commits or repository history.
- Preparing or performing pushes, pull requests, merges or conflict resolution.
- Preparing, verifying or publishing releases, versions, tags or hotfixes.
- Preparing or performing deployments, rollbacks, restarts or scaling operations.

### When Not to Use

- The action changes project setup or shared configuration used to build, run, test or operate the project.
- The action delivers or verifies documentation or decision records.

## Authorization

- Obtain explicit user authorization that covers the operation and target before committing, pushing, creating a pull request, merging, tagging, publishing, rewriting history, force pushing, deleting branches or tags, or operating live environments. Apply standing instructions only to the operations they name.
- Obtain explicit authorization before discarding, resetting, stashing or overwriting user work. Inspect staged, unstaged and untracked changes before acting.
- Plans, records, tool access, passing checks and unrelated approvals grant no permission. Permission to show a command covers showing it only.
- Confirm current remote state before an authorized push, merge, tag, release or deployment. Report any approval or state check that blocks the operation.

Before acting, establish the intended target, scope and current state using the applicable State Checks. Pause the affected operation if its prerequisites or expected state cannot be confirmed.

## State Checks

Fetch current remote state when checking repository operations. Stop the affected operation if the observed state differs from its required state.

| Before | Confirm |
|---|---|
| Creating a branch | Base branch matches its remote; working tree is clean |
| Committing | Staged changes match the intended scope; no unintended files or sensitive content |
| Pushing | Approved branch and remote target; all outgoing commits accounted for |
| Creating a pull request | Correct source and target branches; changes match the intended scope |
| Merging | Current source and target state; required checks and approvals satisfied |
| Resolving conflicts | Both sides' intent established |
| Creating a release branch | Development branch matches its remote; working tree is clean |
| Tagging | Release pull request merged; target contains the intended verified release commit; version files, changelog and intended tag agree under the release standards |
| Publishing release notes | Remote tag points to the intended commit |
| Merging back | Development branch still needs the release changes; no unexpected local commits |
| Publishing artifacts | Artifact matches the intended commit and version; required checks passed |
| Deploying | Intended environment, version, artifact and rollback plan established |
| Rolling back | Target version and migration reversibility established |
| Restarting or scaling | Intended environment, service, scope and expected operational impact established |

Report unexpected outgoing commits before pushing. A push publishes all outgoing commits, not only the most recent one.

After resolving conflicts, run the affected checks before continuing.

## Release Readiness

- Report readiness for each proposed operation and distinguish missing evidence from pending approval. If an operation is blocked, state the missing evidence immediately before or within its command block. Explicitly condition that command and any dependent commands on obtaining the evidence.
- Establish the confirmed source, target branches, version and scope under the project's release conventions. Use changes since the previous release to identify breaking changes, business-rule changes, migrations and deployment requirements. Apply Best Practices section 7 for hotfixes.
- Prepare any release branch from the confirmed source. Keep version file updates in one version-change commit.
- Require passing project checks on the exact release candidate before merging it into the release target. Verify the merged result before tagging and confirm the resulting remote tag.
- Use the tagged commit for verified artifacts and its changelog entry for release notes. Apply the publishing authorization to the intended artifact or hosting-platform release.
- Verify any applicable merge-back. Release changes reach the release target before merging back into the development branch, unless the user directs otherwise.
- Never move or recreate a published tag without explicit approval. Disclose a wrong tag resulting from a confirmed instruction violation.

## Live Operations

- Before an operation, establish the intended environment, service and expected outcome, and confirm the current deployed version and operational state using approved checks. Deployments and rollbacks also require the target version, migration requirements and rollback feasibility.
- Use the project's established operational path within the authorized scope. Apply Best Practices sections 5 and 10 where relevant.
- Confirm the resulting state using applicable approved health checks. Record what changed, where and when, and the observed outcome. Report live observations separately from release candidate verification.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The user said it is merged | Verify current remote state |
| The commit approval covers the push | Confirm authorization for each restricted operation |
| Only my latest commit will be pushed | Account for every outgoing commit |
| I will tag now and fix it later | Published tags cannot be moved without explicit approval |
| Merging back first saves a step | Follow the established release order |
| Tests passed on the feature branch | Verify the exact release candidate and merged result |
| Take ours to finish the merge | Resolve conflicts from both sides' intent |
| Tagging approval covers publishing | Publishing requires its own authorization |
| Deployment succeeded because the command completed | Verify the resulting operational state |
| We can always roll back | Establish migration reversibility and rollback feasibility |

## Red Flags

- Operations performed against stale or unexpected repository state.
- Unexpected outgoing commits or unrelated staged changes.
- Secrets or unintended generated files included in commits or artifacts.
- Conflicts resolved without establishing both sides' intent.
- Inconsistent version files, changelog entries or tags.
- Release tags pointing to unverified or unintended commits.
- Release changes merged back before reaching the release target without user direction.
- Release artifacts built from a different revision.
- Restricted operations performed without authorization.
- Deployment without established rollback feasibility.
- Operational success reported without resulting-state evidence.

## Verification

- [ ] Verify the requested preparation deliverable or resulting repository, release or live state against the intended target and scope. Confirm authorization and applicable state checks before each operation.
- [ ] Inspect affected changes and verify applicable conflict resolutions, release consistency, candidate and merged results, remote state, artifacts and merge-back. For deployment work, check applicable prerequisites, rollback feasibility and observed operational results.
- [ ] For release readiness, report the target branch, candidate commit ID and evidence checked against that commit. If no candidate can be confirmed, report what prevents confirmation.
- [ ] Record actual results, unexecuted checks, deviations, blockers and remaining actions.
