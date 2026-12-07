# Backlog Management Best Practices

Standards for maintaining accurate, consistent and persistent project task records.

## Navigation

| Read when | Sections |
|---|---|
| Initializing a backlog | 1. Backlog structure |
| Creating or modifying records | 2. Record integrity |
| Registering or matching tasks | 3. Task registration |
| Managing scope, priorities or dependencies | 4. Scope and dependencies |
| Updating task status | 5. Status management |
| Recording progress or verification | 6. Progress and evidence |
| Recording unresolved requirements | 7. Blockers |
| Resuming existing work | 8. Task continuity |
| Completing or cancelling tasks | 9. Task closure |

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

Use the following task record structure:

```markdown
### TASK-001 — Task title

- UUID: <standard UUID>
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

- Include identity, status, priority, dates and scope in every task record.
- Include remaining sections only when applicable.
- Keep backlog content focused on task data.
- Do not store execution procedures or lifecycle instructions in task records.
- Do not overwrite an existing backlog during initialization.

## 2. Record integrity

- Assign each new task a unique sequential ID and standard UUID.
- Preserve task IDs and UUIDs throughout the task's lifetime.
- Determine the next available ID from existing active, completed and cancelled records.
- Do not reuse IDs or UUIDs.
- Preserve creation dates and update modification dates when material changes occur.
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
- Do not use engineering lifecycle stages as task statuses.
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

- Set the status to Completed.
- Record the final outcome and supporting evidence.
- Update the modification date.
- Move the record to Completed Tasks.
- Preserve task identity, scope and material evidence.

For cancelled tasks:

- Confirm cancellation is authorized.
- Record the reason and any remaining work or partial outcomes.
- Set the status to Cancelled.
- Update the modification date.
- Move the record to Cancelled Tasks.
- Preserve task identity and existing evidence.

Do not perform specialist verification or review to establish missing closure evidence.

Do not use task closure as a substitute for engineering completion requirements.
