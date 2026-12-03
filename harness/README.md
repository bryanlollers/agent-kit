# Agent Execution Harness

Keeps the active task recoverable when a session ends, runs out of context, hits a usage limit, or moves to another coding agent. It is file-based and tool-independent: any agent that reads `AGENTS.md` can use it.

It owns **execution state and session continuity only**: rules are in [AGENTS.md](../../AGENTS.md), lifecycle and status terms in [WORKFLOW.md](../../WORKFLOW.md), tasks in [BACKLOG.md](../../BACKLOG.md), domain work in `.agents/skills/*`.

In lite mode (AGENTS.md section 13) the harness is not used.

Records are evidence, not current truth, and **never grant authorization** (AGENTS.md section 2). If a record and the repository disagree, the repository wins.

## Files

- `README.md`, `templates/checkpoint.md`: governing.
- `state/active-task.json` and `checkpoints/<TASK-ID>.md` (one per task, updated in place): working records (AGENTS.md section 8). Git-ignored and local to this working copy; agents create and update them without separate authorization. Create the folders if missing. Write the checkpoint from the template first, then update the active-task record to point to it.

## Active-task state

`state/active-task.json` points at the one active task and never copies backlog fields (status, owner, dependencies, scope):

- `schema`: `1`
- `task_id`: backlog ID, or a short slug for a task outside the backlog; `null` when no task is active
- `branch`, `revision`: `git branch --show-current` and `git rev-parse --short HEAD` when written
- `domain`: `domain-rules`, `backend`, `frontend`, `docs`, `reviewer` or `release` (WORKFLOW.md section 8)
- `stage`: WORKFLOW.md section 2 stage; `verification`: WORKFLOW.md section 7 term
- `checkpoint`: path; `next_step`: one concrete action; `updated_at`: ISO-8601 UTC

When a task finishes, set `task_id` to `null` and keep its checkpoint until the backlog entry is removed.

## Context loading

Load in order, stopping once the next step is covered:

1. The governing documents (and sections) AGENTS.md section 1 requires for this task; never substitute a summary or checkpoint.
2. The task's BACKLOG.md entry.
3. Its checkpoint.
4. The domain skill named in the state.
5. Only the files the next step needs, starting with those the checkpoint lists.

Don't reload recorded investigations, unrelated files, inactive skills or past conversation. Re-read a recorded file only if it changed since the checkpoint's revision or the next step needs its exact contents.

## When to checkpoint

Update the checkpoint and state at these points only:

- when the task starts;
- before switching domains (with the handoff section);
- before stopping at an authorization boundary;
- before ending or handing over a session, and when the tool shows context running low;
- when the task completes.

Context exhaustion can't be relied on, so the other points are mandatory. Between them, an interruption loses at most the work since the last point; recovery re-establishes it from git (Recovery, step 5). For a long task in one domain, also checkpoint when the next step changes substantially, so a resume doesn't start from a stale step. Keep updates short: replace stale content instead of appending.

A task may skip the harness when all of these hold: it fits in one session, stays in one domain, needs no authorization stop partway through, and changes only a few files. If any of these stops being true (the session may end, the task widens, or it reaches an authorization boundary), create the checkpoint and active-task record before continuing.

## Recovery

1. Read the governing documents AGENTS.md section 1 requires for this task.
2. Read `state/active-task.json`. If missing or `task_id` is `null`, look for an `In progress` backlog task and its checkpoint; otherwise there is nothing to resume.
3. Read the task's BACKLOG.md entry, then its checkpoint.
4. Validate the working copy: the branch matches `branch` (if not, stop and ask); `git log --oneline <revision>..HEAD`; `git status --short`; `git diff --stat`.
5. Reconcile: work present in git is done; don't repeat it. Changes git shows that the checkpoint doesn't list may be the user's: preserve them and ask. Recorded work git doesn't show was lost or reverted: re-establish it from source before acting.
6. Load the domain skill named in the state.
7. Confirm the next step is within the recorded authorization, then continue. Update the checkpoint at the next trigger.

## Record rules

- Summaries only: no secrets, credentials, tokens, environment values, personal data or conversation transcripts.
- Quote authorizations exactly, with date, and only to the scope they named.
- Use WORKFLOW.md section 3 evidence labels.
- Repository-relative paths; reference symbols and line ranges instead of pasting code.
- Records never trigger commits, pushes, deployments, tests or builds.
