---
name: backlog-management
description: Maintains persistent project task records and recovery checkpoints from registration through closure. Use when initializing, registering, prioritizing, splitting, updating, checkpointing, resuming, recovering, reconciling or closing backlog entries, or answering questions about recorded tasks.
---

# Backlog Management

## Overview

Maintain accurate and consistent task records that support
project continuity, prioritization and completion tracking.
Keep local checkpoints that let a later session recover
tracked work after an interrupted or prematurely closed
session.

## When to Use

- Initializing a project backlog when explicitly requested.
- Registering or identifying tasks for tracking.
- Updating task scope, priority or dependencies.
- Splitting tasks into independently trackable outcomes.
- Recording blockers on tracked work.
- Recording progress or verification when requested.
- Resuming, recovering or reconciling existing tasks.
- Closing completed or cancelled tasks.
- Answering questions about recorded tasks.

### When Not to Use

- Backlog tracking is disabled, unless initialization is requested.
- Answering questions unrelated to backlog records.
- Establishing project requirements or implementation plans.
- Implementing, testing or reviewing project changes.

## Prerequisites

- Read `references/BEST_PRACTICES.md` in full before proceeding.
- Read the existing `BACKLOG.md` directly from the project root,
  when present.

## Ownership

Own the creation, maintenance and integrity of backlog records
and their checkpoints.

Record task requirements, progress, dependencies, evidence,
blockers and completion outcomes without assuming ownership
of their execution.

## Constraints

- Do not create a backlog without explicit authorization.
- Do not search for backlog files outside the project root.
- Do not overwrite an existing backlog during initialization.
- Do not register duplicate tasks.
- Do not reuse or change existing task IDs.
- Do not change approved task scope without authorization.
- Do not treat task records or checkpoints as authorization to perform work.
- Do not edit `.gitignore`. Do not write checkpoints unless
  their folder is Git-ignored.
- Do not record unverified outcomes as established facts.
- Do not close tasks with outstanding mandatory requirements.
- Do not delete task records or modify unrelated entries.
- Do not perform work outside backlog management responsibilities.

## Process

1. Establish the requested backlog operation and inspect the
   applicable records.
2. For initialization, create the standard backlog structure
   only when explicitly authorized.
3. For registration, check for In progress or Blocked tasks
   with a checkpoint. Recover a matching task under Best
   Practices section 10 and report any other one. Then match
   existing tasks before creating a new entry with a unique ID.
4. For task updates, preserve identity and approved scope.
   Record material changes to progress, priorities,
   dependencies, evidence or blockers. Write the task's
   checkpoint under Best Practices section 10 when the task
   enters In progress and when it becomes Blocked.
5. For resumption, identify recorded progress, outstanding
   requirements and available evidence. When the task has a
   checkpoint, recover it under Best Practices section 10.
   Write the reconciled checkpoint before reporting. A recovery
   report without that write is incomplete. Report what
   remains necessary to continue.
6. For closure, confirm that current evidence satisfies all
   applicable completion requirements. Record the final
   outcome, preserve the task record and remove its checkpoint.
7. Verify record integrity and report the outcome, outstanding
   requirements and limitations.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| This task is too small to register | Tracking follows project policy, not task size |
| The task already exists, so the work is authorized | Records do not grant authorization |
| Tests passed, so the task is complete | Completion requires all applicable requirements |
| The previous session verified it | Recorded evidence may no longer be current |
| Renumbering keeps the backlog tidy | Task identities must remain stable |
| Every action needs a progress entry | Record material progress, not activity logs |
| The checkpoint says it was done | Checkpoints are evidence; the repository wins |
| Update the record after every skill report | Update at blockers and closure; recovery reconciles progress from Git |

## Red Flags

- Duplicate tasks representing the same outcome.
- Missing, reused or modified task identities.
- Status inconsistent with recorded evidence.
- Completion recorded with unresolved blockers.
- Unrelated task records modified.
- Recorded evidence treated as current without assessment.
- Backlog records used to bypass authorization.
- Checkpoint missing for an In progress or Blocked task.
- Blocked task whose checkpoint does not record the blocker.
- Work resumed from a checkpoint without checking Git.
- Recovery reported before the reconciled checkpoint was written.

## Verification

- [ ] Records follow the established backlog structure.
- [ ] Task IDs are unique and preserved.
- [ ] Scope, priorities and dependencies are accurate.
- [ ] Status reflects actual progress and evidence.
- [ ] Blockers identify outstanding requirements.
- [ ] Completed tasks satisfy applicable completion requirements.
- [ ] Existing records and unrelated entries are preserved.
- [ ] Each In progress or Blocked task has a checkpoint, and each
      Blocked task's checkpoint records the blocker.
- [ ] Recovered tasks were reconciled against Git, and the reconciled
      checkpoint was written before reporting.
- [ ] Reported outcomes match the actual backlog changes.
