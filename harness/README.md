# Agent Execution Harness

Helps an agent resume an active task after a session ends or changes hands. The installer supplies the instructions and checkpoint template. The agent writes the working records and checks them against Git during recovery.

The harness records execution state. [AGENTS.md](../../AGENTS.md) governs authorization, [WORKFLOW.md](../rules/WORKFLOW.md) defines the lifecycle, and [BACKLOG.md](../../BACKLOG.md) tracks tasks. Skills in `.agents/skills/` guide the work. Status terms come from reviewer rules sections 9-10.

In lite mode the harness is not used.

Records are evidence, not current truth, and **never grant authorization**. If a record and the repository disagree, the repository wins.

## Files

- `README.md`, `templates/checkpoint.md`: governing.
- `state/active-task.json` and `checkpoints/<task_id>.md` (one per task, updated in place): working records. Git-ignored and local to this working copy; agents create and update them without separate authorization. Create the folders if missing. Write the checkpoint from the template first, then update the active-task record to point to it.

## Active-task state

`state/active-task.json` points at the one active task and never copies backlog fields (status, owner, dependencies, scope):

- `schema`: `1`
- `task_id`: backlog ID, or a short slug for a task outside the backlog; `null` when no task is active
- `branch`, `revision`: `git branch --show-current` and `git rev-parse --short HEAD` when written
- `domain`: `domain-rules`, `backend`, `frontend`, `devops`, `docs`, `small-task`, `reviewer` or `release`
- `stage`: WORKFLOW.md section 1 stage; `verification`: reviewer rules section 10 term
- `checkpoint`: path; `next_step`: one concrete action; `updated_at`: ISO-8601 UTC

When a task finishes, set `task_id` to `null`. Keep its checkpoint while its backlog entry remains, if it has one.

## Context loading

Load in order, stopping once the next step is covered:

1. The governing documents (and sections) read for this task; never substitute a summary or checkpoint.
2. The task's BACKLOG.md entry, if the task uses a backlog ID.
3. Its checkpoint. For a slug-based task outside the backlog, use the objective and approved scope recorded there.
4. The skill named in the state or checkpoint.
5. Only the files the next step needs, starting with those the checkpoint lists.

Don't reload recorded investigations, unrelated files, inactive skills or past conversation. Re-read a recorded file only if it changed since the checkpoint's revision or the next step needs its exact contents.

## When to checkpoint

For tasks whose tier uses the harness, update the checkpoint and state at these points:

- when the task starts;
- before switching domains (with the handoff section);
- before stopping at an authorization boundary;
- before ending or handing over a session, and when the tool shows context running low;
- when the task completes.

For long work in one domain, also checkpoint when the next step changes substantially. Replace stale details as work progresses. A checkpoint records progress and evidence. If uncommitted edits are lost, use it to identify what must be reconstructed from source.

Whether a task uses the harness depends on its tier (WORKFLOW.md section 3): a Small task only if the session ends mid-task, a Medium task only if it spans sessions, a Full task always. If that changes during the work (the session may end, or the task moves up a tier), create the checkpoint and active-task record before continuing.

## Recovery

1. Read the governing documents the task needs.
2. Read `state/active-task.json`. If it names a task, use its checkpoint path. If no task is active, use a task the user names, or look for an unambiguous `In progress` backlog task with a checkpoint. If several tasks match, ask which to resume.
3. For a backlog ID, read its BACKLOG.md entry and checkpoint. For a slug-based task, read its checkpoint directly. If a required record is missing, report the gap and re-establish scope and progress from the available evidence before proceeding.
4. Validate the working copy against the recorded branch and revision. If the branch differs, stop and ask. Inspect commits with `git log --oneline <revision>..HEAD` and the working tree with `git status --short --untracked-files=all`. Read relevant unstaged changes with `git diff`, staged changes with `git diff --cached`, and task-related untracked files directly.
5. Reconcile each recorded change against the current source and diffs. Keep work that is already present. Preserve any changes of uncertain ownership, including changes inside a file listed in the checkpoint, and ask before editing the affected work. Reconstruct missing task work only after confirming it is still needed and authorized.
6. Load the skill named in the state or checkpoint.
7. Confirm the next step is within the recorded authorization, then continue. Update the checkpoint at the next trigger.

## Record rules

- Summaries only: no secrets, credentials, tokens, environment values, personal data or conversation transcripts.
- Quote authorizations exactly, with date, and only to the scope they named.
- Use reviewer rules section 6 evidence labels.
- Repository-relative paths; reference symbols and line ranges instead of pasting code.
- Records never trigger commits, pushes, deployments, tests or builds.
