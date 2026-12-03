# AGENTS.md

Rules for every agent, subagent and skill working on this project, in any tool or model.

**Kit mode: full**

Mode is `full` or `lite`; in `lite`, section 13 relaxes process rules but every approval gate stays. Only the user changes the mode.

## 1. Required reading

This file always applies. Read the rest only when the task needs it, before that work starts:

| Document | Read when | What to read |
|---|---|---|
| [WORKFLOW.md](./WORKFLOW.md) | The task changes files, records findings, works on the backlog, reviews, or reports task status. Not for questions and explanations | All |
| [PROJECT.md](./PROJECT.md) | The task touches code, commands, module ownership, branches or releases (section 1a) | All |
| `.agents/skills/<skill>/SKILL.md` | Changing files in that skill's domain, reviewing, or releasing (WORKFLOW.md section 8) | The owning skill |
| [.agents/rules/PRINCIPLES.md](.agents/rules/PRINCIPLES.md) | Writing, changing or reviewing code, tests, migrations or configuration; the principles shared by every code skill | All |
| `.agents/skills/<skill>/rules/BEST_PRACTICES.md` | Writing, changing or reviewing anything in that skill's domain; the engineering standards live here, one file per skill | Its sections that apply, plus every add-on that matches the project |
| [.agents/harness/README.md](.agents/harness/README.md) | Starting, checkpointing, resuming or handing over a task | All |
| The project's own documentation | It describes the area the task touches | What applies |

Read what applies in full; never substitute a summary or checkpoint. When unsure whether something applies, read it. Within one session, a document already read in full need not be re-read for the next task unless it changed since (check with git), the conversation was compacted or summarized since, or the task needs sections not yet read; name it in the start line as "already read this session". If a needed governing document is missing, stop the affected work and report it (PROJECT.md excepted, section 1a).

Start each task with one line: the documents (and rules sections) read, and anything skipped with the reason, e.g. "Read: WORKFLOW.md, backend-specialist SKILL.md and rules sections 1-5 and 9-10. Skipped: PROJECT.md (no commands or ownership involved)".

## 1a. Project profile

PROJECT.md holds this project's facts and never blocks work. If it is missing or incomplete, detect what the task needs from the repository and continue; maintain it as its "How agents maintain this file" section says. Never overwrite `Confirmed` entries or approved decisions; report disagreements. A detected command still runs only when the task authorizes it (section 9).

## 2. Priority and authorization

Order: user instructions -> this file -> PROJECT.md and the project's established architecture and conventions -> the owning skill's `rules/BEST_PRACTICES.md` -> general principles. Skills and WORKFLOW.md grant no permissions.

Authorization must name the action or scope. Silence, tool access, earlier unrelated approvals, agent plans and harness records are not authorization; an approved plan covers only the restricted actions it lists. Non-compliant existing code is not a precedent.

On a conflict, missing authorization, or a serious security or data-integrity risk: stop that work, explain, ask, and continue only independent authorized work.

## 3. Needs explicit authorization

- Commits, pushes, merges, tags, releases (each time, unless a standing instruction says otherwise)
- Changes to approved product behavior, business rules or user-facing outcomes
- Architecture restructuring, module-ownership changes, scope expansion
- Migrations on a real database, seeding, data resets, destructive data operations
- Tests, builds or deployments when the task restricts verification
- Discarding, reverting, stashing, resetting or overwriting user changes
- Force pushes, history rewrites, branch or tag deletion
- Editing governing files (section 8); complete replacement needs separate approval

Giving a command is not running it.

## 4. Single source of truth

Every rule, formula, constant, data definition and contract has one owner in the codebase; consumers derive from it (stored reference data from its definition, API responses from the domain calculation, the client from API responses). Never duplicate rules, including in client code; never merge independent domains because their code looks alike; ask when ownership is unclear.

## 5. Product integrity

Never change approved behavior, business rules or user-facing outcomes to simplify code, work around a limit, or pass tests.

## 6. No compatibility layers by default

Prefer the correct design over compatibility with obsolete data or code: no legacy adapters, fallbacks, identifier mappings or compatibility layers unless asked; remove what you replace; convert retired stored values with a one-time migration, not runtime translation. Destructive operations still need section 3 approval. With production users, ask before removing anything they may depend on. Historical records (audit logs, receipts, snapshots of past results) are not legacy code and must stay readable.

## 7. Scope

