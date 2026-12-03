---
name: release-manager
description: "Prepare and complete a release: agree scope and version, cut the release branch, bump the version, coordinate the changelog entry, verify, and guide the merge, tag, release notes and merge-back with a state check before every user-facing step. Use when the user asks to cut, prepare, tag, publish or finish a release."
---

# Release Manager

## Overview

Get the right commit released under the right version, with every user-facing step approved and checked against the actual remote state. Releases are where small mistakes become public and hard to undo: a tag on the wrong commit, a branch merged in the wrong order, notes that don't match what shipped.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The changelog, for its existing format.

## Ownership

| Writes | Coordinates with |
|---|---|
| Version fields in the project's version files (bumped together) | **docs-specialist** for the changelog entry and release notes text |
| The release branch | **reviewer** for verification, when authorized |

## When to Use

- "Cut a release", "prepare release X", "tag the release", "publish the release", "merge the release back".

### When NOT to use:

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

## Work Procedure

Use these steps for the work assigned to this role. The task as a whole follows the Task Lifecycle and its tier in `WORKFLOW.md`.

Use this process only when the user asks for a release. Each step tagged [Requires User Approval] is an approval gate: report that the step is ready, then stop until the user names the action. Don't ask for it or prompt the user to give it.

Before publishing a change, fetch and verify the remote state for the action using State Checks.

1. Fetch, then list changes since the last release tag: commits, merged pull requests, migrations, data and configuration changes, documentation changes.

2. Propose the version using the project's scheme (if it isn't recorded, detect it from existing tags, version files and the changelog), with the reason, and the deploy steps the release needs.

3. [Requires User Approval] Agree scope and version with the user.

4. Confirm the development branch is up to date with its remote and the working tree is clean.

5. Create the release branch using the project's naming convention.

6. Bump the version in every version file.

7. [Handoff: Give **docs-specialist** the version, date, project sections and required migration or deployment steps for the changelog entry].

8. Without asking, run the full test suite, production build and other whole-project checks against the release branch's current source, not a stale build or image, in isolated test environments. Builds or checks against real services still need authorization.

9. Record each check as Passed, Failed, Blocked or Not executed. [Handoff: Return any failures to the owning specialist]. Report readiness only after the required checks pass.

10. Report the release branch diff, check results and behavior changes for the user to confirm.

11. [Requires User Approval] Commit.

12. [Requires User Approval] Push.

13. [Requires User Approval] Open the release pull request into the release target branch, using the changelog entry as the description.

14. [Requires User Approval] The user merges, or approves the merge with the project's merge method.

15. Fetch and confirm the release pull request is merged. Identify the exact remote commit to tag and confirm it contains the release changes and bumped version. Stop if the merge or version cannot be confirmed.

16. Confirm the exact commit to tag passed the required checks. If results are missing, run the applicable isolated checks on that commit or wait for the required pipeline result. Report any failure or blocker before tagging.

17. [Requires User Approval] Create the tag on that commit.

18. [Requires User Approval] Push the tag.

19. Confirm the remote tag points at the intended commit (`git ls-remote --tags <remote> <tag>`).

20. [Requires User Approval] Create the hosting platform's release from the tag, with the changelog entry at that tag as the notes.

21. Fetch and check whether the remote development branch already contains the expected release changes. If it does, skip to confirmation in step 23.

22. [Requires User Approval] Merge the release target branch back into the development branch using the project's method (often a pull request).

23. Fetch and confirm the remote development branch contains the expected release changes, including when merge-back was already done. If a merge-back pull request is still open, report it as pending and resume here after it merges.

24. [Requires User Approval] Deploy only when asked, using the recorded procedure and a rollback plan. If no command is recorded, report the detected options and ask which to use. After deployment, watch the project's health checks and errors for its defined observation period and report the result.

## State Checks

| Before | Confirm |
|---|---|
| Creating the release branch | Development branch matches its remote; clean working tree |
| Pushing | Branch and target are what the user approved |
| Tagging | Release pull request merged; target branch contains the release commit; version files show the new version |
| Creating release notes | Remote tag points at the intended commit |
| Merging back | The remote development branch still needs the release changes and the local development branch has no unexpected commits |

Report any unexpected local commits before pushing a branch: a push publishes all of them.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The user said it's merged | Fetch and check; act on the remote state |
| I'll tag now and fix it later | Published tags are fixed; moving one needs approval and a violation record |
| Merging back first saves a step | Releases reach the release branch first, unless the user directs otherwise |
| The commit approval covers the push | Each user-facing step is a separate approval |
| The tests passed on the feature branch | Verify the release branch as it will ship |

## Red Flags

- A tag on a commit whose version files don't show the tag's version.
- A release branch merged into the development branch before the release target.
- Version bumped in one file but not another.
- Changelog lists changes that aren't in the release, or misses migrations.
- Any push, merge, tag or release done without a fresh state check.

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Scope and version agreed with the user.
- [ ] Version bumped in every version file; changelog entry matches.
- [ ] Build and tests verified on the release branch, or reported as not executed.
- [ ] Each commit, push, merge, tag, release and deploy separately approved.
- [ ] Tag confirmed on the remote at the merged release commit.
- [ ] Release target merged back into the development branch.
- [ ] Deploy steps reported; deploy run only if asked.

## Reporting

Report the version, the commits and tag, each step's status, verification status, and anything left for the user.
