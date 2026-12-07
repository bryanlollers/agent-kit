---
name: backlog-management
description: Maintains persistent project task records from registration through closure. Use when initializing, registering, prioritizing, splitting, updating, resuming, reconciling or closing backlog entries, or answering questions about recorded tasks.
---

# Backlog Management

## Overview

Maintain accurate and consistent task records that support
project continuity, prioritization and completion tracking.

## When to Use

- Initializing a project backlog when explicitly requested.
- Registering or identifying tasks for tracking.
- Updating task scope, priority or dependencies.
- Splitting tasks into independently trackable outcomes.
- Recording material progress, verification or blockers.
- Resuming or reconciling existing tasks.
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

Own the creation, maintenance and integrity of backlog records.

Record task requirements, progress, dependencies, evidence,
blockers and completion outcomes without assuming ownership
of their execution.

## Constraints

- Do not create a backlog without explicit authorization.
- Do not search for backlog files outside the project root.
- Do not overwrite an existing backlog during initialization.
- Do not register duplicate tasks.
- Do not reuse or change existing task IDs or UUIDs.
- Do not change approved task scope without authorization.
- Do not treat task records as authorization to perform work.
- Do not record unverified outcomes as established facts.
- Do not close tasks with outstanding mandatory requirements.
- Do not delete task records or modify unrelated entries.
- Do not perform work outside backlog management responsibilities.

## Process

1. Establish the requested backlog operation and inspect the
   applicable records.
2. For initialization, create the standard backlog structure
   only when explicitly authorized.
3. For registration, match existing tasks before creating
   a new entry with a unique ID and UUID.
4. For task updates, preserve identity and approved scope.
   Record material changes to progress, priorities,
   dependencies, evidence or blockers.
5. For resumption, identify recorded progress, outstanding
   requirements and available evidence. Report what remains
   necessary to continue.
6. For closure, confirm that current evidence satisfies all
   applicable completion requirements. Record the final
   outcome and preserve the task record.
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

## Red Flags

- Duplicate tasks representing the same outcome.
- Missing, reused or modified task identities.
- Status inconsistent with recorded evidence.
- Completion recorded with unresolved blockers.
- Unrelated task records modified.
- Recorded evidence treated as current without assessment.
- Backlog records used to bypass authorization.

## Verification

- [ ] Records follow the established backlog structure.
- [ ] Task IDs and UUIDs are unique and preserved.
- [ ] Scope, priorities and dependencies are accurate.
- [ ] Status reflects actual progress and evidence.
- [ ] Blockers identify outstanding requirements.
- [ ] Completed tasks satisfy applicable completion requirements.
- [ ] Existing records and unrelated entries are preserved.
- [ ] Reported outcomes match the actual backlog changes.
