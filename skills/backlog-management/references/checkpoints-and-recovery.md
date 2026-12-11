# Checkpoints and recovery

## 10. Checkpoints and recovery

A checkpoint lets a later session recover tracked work after an interrupted or prematurely closed session. It is recovery evidence, not an execution control.

Store one checkpoint per task at `.backlog/checkpoints/<task ID>.md` only when `.gitignore` lists `/.backlog/checkpoints/`. Report a missing entry as a setup issue. Backlog maintenance leaves `.gitignore` untouched.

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
