# Agent Execution Harness

Keeps the active task recoverable when a session ends, runs out of context, hits a usage limit, or moves to another coding agent. It is file-based and tool-independent: any agent that reads `AGENTS.md` can use it.

It owns **execution state and session continuity only**: rules are in [AGENTS.md](../../AGENTS.md), lifecycle and status terms in [WORKFLOW.md](../../WORKFLOW.md), tasks in [BACKLOG.md](../../BACKLOG.md), domain work in `.agents/skills/*`.

In lite mode (AGENTS.md section 13) the harness is not used.

Records are evidence, not current truth, and **never grant authorization** (AGENTS.md section 2). If a record and the repository disagree, the repository wins.

## Files

- `README.md`, `templates/checkpoint.md`, `scripts/harness.ps1`: governing.
- `state/active-task.json` and `checkpoints/<TASK-ID>.md` (one per task, updated in place): working records (AGENTS.md section 8). Git-ignored and local to this working copy; agents create and update them without separate authorization. Create the folders if missing.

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

- when the task starts (`init`);
- before switching domains (with the handoff section);
- before stopping at an authorization boundary;
- before ending or handing over a session, and when the tool shows context running low;
- when the task completes (`close`).

Context exhaustion can't be relied on, so the other points are mandatory. Between them, an interruption loses at most the work since the last point; recovery re-establishes it from git (Recovery, step 5). For a long task in one domain, also checkpoint when the next step changes substantially, so a resume doesn't start from a stale step. Keep updates short: replace stale content instead of appending.

A task may skip the harness when all of these hold: it fits in one session, stays in one domain, needs no authorization stop partway through, and changes only a few files. If any of these stops being true (the session may end, the task widens, or it reaches an authorization boundary), start the harness with `init` and write a checkpoint before continuing.

## Recovery

1. Read the governing documents AGENTS.md section 1 requires for this task.
2. Read `state/active-task.json`. If missing or `task_id` is `null`, look for an `In progress` backlog task and its checkpoint; otherwise there is nothing to resume.
3. Read the task's BACKLOG.md entry, then its checkpoint.
4. Validate the working copy: the branch matches `branch` (if not, stop and ask); `git log --oneline <revision>..HEAD`; `git status --short`; `git diff --stat`.
5. Reconcile: work present in git is done; don't repeat it. Changes git shows that the checkpoint doesn't list may be the user's: preserve them and ask. Recorded work git doesn't show was lost or reverted: re-establish it from source before acting.
6. Load the domain skill named in the state.
7. Confirm the next step is within the recorded authorization, then continue. Update the checkpoint at the next trigger.

## Scripts

The scripts are optional; every step can be done by hand. Two equivalent versions read and write the same files, so either can be used on any task:

| Script | Runs on | Run from the repository root |
|---|---|---|
| `scripts/harness.sh` | Linux, macOS, and Windows via Git Bash (POSIX shell, no other dependencies) | `sh .agents/harness/scripts/harness.sh recover` |
| `scripts/harness.ps1` | Windows PowerShell 5.1+, PowerShell 7 (`pwsh`) | `powershell -NoProfile -File .agents/harness/scripts/harness.ps1 recover` |

They write only `state/` and `checkpoints/`, and never commit, push, deploy, or run tests or builds.

| Command | Shell options | PowerShell options | Does |
|---|---|---|---|
| `init` | `--task-id --domain --stage --next-step [--title] [--verification] [--replace]` | `-TaskId -Domain -Stage -NextStep [-Title] [-Verification] [-Replace]` | Writes the state; creates the checkpoint from the template if missing; refuses while another task is active unless replace is given |
| `update` | `[--domain] [--stage] [--verification] [--next-step]` | `[-Domain] [-Stage] [-Verification] [-NextStep]` | Updates the state and checkpoint header with the current revision; the checkpoint body is edited by hand |
| `close` | | | Clears the active task; keeps its checkpoint |
| `recover` | | | Read-only; prints Recovery steps 2-5 |
| `validate` | | | Read-only; checks the state, checkpoint, backlog entry, branch and revision; exits 1 on problems |

The scripts report; reconciliation (step 5) and authorization (step 7) stay with the agent.

## Record rules

- Summaries only: no secrets, credentials, tokens, environment values, personal data or conversation transcripts.
- Quote authorizations exactly, with date, and only to the scope they named.
- Use WORKFLOW.md section 3 evidence labels.
- Repository-relative paths; reference symbols and line ranges instead of pasting code.
- Records never trigger commits, pushes, deployments, tests or builds.
