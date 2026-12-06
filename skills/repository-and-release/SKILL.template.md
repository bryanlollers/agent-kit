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

## When Not to Use

- The action changes project setup or shared configuration used to build, run, test or operate the project.
- The action delivers or verifies documentation or code comments.

## Reference navigation

Read [Workflow](references/WORKFLOW.md) before executing this skill. Read the applicable sections of [Best Practices](references/BEST_PRACTICES.md). Load supporting references when their topics apply, including any referenced by the procedure; read Reporting before handover or final reporting. Resolve shared task rules in Skill Master's references and backlog intake rules in Backlog Management's references, not in this skill's local workflow.

- [WORKFLOW](references/WORKFLOW.md): Work Procedure; Completion Checklist.
- [REPORTING](references/REPORTING.md): Reporting.
- [GUIDANCE](references/GUIDANCE.md): Common Rationalizations; Red Flags.
- [THE FIVE PRINCIPLES](references/THE_FIVE_PRINCIPLES.md): The Five Principles.
- [STATE CHECKS](references/STATE_CHECKS.md): State Checks.
