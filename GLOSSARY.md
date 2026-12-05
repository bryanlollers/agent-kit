# Glossary

Terms used in the Agent Kit documents. Part of this repository's documentation only: setup doesn't install it and the npm package doesn't include it. Section references (AGENTS.md section 3, WORKFLOW.md section 3) point to the installed files; in this repository they are under [templates/](templates/).

| Term | Meaning |
|---|---|
| **Approval gate** `◆` | A point where the agent stops that work until you name the action, such as "commit it" (AGENTS.md section 3). For commits, pushes, merges, tags and releases the agent never asks; it acts only when you say so. Silence or a general "go ahead" isn't approval |
| **Real database, disposable database** | A real database holds data someone may need: production, staging, shared and hosted databases such as a linked Supabase project, and local databases with data the project didn't generate. Migrations, seeding, resets and destructive operations on it need your approval. A disposable database runs locally or in CI, holds only generated data, and has its connection confirmed; the agent may reset it without asking (AGENTS.md section 3). |
| **Decision point** `◇` | A point where the agent needs your judgment, such as conflicting rules or a Critical risk. The agent continues independent authorized work. |
| **Governing files** | `AGENTS.md`, `.agents/**` and agent configuration. Setup replaces kit-managed governing templates with packaged copies. Agent edits require explicit approval, except for harness working records in `.agents/harness/state/` and `.agents/harness/checkpoints/`. |
| **Project records** | `BACKLOG.md`, `VIOLATIONS.md` and `PROJECT.md`. Setup creates missing records and keeps local edits on update. It archives an unversioned backlog as `BACKLOG.OLD.md`. |
| **Project profile** | `PROJECT.md` records the project's stack, commands, ownership, conventions and decisions. Entries are `Detected` with a source, `Confirmed` by the user, or `Unknown`. |
| **Skill** | Instructions for one kind of work, in `.agents/skills/<name>/SKILL.md`, with its engineering standards in `rules/BEST_PRACTICES.md` |
| **Selective reading** | Read the sections relevant to the task in full, including prerequisites and exceptions. Reuse unchanged sections still available in the session and widen the read when scope, risk, ownership or verification changes. |
| **Best Practices navigation** | The `Read when` table at the top of each rules file links to applicable sections and add-ons. |
| **When to Use** | The section of a skill that states its scope. Skills whose scope conflicts with another skill add a **When NOT to use** subsection. |
| **Load Conditions** | The lifecycle stages a skill can load in, and what it does in each. |
| **Applicable skill** | The instructions the agent uses for the current task action, such as reviewing a diff, updating an API or reconciling the backlog. |
| **Dependency order** | Satisfy recorded prerequisites before dependent work. Use the skills the plan names for each step and keep the evidence needed to resume. |
| **Skill change** | Use the applicable skill for the next task or process step. Keep any needed evidence, prerequisites and return point in the existing task record. |
| **Task tier** | Small, Medium or Full. The tier sets review depth, task checks, checkpoints and report detail. State the tier and its reason when the task starts (WORKFLOW.md section 3). Building a new application, or the first code in an empty repository, is at least Medium. |
| **Task Lifecycle** | The stages a task as a whole passes through: DEFINE, PLAN, BUILD, VERIFY and REVIEW (WORKFLOW.md section 1). The tier and task type determine how the stages apply. |
| **Incremental Implementation** | The skill for implementing, verifying and accepting one slice at a time under an existing task ID. |
| **Implementation slice** | A planned part of an existing task, tracked under the same backlog ID. Each slice has its own acceptance criteria, tests and covering checks. |
| **Review verdict** | The read-only conclusion from Code Review and Quality. Required for Full tasks and for Medium tasks whose task tests could not run. A verdict does not grant approval or establish functional verification. |
| **Own diff review** | The agent reads its full diff against the task and applicable rules. Used for Small tasks and Medium tasks whose task tests passed. |
| **Covering tests** | Existing tests that exercise the changed area and affected consumers. Run them with any task-specific tests and applicable type, lint or format checks. |
| **Task tests** | Tests selected for the task and its tier. They cover affected behavior and may include new or updated tests that prove the acceptance criteria. |
| **Test Driven** | The skill for work where the test itself is the deliverable: coverage for working behavior, regression tests ahead of a fix, and fixes to local tests and fixtures. |
| **Full-suite run** | The full test suite, production build and other whole-project checks. A run can cover several ready entries whose changes and prerequisites are in the tested source (AGENTS.md section 5). |
| **Full-suite decision** | An entry's verification requirement, recorded with a reason and finalized during REVIEW. Check results are recorded separately. |
| **Task class** | The kind of work recorded on a backlog entry, such as `DOCS` or `CHANGE`. Task tier sets review depth. |
| **Backlog, finding** | `BACKLOG.md` tracks outstanding work. User tasks use `TASK-NNN`. Review findings use `REVIEW-NNN`. A finding starts as `Pending` and requires authorization to fix. Backlog metadata records the schema version and the kit package version that supplied the template. |
| **Entry UUID** | The durable identity of a backlog entry across renumbering. Checkpoints use the UUID as the filename key. Recovered work gets a new UUID when registered. |
| **Backlog Management** | The skill for the intake and closure of every task, and for triage, readiness, prioritization, splits, dependencies and archive recovery. |
| **Recovered backlog entries** | Outstanding work from an archived backlog or an older schema, recorded for user review. Approved work is registered under a new ID and UUID with a link to its source. |
| **Evidence label, severity** | Fixed scales for findings: Confirmed, Observed, Inferred, Potential risk, Unverified; and Critical, High, Medium, Low, Observation (WORKFLOW.md section 4) |
| **Implemented, verified, complete** | Implemented means the scoped change is in place. `Test-verified` means task tests and covering checks passed. Completion requires sufficient review, satisfied dependencies and any required full-suite results before removing the entry. |
| **Violation** | The agent's own confirmed breach of the rules, appended to `VIOLATIONS.md` without approval. Changing or removing an existing record requires an explicit user request. |
| **Harness, checkpoint** | Session records in `.agents/harness/`. The active-task record points to the task and next step. A checkpoint preserves evidence, verification status and the return point for resuming work. |
| **Kit manifest** | `.agents/kit-manifest`: the installed kit version, tools and a hash of each installed file. `--update` and `--check` rely on it |
| **`.kit.md` file** | A merge copy left by an earlier kit installer, such as `AGENTS.kit.md`. |
| **Skill copies** | Copies of `.agents/skills/` in tool folders such as `.claude/skills/`, for tools that look there. Setup refreshes them; edit only `.agents/skills/` |
| **Add-on** | Extra rules for matching project types. A1 covers libraries and SDKs, A2 command-line tools, A3 data pipelines, and A4 mobile apps and their backends. Each matching add-on applies alongside the numbered rules. |
