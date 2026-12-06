# Agent Execution Harness

Helps an agent resume an active task after a session ends or changes hands. The installer supplies the instructions and checkpoint template. The agent writes the working records and checks them against Git during recovery.

The harness records execution state. [AGENTS.md](../../AGENTS.md) governs authorization, [TASK_LIFECYCLE.md](../skills/skill-master/references/TASK_LIFECYCLE.md) defines the lifecycle, and [BACKLOG.md](../../BACKLOG.md) tracks tasks. Skills in `.agents/skills/` guide the work. Status terms come from EVIDENCE_AND_REPORTING.md section 4.

Records are evidence, not current truth, and **never grant authorization**. If a record and the repository disagree, the repository wins.

## Files

- `README.md`, `templates/checkpoint.md`: governing.
- `state/active-task.json` and `checkpoints/<entry_uuid>.md`: working records, one checkpoint per backlog entry. Use `checkpoints/<task_slug>.md` for work outside the backlog. Create the folders if missing. Write the checkpoint from the template first, then update the active-task record to point to it. Both records stay Git-ignored and local to the working copy.

## Active-task state

`state/active-task.json` records the active task's identity and resume position. Scope, status, session claim and dependencies stay in the backlog.

- `schema`: `1`
- `task_id`: backlog ID, or a short slug for a task outside the backlog; `null` when no task is active
- `entry_uuid`: the backlog entry's immutable UUID, or `null` for a slug-based task or when no task is active. Older records may omit this field.
- `branch`, `revision`: `git branch --show-current` and `git rev-parse --short HEAD` when written. On a branch with no commits, record the branch name and `revision: null`.
- `next_skill`: exact installed skill name for the next step, or `null` when unnecessary. Older records may use `domain`. Resolve `reviewer` to `code-review-and-quality`, `backlog-manager` to `backlog-management`, `devops-specialist` to `devops-and-configuration`, `release-manager` to `repository-and-release`, `docs-specialist` or `docs-and-comments` to `documentation-and-comments`, `frontend-specialist` or `frontend-and-ui` to `frontend-ui-engineering`, `backend-specialist` or `backend-and-server` to `backend-engineering`, and `domain`, `domain-rules-specialist`, `domain-rules` or `domain-driven` to `backend-engineering` when they match the saved action. For other retired skills, select the applicable installed skill from the saved action and current source.
- `stage`: TASK_LIFECYCLE.md section 1 stage; `verification`: EVIDENCE_AND_REPORTING.md section 4 term
- `checkpoint`: path; `next_step`: one concrete action; `updated_at`: ISO-8601 UTC

When a task finishes, set `task_id` and `entry_uuid` to `null`. Keep its checkpoint while its backlog entry remains, if it has one.

## Context loading

Load in order, stopping once the next step is covered:

1. The governing documents (and sections) read for this task; never substitute a summary or checkpoint.
2. The task's `BACKLOG.md` entry, matched by entry UUID when available.
3. Its checkpoint. For a slug-based task outside the backlog, use the objective and approved scope recorded there.
4. The skill applicable to the next action. Use the backlog, checkpoint and matching active state as evidence, then check the selection rules in TASK_LIFECYCLE.md section 1.
5. Only the files the next step needs, starting with those the checkpoint lists.

Don't reload recorded investigations, unrelated files, inactive skills or past conversation. Re-read a recorded file only if it changed since the checkpoint's revision or the next step needs its exact contents.

## When to checkpoint

When **Checkpoints** in TASK_LIFECYCLE.md section 1 applies, update it and the state at these points:

- when the task starts;
- when a change materially affects what the next session must do or verify;
- before stopping at an authorization boundary;
- before ending or handing over a session, and when the tool shows context running low;
- when the task completes.

Keep the checkpoint under the same task identity when skills change. Record routine skill changes in the task's next action when useful. Replace stale details as work progresses. A checkpoint records progress and evidence. If uncommitted edits are lost, use it to identify what must be reconstructed from source.

## Recovery

1. Read the governing documents the task needs.
2. If the user names a task to resume, resolve it first. Check the active and archived backlog entries and recoverable entries under review, using the UUID or scope to distinguish reused task numbers. Ask which to resume if several entries still match. When asking, list each match with its UUID, title, source and status, and note which one the active-task record names. Use the selected entry's UUID-based checkpoint, a matching legacy checkpoint or the named task's slug-based checkpoint as applicable. When the user gives no task, use `state/active-task.json` if it names an active task. Otherwise, look for an unambiguous `In progress` task with a checkpoint and ask if several match.
3. For backlog work, match the selected checkpoint's entry UUID to the active `BACKLOG.md` entry and confirm its scope. If active state points to the checkpoint and includes an entry UUID, confirm it matches. If the task is archived or awaiting review, follow the recovery rules in BACKLOG.md. Approved recovered work starts under a new ID and UUID. Use its old checkpoint as historical evidence and create its own checkpoint when the checkpoint requirements apply. For a legacy checkpoint without a UUID, use the task ID, scope and backlog source to identify a single matching active entry. If the identity is ambiguous, stop and report the gap. For a slug-based task, read its selected checkpoint directly.
4. Validate the working copy against the recorded branch and revision. If the branch differs, stop and ask. With a saved revision, inspect commits using `git log --oneline <revision>..HEAD`. For a pre-commit checkpoint, inspect any commits now on that branch without a revision range. In either case, inspect `git status --short --untracked-files=all`, relevant unstaged changes with `git diff`, staged changes with `git diff --cached`, and task-related untracked files directly.
5. Reconcile each recorded change against the current source and diffs. Keep work that is already present. Preserve any changes of uncertain ownership, including changes inside a file listed in the checkpoint, and ask before editing the affected work. Reconstruct missing task work only after confirming it is still needed and authorized.
6. Load the skill applicable to the next action. Use the recorded stage, action and skill as context. Older checkpoints may record a `Domain / stage` instead. Check the choice against the current source, scope and remaining work.
7. Confirm the next step is within the recorded authorization. For a matched legacy active entry, assign an entry UUID if needed under the intake rules in BACKLOG_INTAKE.md section 2. Before continuing, write the selected checkpoint and update `state/active-task.json` with its current task ID, UUID and checkpoint path if the entry was renumbered, uses a legacy checkpoint, or differs from the active pointer. Keep previous checkpoints as evidence. Continue and update the checkpoint at the next trigger.

## Record rules

- Summaries only: no secrets, credentials, tokens, environment values, personal data or conversation transcripts.
- Quote authorizations exactly, with date, and only to the scope they named.
- Use EVIDENCE_AND_REPORTING.md section 4 evidence labels.
- Repository-relative paths; reference symbols and line ranges instead of pasting code.
- Records never trigger commits, pushes, deployments, tests or builds.
