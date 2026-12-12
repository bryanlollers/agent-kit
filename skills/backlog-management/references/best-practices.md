# Backlog Management Best Practices

Maintain the root backlog and its checkpoint records. Record established scope, decisions, approvals and evidence. Establishing requirements, planning implementation and performing or reviewing project changes are outside backlog maintenance.

## 1. Backlog structure

Maintain `BACKLOG.md` directly in the project root.

An authorized initialization uses this structure:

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
- Include optional sections only when applicable.
- Keep backlog content focused on task data.
- Do not store execution procedures or lifecycle instructions in task records.
- Do not overwrite an existing backlog during initialization.

## 2. Record integrity

Record identity and history must remain stable so task evidence and dependencies remain traceable.

- Assign each new task a unique sequential ID.
- Determine the next ID from all active, completed and cancelled records. Preserve existing IDs permanently.
- Preserve creation dates for active tasks and update modification
  dates when material changes occur.
- Preserve completion dates for completed tasks.
- Preserve unrelated entries, existing metadata and approved requirements.
- Do not delete task records to simplify the backlog.
- Do not silently normalize or restructure existing records outside the requested scope.

## 5. Status management

Use the following task statuses:

| Status | Meaning |
|---|---|
| Pending | Registered but not started. |
| In progress | Work has started and remains incomplete. |
| Blocked | Further progress depends on an unresolved requirement. |
| Completed | All applicable completion requirements are satisfied. |
| Cancelled | Work has been explicitly withdrawn or superseded. |

The following transitions define permitted record states, not a prescribed execution sequence. Apply them according to actual task conditions:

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
