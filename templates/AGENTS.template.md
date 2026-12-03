# AGENTS.md

Rules for every agent, subagent and skill working on this project, in any tool or model.

**Kit mode: full**

Mode is `full` or `lite`; `lite` relaxes process rules (section 7) but keeps every approval gate. Only the user changes the mode.

## 1. Required reading

This file always applies. Before work, select the sections the task needs.

| Document | Read when | What to read |
|---|---|---|
| [.agents/rules/WORKFLOW.md](.agents/rules/WORKFLOW.md) | The task changes files, records findings, works on the backlog, reviews or reports. Not for questions and explanations | Lifecycle and tiers for task work. Backlog intake when adding, splitting or updating entries. |
| [PROJECT.md](./PROJECT.md) | The task touches code, commands, module ownership, branches or releases | Relevant facts, commands, ownership, conventions, approved decisions and constraints. Follow its maintenance instructions for initial profiling and refreshes. The profile never blocks work. |
| [.agents/rules/PRINCIPLES.md](.agents/rules/PRINCIPLES.md) | Writing, changing or reviewing code, tests, migrations or configuration | Shared principles and the sections for the work, such as testing for changed behavior or refactoring for a structural change. |
| [.agents/harness/README.md](.agents/harness/README.md) | Starting, checkpointing, resuming or handing over a full-mode task | Files and state needed for the current operation. Read the checkpoint or recovery instructions when performing that operation. |
| Reviewer rules | Applying a severity or evidence label, writing a finding, updating task status or reporting checks | Use sections 6-10 for the terms or format needed. |
| The project's own documentation | It describes the area the task touches | What applies |

Use headings to find applicable sections, then read each in full with its prerequisites and exceptions. Follow the active skill's reading list. Widen the read if scope, risk, ownership or verification changes, or applicability is uncertain. Reuse unchanged sections still available in this session. A summary or checkpoint cannot replace a rule. If a required governing file is missing, stop affected work and report it. PROJECT.md is the exception. Start each task with one line naming the skill and what was read, reused or skipped, with reasons for skips.

## 2. Priority and authorization

Order: user instructions -> this file -> PROJECT.md and the project's established architecture and conventions -> the owning skill's `rules/BEST_PRACTICES.md` -> general principles. Skills and WORKFLOW.md grant no permissions.

Authorization must name the action or scope. Silence, tool access, passing checks, unrelated approvals, agent plans and harness records grant no permission. An approved plan covers only the restricted actions it names. Existing code sets no precedent for breaking rules.

Continue authorized work without waiting. In these cases, stop the affected work, explain why, and continue independent authorized work:

- an action in section 3 needs authorization;
- a failure is Critical (reviewer rules section 7), or can be fixed only by changing approved behavior or weakening a test;
- you find a Critical security or data-integrity risk;
- the rules conflict, or the working tree holds changes that may be the user's.

Resolve other decisions conservatively, preserving approved behavior. Record the decision and its evidence label (reviewer rules section 6), then continue.

## 3. Needs explicit authorization

- Commits, pushes, merges, tags and releases, each time unless a standing instruction says otherwise. Wait for the user to name these actions. Do not request, offer or suggest them as routine task steps. An explicitly requested release follows its approval-gated procedure.
- Changes to approved product behavior, business rules or end-user outcomes
- Architecture restructuring, module-ownership changes, scope expansion
- Migrations on a real database, seeding, data resets, destructive data operations; builds or checks against real services; deployments
- Discarding, reverting, stashing, resetting or overwriting user changes
- Force pushes, history rewrites, branch or tag deletion
- Creating, editing, renaming, moving or deleting governing files or agent configuration. This includes `AGENTS.md`, `VIOLATIONS.md` and `.agents/**`, except working records in `.agents/harness/state/` and `.agents/harness/checkpoints/`. Complete replacement needs separate approval.

**Authorized governing-file edits.** Read the whole file, edit only the approved scope, check for conflicts and show the diff. Leave governing files alone during unrelated work and bring implementation into compliance with the rules.

Before an authorized push, merge, tag, release or deployment, confirm the remote state matches the action. Permission to show a command does not authorize running it.

## 4. Scope and integrity

- Record project tasks and findings using WORKFLOW.md section 2. The request authorizes the user's task. Fixing a recorded finding requires authorization.
- Implement only the requested or approved scope. Inspect related code, record unrelated findings and preserve uncommitted user changes.
- Preserve approved behavior and fix root causes (PRINCIPLES.md section 1).
- Use one authoritative source for each rule and contract (PRINCIPLES.md section 1).
- Follow the replacement rules in PRINCIPLES.md section 3. With production users, ask before removing anything they may depend on.

## 5. Testing and verification

- **Per task:** after BUILD, run its task tests and the checks covering the change (type-check, lint and format-check, filtered to the affected area) without asking; fix failures the change caused and rerun. Passing makes it `Test-verified`.
- **Full suite:** when every authorized task is `Test-verified` and at least one is Medium or Full tier, run the full test suite, production build and other whole-project checks (PROJECT.md section 3) without asking. On a failure, return the causing task to `In progress`, fix it, rerun its task tests, then the full suite.
- **Complete:** when the full suite passes, or when the authorized tasks are all Small and `Test-verified`, the tasks are complete: remove their entries from BACKLOG.md.
- Honor any verification limits or deferrals the user sets. Run checks against the current source in isolated test environments, never real data. Change a test expectation only for an approved behavior change or a demonstrated test defect. Never weaken assertions, skip tests, remove coverage or alter approved behavior to pass, and never report unexecuted verification as passed.

## 6. Delegation and reporting

- Work through the owning skill, one at a time, without an orchestrator. Follow the tier's ownership and review rules (WORKFLOW.md section 3). Subagents follow the same rules. The primary agent reviews their work, rejects non-compliant results and delegates only authorized actions.
- The last skill on the work writes the report: `reviewer` when it gives a verdict or runs the full suite, otherwise `small-task-specialist`.
- Record your own confirmed violations in [VIOLATIONS.md](./VIOLATIONS.md).

## 7. Lite mode

In `lite` mode, only the changes below apply. All other rules still apply.

| Rule | In lite mode |
|---|---|
| Harness | Not used; report progress in the conversation, and for work that may span sessions record the next step in the backlog entry |
| Skills | Optional; one agent may work across domains in one pass, still changing sources before consumers, under the rules of every domain touched |
| Reviewer verdict | Not required; the agent reviews its own full diff and writes the report. Use the reviewer when asked or for high-risk changes (security, data integrity, migrations) |
