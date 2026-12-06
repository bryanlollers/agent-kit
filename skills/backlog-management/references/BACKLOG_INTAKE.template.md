# Backlog Intake

## 2. Backlog intake

Record entries in the formats in BACKLOG.md.

### Intake and identity

- Record requested project work before starting it as `TASK-NNN`. Its scope comes from the request. Record findings from a requested review or audit as `REVIEW-NNN` and keep them `Pending` until remediation is authorized. Keep questions and unrelated observations out of the active task list.
- For each prefix, assign new numbers above the highest already issued, including IDs in completion summaries, dependency references and known archives. Keep completed prerequisite IDs traceable in completion summaries.
- Give each new task, finding and split part its own `Entry UUID`. Generate one with `node -p "require('node:crypto').randomUUID()"`. Preserve the UUID when renumbering an existing entry. Fill missing UUIDs when updating or claiming older entries and before writing UUID-based checkpoints.
- Add applicable current fields to older entries and preserve approved scope, IDs, session claims, evidence and blockers. Record unknowns as outstanding.
- When work needs clarification, record provisional intake first. Capture the request, known scope, unresolved choices and next clarification action. Resume the same entry and confirm scope and acceptance criteria before leaving DEFINE.
- Check the session claims, prerequisites and blockers relevant to the recorded scope. Refresh readiness as the scope becomes clear.

### Readiness and dependencies

- Stay within named work. When asked to choose, select the highest-priority actionable entry in scope. Check authorization, prerequisites, blockers and session claims. Readiness questions are read-only.
- Claim authorized work by recording the session and setting `In progress`. Keep the same entry and claim when changing skills. Update the stage and next action. Avoid concurrent work on overlapping files or responsibilities.
- Record prerequisite IDs and the evidence needed to start dependent work, and check that the evidence is still current (Skill Master's TASK_LIFECYCLE.md section 1). If current review and passing task checks suffice, dependent work can start while a prerequisite awaits the suite. Close the dependent entry after its prerequisites are complete.
- Use **Slices** in TASK_LIFECYCLE.md section 1 to determine when separate entries are needed. Record the outcome, checks, prerequisite IDs, class and `Split from` reference for each part. Parts inherit approved scope. Remediation findings still need authorization. Record each part's review separately and associate combined checks with the integrating part.

### Task classes

| Class | Work |
|---|---|
| `DOCS` | Documentation-only changes. Classify generator or installer code changes separately. |
| `AUDIT` | Read-only review or investigation. |
| `TEST` | Tests, fixtures or test infrastructure. |
| `CHANGE` | Implementation, fixes and refactors. |
| `RELEASE` | Repository actions, versioning, packaging, and preparation or rollout of a release. |
| `OPS` | Operating or restoring an existing environment, such as restarts, scaling or standalone recovery rollbacks. |

Classify by the primary requested outcome. A rollback carried out as part of a release plan stays in `RELEASE`. A standalone rollback requested to restore service is `OPS`. Apply the split rules above when outcomes need separate tracking.

### Closure records and recovery

- Record failed, blocked or deferred checks, remaining work and the return point in the existing entry.
- Close in dependency order under Skill Master's TASK_LIFECYCLE.md section 1. A read-only audit uses its review and requested checks as evidence. Record removed IDs and dispositions in one-line summaries so prerequisite references remain traceable. Reconcile `Invalidated` entries only within the recorded scope.
- Keep validly closed tasks closed. Give each authorized follow-up or regression fix a new task ID and UUID. Reference the original task ID and preserve its completion summary.
- Reopen a task only when evidence shows that it failed to meet its original closure criteria at the time it closed. Restore the active entry with the same ID, UUID and approved scope, set it to `In progress`, and record why it reopened and the next action. Keep the earlier completion summary as historical evidence and mark it superseded. Apply the readiness and dependency rules before resuming affected work.
- Preserve archive sources. Keep recoverable work in **Recovered backlog entries for review** with its source, original ID or heading, UUID if present, remaining scope, dependencies and recorded status. Register approved recovered work as a new entry with a new ID and UUID and link it to the source. Treat old statuses, checks and checkpoints as historical evidence.