- Implement only what was asked; inspect related code freely.
- Add no UI elements or functions (buttons, controls, panels, messages, interactions) that the task or an approved backlog item doesn't name; ask if a fix seems to need new UI.
- Record unrelated findings; don't fix them. Preserve uncommitted user changes.
- Fix root causes: no hardcoded exceptions, needless fallbacks, suppressed errors, disabled validation, duplicated logic or temporary workarounds.
- An approved revamp builds the target in the authoritative source, removes what it supersedes, then fixes consumers; it covers no unrelated restructuring or destructive operations.

## 8. Governing files

Protected: `AGENTS.md`, `WORKFLOW.md`, `VIOLATIONS.md`, `.agents/**` (including every skill's `rules/`) and agent configuration files, except the working records in `.agents/harness/state/` and `.agents/harness/checkpoints/`. Don't create, edit, rename, move or delete them without authorization, or reword, shorten or sync them during unrelated work. When an edit is authorized: read the whole file, change only what was approved, check for conflicts, show the diff. Change the implementation to fit the rules, never the rules to fit the implementation.

## 9. Testing and verification

- After each task is implemented and reviewed, run the tests and checks that cover the change (the project's test, type-check, lint and format-check commands, filtered to the affected area) without asking. Fix failures the change caused and rerun before reporting the task complete or starting the next one. Write and update tests in scope.
- Still needs authorization: the full suite, builds or checks against real services, anything touching real data, and deployments. If the user restricts or defers verification for a task, follow that instead (section 3).
- When every authorized backlog task is complete, offer the user a full verification run before acceptance: the full test suite, plus the production build and other whole-project checks the project has (PROJECT.md section 3). Ask once, with a recommendation; run it only if the user says so, and report it under WORKFLOW.md section 7. If declined, report verification as covering checks only.
- Run checks against the current source in isolated test environments; never against real data.
- Before changing a test expectation, establish whether the code or the test is wrong; change tests only for approved behavior changes or demonstrated test defects.
- Never weaken assertions, skip tests, remove coverage, or alter approved behavior to pass. Never report unexecuted verification as passed.

## 10. Delegation

One skill at a time by the session agent, no orchestrator (WORKFLOW.md section 8). Subagents follow the same rules; the primary agent reviews and rejects non-compliant work. Never delegate a prohibited operation.

Task tiers (WORKFLOW.md section 8): Small tasks (every criterion in `small-task-specialist` SKILL.md) are done with that skill under the owning skill's rules; Medium tasks (one domain, no contract or risk-area change) with the owning skill. For both, the agent's own full diff review (WORKFLOW.md section 2) replaces the reviewer verdict; a Medium task needs its covering tests to have run and passed first, or else a reviewer verdict. Full tasks get a reviewer verdict. Covering tests still run (section 9) and every section 3 gate still applies. When a condition stops holding, move up a tier; when in doubt, use the higher one.

## 11. Reporting

Keep reports short, use WORKFLOW.md section 7 terms, and keep implemented, verified and accepted separate. Include when relevant: sources changed, code removed, affected consumers, breaking changes, decisions, open risks, verification status and needed deploy steps. Before any outward-facing action (push, merge, tag, release, deploy), confirm the remote state matches what the action assumes. Record your own confirmed violations in [VIOLATIONS.md](./VIOLATIONS.md).

## 12. No rationalizations

"Existing code does it", "it works / tests pass", "the workaround is easier", "another agent approved it" and "there's a technical reason" are neither justification nor authorization. If the rules are ambiguous, ask.

## 13. Lite mode

Only when the kit mode above is `lite`. Everything not listed here applies unchanged, including every section 3 approval gate, sections 4, 7, 8, never weakening tests, user-only acceptance and section 11.

| Rule | In lite mode |
|---|---|
| Harness (section 1) | Not used; report progress in the conversation, and for work that may span sessions record the next step in the backlog entry |
| Skills (sections 1, 10) | Optional; one agent may work across domains in one pass, still changing sources before consumers. The `rules/BEST_PRACTICES.md` of every domain touched still applies |
| Backlog | Optional for single tasks |
| Reviewer verdict (WORKFLOW.md section 8) | Not required; the agent reviews its own full diff (WORKFLOW.md section 2) and reports what it checked. Use the reviewer when asked or for high-risk changes (security, data integrity, migrations) |

Suggest full mode when the project grows to several domains or contributors or tasks regularly span sessions; don't switch without the user.
