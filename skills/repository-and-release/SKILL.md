---
name: repository-and-release
description: Prepares and carries out Git, release and live operations. Use when working on branches, commits, pushes, pull requests, merges or conflicts, preparing or publishing versions, releases, tags or hotfixes, or preparing or performing deployments, rollbacks, restarts or scaling.
---

# Repository and Release

## Overview

Maintain repository integrity, release consistency and operational safety through authorized actions, current state checks and verified outcomes.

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

## Process

1. Identify the requested operation, intended outcome, target and scope.
2. Inspect current repository or environment state and established project conventions.
3. Identify applicable prerequisites, dependencies, checks and authorization boundaries.
4. For release operations, follow **Release Procedure**. For live environment operations, follow **Live Operations**.
5. Before each operation, apply the applicable **State Checks** and confirm **Authorization**.
6. Perform only the authorized operation according to applicable Best Practices.
7. Verify the resulting state and resolve supported in-scope issues. Stop the affected operation if its prerequisites or expected state cannot be established.
8. Complete applicable **Verification** and report the resulting state, checks, blockers and remaining actions.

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
| Tagging | Release pull request merged; target contains the intended release commit; version files match |
| Publishing release notes | Remote tag points to the intended commit |
| Merging back | Development branch still needs the release changes; no unexpected local commits |
| Publishing artifacts | Artifact matches the intended commit and version; required checks passed |
| Deploying | Intended environment, version, artifact and rollback plan established |
| Rolling back | Target version and migration reversibility established |
| Restarting or scaling | Intended environment, service, scope and expected operational impact established |

Report unexpected outgoing commits before pushing. A push publishes all outgoing commits, not only the most recent one.

After resolving conflicts, run the affected checks before continuing.

## Release Procedure

Perform only the release steps applicable to the requested scope and current release state.

1. Confirm the release scope, version, target branches and project release conventions.
2. Inspect changes since the previous release. Identify breaking changes, business-rule changes, migrations and deployment requirements.
3. Prepare the release branch from the confirmed source. For hotfixes, follow Best Practices section 7.
4. Update all version files in one version-change commit. Ensure the changelog, version files and intended tag agree.
5. Verify the release candidate against the exact candidate source using the project's required checks.
6. Merge the verified candidate into the release target and verify the merged result.
7. Tag the verified merged release commit and confirm the resulting remote tag.
8. Build and verify release artifacts from the tagged commit. Use the changelog entry from that commit for release notes.
9. Publish release artifacts or hosting-platform releases only within the authorized scope.
10. Merge the release changes back into the development branch and verify the resulting state.

Release changes reach the release target before merging back into the development branch, unless the user directs otherwise.

Never move or recreate a published tag without explicit approval. Disclose a wrong tag resulting from a confirmed instruction violation.

## Live Operations

1. Confirm the intended environment, service, operation and expected outcome.
2. Establish the current deployed version and operational state using approved checks.
3. For deployment or rollback, establish the target version, migration requirements and rollback feasibility.
4. For restart or scaling, establish the affected services and expected operational impact.
5. Perform the authorized operation through the project's established operational path.
6. Verify the resulting state using applicable approved health checks.
7. Record what changed, where, when and the observed outcome.

Apply Best Practices sections 5 and 10 where relevant. Report live observations separately from release candidate verification.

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
- [ ] Record actual results, unexecuted checks, deviations, blockers and remaining actions.
