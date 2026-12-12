---
name: backlog-management
description: Maintains project backlog records and recovery checkpoints. Use at the start of tracked project changes or actionable investigations when the project root contains BACKLOG.md, when tracked work is blocked or reaches a final review outcome, or when explicitly asked to initialize a backlog, or when registering, splitting, prioritizing, updating, recovering, reconciling or closing tracked tasks, recording blockers and progress, or answering questions about existing backlog entries.
---

# Backlog Management

## Overview

Maintain accurate task records and recovery checkpoints that support project continuity, prioritization and completion tracking.

Preserve established requirements, decisions and evidence across sessions without assuming ownership of task execution.

## Prerequisites

Read [the foundational standards](references/best-practices.md) in full.

Read the existing `BACKLOG.md` directly from the project root,
  when present.

Read the applicable topics in full before the affected action. Reassess applicability when scope or evidence changes. Reuse any reference whose full, current contents are already in context.

- [When matching, registering, splitting, reprioritizing or changing the scope or dependencies of a task](references/task-registration-and-scope.md)
- [When recording progress, evidence or blockers, or resuming tracked work](references/progress-and-blockers.md)
- [When completing or cancelling a task](references/task-closure.md)
- [When writing, updating, using or removing a checkpoint, including when resuming interrupted work](references/checkpoints-and-recovery.md)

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

## Ownership

Own the creation, maintenance and integrity of backlog records
and their checkpoints.

Record task requirements, progress, dependencies, evidence,
blockers and completion outcomes without assuming ownership
of their execution.

## Tracking boundaries

- Check only the project-root `BACKLOG.md` when the work needs tracking or the user requests a backlog operation. General questions, factual project questions and backlog queries do not require task registration.
- When tracking is enabled, match, register or recover the task before tracked work begins. Reconcile after a blocker or final review outcome and before reporting overall completion.
- Continue without tracking when the file is absent. Obtain explicit authorization before creating, restoring or relocating the backlog.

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

1. Establish the requested backlog operation, affected task records and applicable authorization.
2. Inspect existing records, relevant checkpoints and available evidence.
3. For initialization, create the standard backlog structure only when explicitly authorized, using the backlog structure standards.
4. For registration or task identification, follow **Task Registration**.
5. For scope, priority, dependency, status, progress, blocker or task-splitting operations, follow **Task Updates**.
6. For resumption, reconciliation or interrupted work, follow **Task Recovery**.
7. For completion or cancellation, follow **Task Closure**.
8. For questions about recorded tasks, report the requested information from existing records. Distinguish recorded evidence from current verified outcomes.
9. Complete applicable **Verification** and report the resulting record state, outstanding requirements and limitations.

## Task Registration

1. Inspect In progress and Blocked tasks with checkpoints. Recover a matching task according to **Task Recovery** and report any other such tasks.
2. Match existing records against the requested outcome, scope and supporting evidence according to the task registration standards.
3. Resume or update a matching task rather than registering a duplicate.
4. When no matching task exists, assign a unique sequential task ID according to the record integrity standards.
5. Record established scope, requirements, applicable acceptance criteria, priority and dependencies.
6. Establish the task's status according to the status management standards.
7. Write the required checkpoint when the task enters In progress or Blocked according to the checkpoint and recovery standards.

## Task Updates

1. Identify the affected task and inspect its current record, status and supporting evidence.
2. Confirm the requested update preserves task identity and approved scope.
3. For scope, priority, dependency or task-splitting changes, apply the scope and dependency standards. Preserve relationships between original and resulting tasks.
4. Record material progress, decisions, verification and review outcomes according to the progress and evidence standards.
5. For blockers, record the unresolved condition, its effect, outstanding requirements and resumption conditions according to the blocker standards.
6. Apply permitted status transitions according to the status management standards.
7. Write or update the checkpoint when the task enters In progress or becomes Blocked according to the checkpoint and recovery standards.
8. Verify that the updated record and applicable checkpoint reflect the established evidence.

