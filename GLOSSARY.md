# Glossary

Terms used in the Agent Kit documents. Part of this repository's documentation only: setup doesn't install it and the npm package doesn't include it. Section references (AGENTS.md section 3, WORKFLOW.md section 3) point to the installed files; in this repository they are under [templates/](templates/).

| Term | Meaning |
|---|---|
| **Approval gate** `◆` | A point where the agent stops that work until you name the action, such as "commit it" (AGENTS.md section 3). For commits, pushes, merges, tags and releases the agent never asks; it acts only when you say so. Silence or a general "go ahead" isn't approval |
| **Decision point** `◇` | A point where the agent needs your judgment, such as conflicting rules or a Critical risk. The agent continues independent authorized work. |
| **Governing files** | `AGENTS.md`, `VIOLATIONS.md`, `.agents/**` and agent configuration. Edits require explicit approval, except for the harness working records in `.agents/harness/state/` and `.agents/harness/checkpoints/`. |
| **Project records** | `BACKLOG.md`, `VIOLATIONS.md` and `PROJECT.md`. Setup creates missing records and preserves existing ones on update. |
| **Project profile** | `PROJECT.md` records the project's stack, commands, ownership, conventions and decisions. Entries are `Detected` with a source, `Confirmed` by the user, or `Unknown`. |
| **Skill** | Instructions for one kind of work, in `.agents/skills/<name>/SKILL.md`, with its engineering standards in `rules/BEST_PRACTICES.md` |
| **Selective reading** | Read the sections relevant to the task in full, including prerequisites and exceptions. Reuse unchanged sections still available in the session and widen the read when scope, risk, ownership or verification changes. |
| **Best Practices navigation** | The `Read when` table at the top of each rules file links to applicable sections and add-ons. |
| **Work Procedure** | The flat, numbered sequence in a skill for carrying out its assigned work. |
| **Specialist, owning skill** | The skill responsible for the affected domain: domain rules, backend, frontend, DevOps or documentation. |
| **Dependency order** | Complete prerequisites before dependent work. A specialist can hand off work and resume when the result is ready for verification. |
| **Handoff note** | What the receiving specialist needs, such as a verified rule change, API contract, schema change or infrastructure follow-up. Record the dependency and return point in the backlog. Record the handoff in the checkpoint when the harness applies. |
| **Handoff point** | A Work Procedure action marked `[Handoff: ...]` that identifies what passes to another specialist and who receives it. |
| **Task tier** | Small, Medium or Full. The tier sets the required roles, review, tests, checkpoint and report. State the tier and its reason when the task starts (WORKFLOW.md section 3). |
| **Task Lifecycle** | The stages a task as a whole passes through: DEFINE, PLAN, BUILD, VERIFY and REVIEW (WORKFLOW.md section 1). The tier and task type determine how the stages apply. |
| **Reviewer verdict** | The reviewer's read-only judgment. In Full mode, required for Full tasks and for Medium tasks whose task tests could not run. A verdict does not grant approval or establish functional verification. |
| **Own diff review** | The agent reads its full diff against the task and applicable rules. Used for Small tasks, Medium tasks whose task tests passed, and by default in Lite mode. |
| **Covering tests** | Existing tests that exercise the changed area and affected consumers. Run them with any task-specific tests and applicable type, lint or format checks. |
| **Task tests** | Tests selected for the task and its tier. They cover affected behavior and may include new or updated tests that prove the acceptance criteria. |
| **Full-suite run** | The full test suite, production build and other whole-project checks. Run once every authorized task is `Test-verified` and at least one is Medium or Full (AGENTS.md section 5). |
| **Backlog, finding** | `BACKLOG.md` tracks outstanding work. User tasks use `TASK-NNN`. Review findings use `REVIEW-NNN`. A finding starts as `Pending` and requires authorization to fix. |
| **Evidence label, severity** | Fixed scales for findings: Confirmed, Observed, Inferred, Potential risk, Unverified; and Critical, High, Medium, Low, Observation (reviewer rules sections 6-7) |
| **Implemented, verified, complete** | Implemented means written and reviewed. `Test-verified` means the task tests and covering checks passed. Completion is recorded by removing the backlog entry after the required checks pass. For an all-Small batch, per-task verification is sufficient. |
| **Violation** | The agent's own confirmed breach of the rules, recorded in `VIOLATIONS.md`. Code defects are backlog findings instead |
| **Harness, checkpoint** | Full-mode session records in `.agents/harness/`. The active-task record points to the task and next step. A checkpoint preserves evidence, verification and handoff details for resuming work. |
| **Kit mode** | `full` (default) or `lite`, set in `AGENTS.md`. Lite skips the harness, makes skills optional and uses the agent's own diff review by default. Approval gates still apply. |
| **Kit manifest** | `.agents/kit-manifest`: the installed kit version, tools and a hash of each installed file. `--update` and `--check` rely on it |
| **`.kit.md` file** | The kit's version of a file you already have, written next to it (for example `AGENTS.kit.md`) for you to merge, then delete |
| **Skill copies** | Copies of `.agents/skills/` in tool folders such as `.claude/skills/`, for tools that look there. Setup refreshes them; edit only `.agents/skills/` |
| **Add-on** | Extra rules for matching project types. A1 covers libraries and SDKs, A2 command-line tools, A3 data pipelines, and A4 mobile apps and their backends. Each matching add-on applies alongside the numbered rules. |
