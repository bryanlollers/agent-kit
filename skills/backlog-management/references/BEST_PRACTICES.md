# Backlog Management Best Practices

Standards for maintaining accurate, consistent and persistent project task records.

## Navigation

| Read when | Sections |
|---|---|
| Initializing a backlog | [1. Backlog structure](#1-backlog-structure) |
| Always | [2. Record integrity](#2-record-integrity) |
| Registering or matching tasks | [3. Task registration](#3-task-registration) |
| Managing scope, priorities or dependencies | [4. Scope and dependencies](#4-scope-and-dependencies) |
| Updating task status | [5. Status management](#5-status-management) |
| Recording progress or verification | [6. Progress and evidence](#6-progress-and-evidence) |
| Recording unresolved requirements | [7. Blockers](#7-blockers) |
| Resuming existing work | [8. Task continuity](#8-task-continuity) |
| Completing, cancelling or reconciling tasks | [9. Task closure](#9-task-closure) |
| Writing a checkpoint or recovering an interrupted task | [10. Checkpoints and recovery](#10-checkpoints-and-recovery) |

## 1. Backlog structure

Maintain `BACKLOG.md` directly in the project root.

Initialize new backlogs using the following structure:

```markdown
# Project Backlog

> To disable backlog management, move this file outside the
> project root. Deleting the file is not required.
> To re-enable backlog management, restore this file to the
> project root as BACKLOG.md.

## Active Tasks

## Completed Tasks

## Cancelled Tasks
```

Use the following record structure for active tasks:

```markdown
### TASK-001 — Task title

- Status: Pending
- Priority: Normal
- Created: YYYY-MM-DD
- Updated: YYYY-MM-DD

#### Scope

Requested outcome and boundaries.

#### Acceptance Criteria

- Applicable completion conditions.

#### Dependencies

- Applicable task references.

#### Progress

Material work completed and outstanding work.

#### Verification

Actual verification and review results.

#### Blockers

Outstanding requirements and conditions for resumption.
```

- Include identity, status, priority, dates and scope in every active task record.
- Completed tasks use the compact record structure defined in section 9.
- Include remaining sections only when applicable.
- Keep backlog content focused on task data.
- Do not store execution procedures or lifecycle instructions in task records.
- Do not overwrite an existing backlog during initialization.

## 2. Record integrity

- Assign each new task a unique sequential ID.
- Preserve task IDs throughout the task's lifetime.
- Determine the next available ID from existing active, completed and cancelled records.
- Do not reuse IDs.
- Preserve creation dates for active tasks and update modification
  dates when material changes occur.
- Preserve completion dates for completed tasks.
- Preserve unrelated entries, existing metadata and approved requirements.
- Do not delete task records to simplify the backlog.
- Do not silently normalize or restructure existing records outside the requested scope.

## 3. Task registration

- Match existing tasks by requested outcome, scope and supporting evidence before registering new work.
- Resume or update matching tasks instead of creating duplicates.
- Register tasks using the established requested outcome and available requirements.
- Record unresolved requirements without inventing acceptance criteria or implementation decisions.
- Keep future work pending until execution begins.
- Do not treat registration as authorization to begin work.
- Do not consolidate existing tasks when their outcomes or dependencies differ materially.

## 4. Scope and dependencies

- Record the requested outcome, boundaries and applicable acceptance criteria.
- Preserve approved scope unless a change is authorized.
- Split tasks when their outcomes can be tracked independently and the split is consistent with the approved scope.
- Preserve the relationship between original and resulting tasks.
- Reference dependencies using stable task IDs.
- Check dependencies for missing references, circular relationships and unresolved prerequisites.
- Do not introduce dependencies based solely on assumed implementation order.

Use the following priority levels:

| Priority | Meaning |
|---|---|
| Critical | Immediate attention required due to material risk or disruption. |
| High | Important work that should take precedence. |
| Normal | Standard planned work. |
| Low | Non-urgent or deferred work. |

Default to Normal when no priority is established.

Priority does not override dependencies, authorization or the requested scope.

## 5. Status management

Use the following task statuses:

| Status | Meaning |
|---|---|
| Pending | Registered but not started. |
| In progress | Work has started and remains incomplete. |
| Blocked | Further progress depends on an unresolved requirement. |
| Completed | All applicable completion requirements are satisfied. |
| Cancelled | Work has been explicitly withdrawn or superseded. |

Apply status transitions according to actual task conditions:

| Current status | Permitted transition | Condition |
|---|---|---|
| Pending | In progress | Authorized execution begins. |
| Pending | Blocked | A prerequisite prevents execution. |
| Pending | Cancelled | Cancellation is authorized. |
| In progress | Blocked | An unresolved requirement prevents further progress. |
| In progress | Completed | All applicable completion requirements are satisfied. |
| In progress | Cancelled | Cancellation is authorized. |
| Blocked | Pending | Blocker resolved; execution has not started. |
| Blocked | In progress | Blocker resolved; execution resumes. |
| Blocked | Cancelled | Cancellation is authorized. |

- Keep status aligned with actual progress and evidence.
- Do not use engineering lifecycle phases as task statuses.
- Do not mark work completed solely because implementation or testing has finished.
- Do not silently reopen completed or cancelled tasks.
- Keep pending, in-progress and blocked tasks under Active Tasks.

## 6. Progress and evidence

Record material outcomes that support task continuity and completion.

- Summarize completed work and outstanding requirements.
- Record material decisions, assumptions and scope changes.
- Distinguish implementation results, verification results and review outcomes.
- Identify the scope covered by recorded verification.
- Record failed, blocked, skipped and unexecuted checks accurately.
- Preserve applicable approval decisions and explicitly accepted limitations.
- Distinguish historical evidence from evidence established against the current implementation.
- Do not duplicate complete logs or specialist reports when a concise summary and reference are sufficient.
- Do not record every action as a progress update.
- Do not claim verification or review outcomes that have not been established.

## 7. Blockers

Record blockers with sufficient information to support resumption.

Include:

- The unresolved requirement or condition.
- Its effect on remaining work.
- The affected checks, dependencies or approvals.
- What is needed to resume.

Keep blocked tasks incomplete until the relevant condition is resolved.

Do not treat a blocker as resolved solely because it has been documented.

## 8. Task continuity

- Identify existing tasks using their identity, scope and recorded evidence.
- Preserve previously established requirements and decisions.
- Assess recorded progress against available current evidence.
- Identify outstanding requirements, blockers and dependencies.
- Treat stale or incomplete evidence as requiring reassessment.
- Do not assume previously recorded checks remain valid after relevant changes.
- Do not fabricate missing execution history.
- Report the remaining work and available evidence without assuming ownership of specialist execution.

## 9. Task closure

Complete tasks only when current evidence establishes that all applicable completion requirements are satisfied.

Confirm that:

- The requested outcome and applicable acceptance criteria are satisfied.
- Required verification and reviews are complete.
- Required approvals and final actions are satisfied.
- No mandatory requirement or unresolved blocker remains.
- Accepted exceptions and limitations are accurately recorded.

For completed tasks:

- Move the record to Completed Tasks.
- Replace the detailed task record with a compact two-line entry.
- Preserve the task ID, title, completion date, final outcome
  and material verification evidence.
- Include accepted limitations or exceptions when applicable.
- Remove obsolete active-task metadata and sections.
- Keep the summary concise without losing material completion evidence.

Use exactly two non-empty lines per completed task:

```markdown
### TASK-001 — Task title
- Completed: YYYY-MM-DD | Outcome: Summary. | Verification: Summary.
```

The Completed Tasks section and completion date establish the
task's completed status. Do not retain a separate status field.

For cancelled tasks:

- Confirm cancellation is authorized.
- Record the reason and any remaining work or partial outcomes.
- Set the status to Cancelled.
- Update the modification date.
- Move the record to Cancelled Tasks.
- Preserve task identity and existing evidence.

Do not perform specialist verification or review to establish missing closure evidence.

Do not use task closure as a substitute for engineering completion requirements.

## 10. Checkpoints and recovery

A checkpoint lets a later session recover tracked work after an interrupted or prematurely closed session. It is recovery evidence, not an execution control.

Store one checkpoint per task at `.backlog/checkpoints/<task ID>.md`. Setup keeps this folder Git-ignored. If `.gitignore` does not list `/.backlog/checkpoints/`, write no checkpoints and report that rerunning `agent-kit --backlog` restores the entry.

```markdown
# Checkpoint: TASK-001 — Task title

> Recovery evidence only. Grants no authorization. Verify against the repository before acting.

- Updated: <ISO-8601 UTC>
- Branch / revision: <branch> @ <short SHA, or no commits>

## Approved scope

## Authorizations

<Each approved restricted action: date, exact words and named scope, or None.>

## Completed

## Uncommitted changes

- `path` — change

## Verification

<What ran, its result and what remains unverified.>

## Next step

<One concrete action and the evidence it needs.>
```

**Writing checkpoints**

- Write the checkpoint when a task enters In progress, and update it when the task becomes Blocked. Do not update it after other skill reports; recovery reconciles progress from Git.
- Replace stale content. Record summaries and repository-relative paths, not logs, code or transcripts.
- Do not record secrets, credentials, environment values or personal data.
- Remove the checkpoint when the task is Completed or Cancelled. The backlog record holds the outcome.

**Recovery evidence**

- Recovery requires a uniquely identified task. If the user has not named one, the record must match the request and be In progress or Blocked with a checkpoint. Ambiguous matches and a branch that differs from the checkpoint require user clarification.
- Reconciliation uses committed changes since the recorded revision and current staged, unstaged and untracked changes. Work present in the repository counts as done, and recorded work missing from the repository remains outstanding. Preserve changes of uncertain ownership and record discrepancies.
- The backlog and checkpoint agree before recovery is reported. A reconciled checkpoint identifies the current revision, update time and recorded next action. Verify that recorded authorizations still apply.
- Recovery evidence comes from the existing records and repository state. Project checks, reconstruction of missing work and resumed specialist work are outside recovery.