Do not update records or checkpoints after every specialist report. Record material outcomes at the applicable tracking points.

## Task Recovery

1. Identify the task using its stable ID, requested outcome, recorded scope and available evidence.
2. Inspect recorded progress, outstanding requirements, dependencies, blockers and applicable authorizations.
3. When a checkpoint exists, perform recovery according to the checkpoint and recovery standards.
4. Reconcile recorded work and verification evidence against the current repository state. Preserve changes of uncertain ownership and report discrepancies.
5. Identify completed work, outstanding requirements, stale evidence and the recorded return point.
6. Write the reconciled state to the backlog record and applicable checkpoint before reporting.
7. Report the recovered task, reconciled state, remaining requirements and next recorded action.

A recovery report without the required reconciled checkpoint write is incomplete.

Do not reconstruct missing work, execute specialist actions or assume that recorded authorizations remain applicable.

## Task Closure

1. Identify the task, requested closure outcome and current supporting evidence.
2. For completion, confirm that all applicable closure requirements in the task closure standards are satisfied.
3. If mandatory requirements, verification, reviews, approvals or final actions remain outstanding, preserve the incomplete status and report what prevents closure.
4. For cancellation, confirm authorization and record the reason, partial outcomes and remaining work.
5. Apply the appropriate status transition and move the record to the corresponding backlog section using the status management and task closure standards.
6. Record the final outcome, material evidence and modification date.
7. Remove the task's checkpoint according to the checkpoint and recovery standards.
8. Verify the final record and checkpoint state before reporting closure.

Do not perform missing engineering verification or review to establish closure evidence.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| This task is too small to register | Tracking follows project policy, not task size |
| The task already exists, so the work is authorized | Records do not grant authorization |
| Registering a new task is easier | Match existing outcomes before creating records |
| Tests passed, so the task is complete | Completion requires all applicable requirements |
| The previous session verified it | Assess whether recorded evidence remains current |
| Renumbering keeps the backlog tidy | Task identities must remain stable |
| Splitting every step improves tracking | Track independently meaningful outcomes |
| Every action needs a progress entry | Record material outcomes, not activity logs |
| The checkpoint says it was done | Reconcile recorded evidence against the repository |
| Update the record after every skill report | Update at applicable tracking points |
| The blocker has been documented | Documentation does not resolve a blocker |
| Close the task and finish the rest later | Mandatory outstanding requirements prevent completion |
| The checkpoint can be removed now | Remove it only when the task is Completed or Cancelled |

## Red Flags

- Backlog initialized without explicit authorization.
- Duplicate tasks representing the same outcome.
- Missing, reused or modified task identities.
- Task scope changed without authorization.
- Invalid status transitions.
- Status inconsistent with recorded evidence.
- Missing or circular task dependencies.
- Completion recorded with unresolved mandatory requirements.
- Historical verification treated as current without assessment.
- Unrelated task records modified.
- Backlog records or checkpoints treated as authorization.
- Missing checkpoints for In progress or Blocked tasks.
- Blocked task checkpoints without recorded blockers.
- Checkpoints written outside the Git-ignored location.
- Work recovered without reconciliation against Git.
- Recovery reported before the reconciled state was written.
- Checkpoints retained after task closure.
- Specialist work performed during backlog management.

## Verification

- [ ] Check the answer or operation against the relevant saved records and checkpoints. For changes, confirm the persisted result follows the established structure and preserves IDs, unrelated entries, approved scope and decisions.
- [ ] Verify the evidence that supports each affected status, priority and dependency. Apply the record matching, recovery, checkpoint and closure checks relevant to the operation, including authorization for cancellation and distinguishing current evidence from history.
- [ ] Report the verified result, outstanding requirements and any blocker with its resumption condition. Confirm the work stayed within backlog ownership.
