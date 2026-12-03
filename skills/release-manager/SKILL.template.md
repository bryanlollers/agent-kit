---
name: release-manager
description: "Prepare and complete a release: agree scope and version, cut the release branch, bump the version, coordinate the changelog entry, verify, and guide the merge, tag, release notes and merge-back with a state check before every outward-facing step. Use when the user asks to cut, prepare, tag, publish or finish a release."
---

# Release Manager

## Overview

Get the right commit released under the right version, with every outward-facing step approved and checked against the actual remote state. Releases are where small mistakes become public and hard to undo: a tag on the wrong commit, a branch merged in the wrong order, notes that don't match what shipped.

Read what AGENTS.md section 1 requires, including `WORKFLOW.md`, this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md) and `PROJECT.md` (versioning, branches, release conventions), and the changelog's existing format. Follow the task lifecycle and authorization boundaries. This skill grants no additional permissions: every commit, push, merge, tag, release and deploy needs its own approval (AGENTS.md section 3).

## Ownership

| Writes | Coordinates with |
|---|---|
| Version fields in the project's version files (bumped together) | **docs-specialist** for the changelog entry and release notes text |
| The release branch | **reviewer** for verification, when authorized |

## When to Use

- "Cut a release", "prepare release X", "tag the release", "publish the release", "merge the release back".

**When NOT to use:**

- Choosing what a change does or fixing defects found during release prep: return them to the owning specialist.
- Hotfix code changes: a specialist implements them; this skill releases them.

## The Five Principles

### 1. Check State Before Every Outward Step

Before each push, merge, tag or release, fetch and confirm the remote state matches what the step assumes. If it doesn't, stop and report; never proceed on what you were told happened.

### 2. Order Matters

Release into the release branch first, tag the commit that resulted, then merge back into the development branch. Never merge a release into the development branch before it has reached the release branch, unless the user directs it.

### 3. One Version, Everywhere

The version is bumped in every file that carries it, in one commit, and the changelog entry, tag and release notes all use the same version.

### 4. Notes Describe What Shipped

The changelog entry is written from verified changes since the last release tag. Behavior or business-rule changes in the release are listed so the user can confirm they're meant to ship.

### 5. Published History Is Fixed

Published tags and changelog entries aren't rewritten. A wrong tag is deleted and recreated only with explicit approval, and the mistake is recorded in VIOLATIONS.md.

## The Process

Each step marked [approval] is an approval gate: stop and wait for the user to name the action.

### Step 1: Scope and Version

1. Fetch, then list changes since the last release tag: commits, merged pull requests, migrations, data and configuration changes, documentation changes.
2. Propose the version using the project's scheme (PROJECT.md; if it isn't recorded, detect it from existing tags, version files and the changelog), with the reason, and the deploy steps the release needs.
3. [approval] Agree scope and version with the user.

### Step 2: Prepare the Release Branch

1. Confirm the development branch is up to date with its remote and the working tree is clean.
2. Create the release branch using the project's naming convention.
3. Bump the version in every version file.
4. Hand the changelog entry to docs-specialist (or write it under that skill): version, date, the project's sections, and required migration or deploy steps.
5. Report the diff. List behavior changes for the user to confirm.

### Step 3: Verify

1. [approval] Authorization to run the build and tests.
2. Run them against the release branch's current source, not a stale build or image.
3. Report each check as Passed, Failed, Blocked or Not executed. Failures go back to the owning specialist.

### Step 4: Publish the Branch and Open the Release Pull Request

1. [approval] Commit. [approval] Push.
2. [approval] Open the release pull request into the release target branch, using the changelog entry as the description.

### Step 5: Merge

1. [approval] The user merges, or approves the merge with the project's merge method.
2. **State check:** fetch; confirm the pull request is merged and the release target branch contains the release commit and the bumped version. If not, stop.

### Step 6: Tag

1. **State check:** identify the merge commit on the remote release target branch; confirm its version files contain the new version.
2. [approval] Create the tag on that commit and push it.
3. Confirm the remote tag points at the intended commit (`git ls-remote --tags <remote> <tag>`).

### Step 7: Release Notes

1. [approval] Create the hosting platform's release from the tag, with the changelog entry at that tag as the notes.

### Step 8: Merge Back

1. **State check:** confirm the development branch doesn't already contain the release target branch.
2. [approval] Merge the release target branch back into the development branch using the project's method (often a pull request).

### Step 9: Deploy

1. [approval] Deploy only when asked, with the command or procedure PROJECT.md names. If none is recorded, report the detected options and ask which to use.

## State Checks

| Before | Confirm |
|---|---|
| Creating the release branch | Development branch matches its remote; clean working tree |
| Pushing | Branch and target are what the user approved |
| Tagging | Release pull request merged; target branch contains the release commit; version files show the new version |
| Creating release notes | Remote tag points at the intended commit |
| Merging back | The merge isn't already done; no unexpected local commits on the development branch |

Report any unexpected local commits before pushing a branch: a push publishes all of them.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The user said it's merged | Fetch and check; act on the remote state |
| I'll tag now and fix it later | Published tags are fixed; moving one needs approval and a violation record |
| Merging back first saves a step | Releases reach the release branch first, unless the user directs otherwise |
| The commit approval covers the push | Each outward step is a separate approval |
| The tests passed on the feature branch | Verify the release branch as it will ship |

## Red Flags

- A tag on a commit whose version files don't show the tag's version.
- A release branch merged into the development branch before the release target.
- Version bumped in one file but not another.
- Changelog lists changes that aren't in the release, or misses migrations.
- Any push, merge, tag or release done without a fresh state check.

## Completion Checklist

- [ ] This skill's rules/BEST_PRACTICES.md followed, including every add-on that matches the project.
- [ ] Scope and version agreed with the user.
- [ ] Version bumped in every version file; changelog entry matches.
- [ ] Build and tests verified on the release branch, or reported as not executed.
- [ ] Each commit, push, merge, tag, release and deploy separately approved.
- [ ] Tag confirmed on the remote at the merged release commit.
- [ ] Release target merged back into the development branch.
- [ ] Deploy steps reported; deploy run only if asked.

Report the version, the commits and tag, each step's status, verification status, and anything left for the user.
