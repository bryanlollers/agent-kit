---
name: repository-and-release
description: Manage the repository and its releases, such as branches, commits, pull requests, merges, conflicts, tags, versions, releases, hotfixes, deployments, rollbacks, restarts and scaling, with a state check before every outward step. Use for any repository operation, release step or live environment action.
---

# Repository and Release

## Overview

Keep the repository history clean and get the right commit released under the right version, with every outward step approved and checked against the actual remote state. Repository and release mistakes become shared and hard to undo: a commit on the wrong branch, a push with unexpected commits, a tag on the wrong commit, a branch merged in the wrong order, notes that don't match what shipped.

## Prerequisites

Read the changelog for its existing format.

## When to Use

- The action operates on repository state, cuts a release or changes a live environment.
- The work prepares or performs a branch, commit, push, pull request, merge, conflict resolution, tag or version change.
- The work verifies a release candidate or prepares or performs a deployment, rollback, restart or scaling action. Apply AGENTS.md section 3 to restricted actions.

## When Not to Use

- The action changes project setup or shared configuration used to build, run, test or operate the project.
- The action delivers or verifies documentation or code comments.

## Reference navigation

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when this skill is activated. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | The sections for the current branch, commit, merge, release, publish, deployment or rollback action. |
| [Practical guidance](references/BEST_PRACTICES.md#practical-guidance) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [Reporting](references/WORKFLOW.md#reporting) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [State Checks](references/WORKFLOW.md#state-checks) | Preparing an applicable branch, commit, push, tag, release, merge or rollback action. |
| [The Five Principles](references/BEST_PRACTICES.md#the-five-principles) | Preparing repository, release or outward actions. |
