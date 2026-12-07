---
name: repository-and-release
description: Manage the repository and its releases, such as branches, commits, pull requests, merges, conflicts, tags, versions, releases, hotfixes, deployments, rollbacks, restarts and scaling, with a state check before every outward step. Use for any repository operation, release step or live environment action.
---

# Repository and Release

## Overview

Keep the repository history clean and get the right commit released under the right version, with every outward step approved and checked against the actual remote state. Repository and release mistakes become shared and hard to undo: a commit on the wrong branch, a push with unexpected commits, a tag on the wrong commit, a branch merged in the wrong order, notes that don't match what shipped.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [references/BEST_PRACTICES.md](references/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The changelog, for its existing format.

## When to Use

- The action operates on repository state, cuts a release or changes a live environment.
- The work prepares or performs a branch, commit, push, pull request, merge, conflict resolution, tag or version change.
- The work verifies a release candidate or prepares or performs a deployment, rollback, restart or scaling action. Apply AGENTS.md section 3 to restricted actions.

### When Not to Use

- The action changes project setup or shared configuration used to build, run, test or operate the project.
- The action delivers or verifies documentation or code comments.

## Work Procedure

1. Confirm the operation's branch, target and scope. For a release, agree the release scope and version and follow **Order Matters**.
2. Before each applicable action, run its **State Checks** and confirm authorization under AGENTS.md section 3, including any applicable standing instruction.
3. Create branches and resolve conflicts as applicable. When preparing a release, cut the release branch and bump the version.
4. Verify the release candidate using a current full-suite decision and its rationale as inputs. If the decision is missing or stale, report it as a prerequisite before running candidate checks.
5. Verify the merged result after the release merge. Record the outcome and any remaining action or approval.

## The Five Principles

### 1. Check State Before Every Outward Step

Apply the remote-state check in AGENTS.md section 3 and the action-specific **State Checks** below. Fetch when checking repository state. If the observed state differs from what the action requires, stop that action and report the difference.

### 2. Order Matters

Release into the release branch first, tag the commit that resulted, then merge back into the development branch. Never merge a release into the development branch before it has reached the release branch, unless the user directs it.

### 3. One Version, Everywhere

The version is bumped in every file that carries it, in one commit, and the changelog entry, tag and release notes all use the same version.

### 4. Notes Describe What Shipped

The changelog entry is written from verified changes since the last release tag. Behavior or business-rule changes in the release are listed so the user can confirm they're meant to ship.

### 5. Published History Is Fixed

Published tags and changelog entries stay fixed. Deleting and recreating a wrong tag requires explicit approval. Append a violation record if the wrong tag resulted from your own confirmed breach.

## State Checks

| Before | Confirm |
|---|---|
| Creating a branch | Base branch matches its remote; clean working tree |
| Committing | Only the intended changes are included; no secrets or generated files |
| Creating the release branch | Development branch matches its remote; clean working tree |
| Pushing | Branch and target are what the user approved |
| Tagging | Release pull request merged; target branch contains the release commit; version files show the new version |
| Creating release notes | Remote tag points at the intended commit |
| Merging back | The remote development branch still needs the release changes and the local development branch has no unexpected commits |
| Resolving conflicts | Both sides' intent is known. After resolving, run the affected checks. |
| Rolling back | The target version and its migration reversibility are recorded |

Report any unexpected local commits before pushing a branch: a push publishes all of them.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The user said it's merged | Fetch and check; act on the remote state |
| I'll tag now and fix it later | Published tags are fixed; moving one needs approval and a violation record |
| Merging back first saves a step | Releases reach the release branch first, unless the user directs otherwise |
| The commit approval covers the push | Confirm the push is covered under AGENTS.md section 3 |
| The tests passed on the feature branch | Verify the release branch as it will ship |
| Take ours to finish the merge | Resolve each conflict from both sides' intent |

## Red Flags

- A tag on a commit whose version files don't show the tag's version.
- A release branch merged into the development branch before the release target.
- Version bumped in one file but not another.
- Changelog lists changes that aren't in the release, or misses migrations.
- Any push, merge, tag or release done without a fresh state check.
- A commit that mixes unrelated changes or includes generated files or secrets.
- A conflict resolved by discarding one side without checking its intent.

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Scope and version agreed with the user.
- [ ] Version bumped in every version file; changelog entry matches.
- [ ] Build and tests verified on the release branch, or reported as not executed.
- [ ] Each restricted action was authorized under AGENTS.md section 3.
- [ ] Tag confirmed on the remote at the merged release commit.
- [ ] Release target merged back into the development branch.
- [ ] Deploy steps reported; deploy run only if asked.
- [ ] Rollback target and migration reversibility recorded before any deploy or rollback.

## Reporting

Report the version, the commits and tag, each step's status, verification status, and anything left for the user.
