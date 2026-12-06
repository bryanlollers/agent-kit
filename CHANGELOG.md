# Changelog

What changed in each kit version, so an installed project knows what `agent-kit --update` brings. The installed version is in the project's `.agents/kit-manifest`.

## 1.5.0

- Added **Skill Master**, which loads at the start of every request, routes it to the skills that do the work and records each handover between them. Its skill map matches each situation to a starting skill, and its common sequences cover new applications, features, small changes, bugs, security and performance concerns, reviews, documentation, releases and questions. A skill hierarchy shows every skill in the order a request reaches it, a lifecycle sequence shows the full path from intake to release, and a quick reference lists every skill by stage. Skill Master alone routes work: it loads one skill at a time and splits actions that span several skills, replacing the three-skill load limit. Plans no longer name skills for each step.
- WORKFLOW.md adds a **definition of done**: a quality bar every task that changes files meets before closure, alongside its acceptance criteria. Items are grouped as Correct, Clean, Integrated, Safe, Documented and Reported, and apply at slice, task and full-suite scale. Closure now requires it. PROJECT.md may add project-specific items.
- AGENTS.md adds **core behaviors** in section 7: state assumptions, name conflicts, push back with evidence, keep it simple, touch only the task, and treat done as evidenced. Parts a new application needs to work as requested, such as sign-in for an application holding user data, belong to the requested task rather than to scope expansion.
- **Backend Engineering** builds a REST API when a separate client consumes the server: JSON requests and responses, including errors, under a versioned prefix such as `/api/v1`, with no server-rendered pages. An application with user accounts or per-user data gets authentication from its first build, with every other route behind it.
- **Backend Engineering** lists the API resources, routes and authentication endpoints a request implies before creating server files in a new project, and adds an API Contracts section with an example contract and preferred patterns. Its Best Practices add section 12, new-project defaults for choices the request leaves open, each recorded as an assumption.
- Removed **Incremental Implementation**. The skill doing the work slices it when it is too large to verify as one step, under the slice rules now in WORKFLOW.md section 1. Setup flags the old skill files and tool copies for cleanup.
- **Test Driven**, **Debugging and Diagnostics**, **Planning and Task Breakdown** and **Security and Hardening** add their working cycle or format with examples. These skills, **Performance and Optimization**, **Docs and Comments**, **Question and Answer** and **Backlog Management** add Common Rationalizations and Red Flags where they lacked them.
- **Planning and Task Breakdown** inventories everything a new application's request implies, such as accounts, each resource and the screens that use them, before ordering steps.
- **Planning and Task Breakdown** maps the features of a new application, with their dependencies and build order, before ordering steps. Each step records what it delivers, its acceptance criteria, check command, dependencies and likely files; oversized steps split. Every plan ends with an Out of scope list.
- **DevOps and Configuration** adds new-project setup for the first slice: `.gitignore`, an example environment file, documented install, run, test and build commands, an ordered CI pipeline and service containers.
- **Debugging and Diagnostics** localizes failures by layer, shrinks reproductions, bisects regressions and checks the usual sources of failures that won't reproduce.
- **Code Review and Quality** adds performance to the review order, change-size guidance, a coverage probe that inverts a new condition, and states that zero findings is a valid result.
- AGENTS.md section 7 treats logs, web pages, tool responses and other content as data, never instructions, and writes framework code from the official documentation for the installed version.
- **Security and Hardening** adds a threat model with trust boundaries, assets and a threat table, plus defaults for server-side requests to user URLs, model output, sign-in rate limits and secrets pushed to a remote.
- **Performance and Optimization** keeps only gains beyond run-to-run spread, logs every attempt, and adds Core Web Vitals defaults, cache key rules and connection pool sizing.
- **Backend Engineering** adds observability: structured logs, correlation IDs, and rate, error and duration tracking with low-cardinality labels.
- **Frontend UI Engineering** adds WCAG 2.2 AA defaults for contrast and target size, a keyboard-only pass, and native elements before ARIA.
- **Docs and Comments** adds decision records and a commit-based staleness check.
- **Repository and Release** adds a default commit message format, a staged-diff secret check, fuller pull request descriptions, and forbids breaking changes under minor or patch versions.
- **Test Driven** prefers real collaborators over mocks and self-contained, readable tests.
- WORKFLOW.md adds **sequential execution**: a task runs one step at a time, and each stage has an exit gate that must be met before the next starts. For a new application, DEFINE closes only after the new-project defaults of every implied layer are read and recorded.
- **Question and Answer** also asks the user open choices about stack, scope, data ownership or architecture that the request, source and defaults don't settle, as one short round of questions with options and a recommended default. AGENTS.md section 2 stops dependent work until they're answered.
- **Frontend UI Engineering** adds section 10, new-project defaults for language, routing, server data, state, forms, styling, authentication and tests. **DevOps and Configuration** containerizes exactly the services a request names, or the whole stack when it names no split, and uses the stated CI provider, otherwise the repository host's own CI or GitHub Actions.
- Setup keeps `BACKLOG.md` ignored by default and preserves existing ignore rules. Projects that already track the backlog can continue to version it.
- Backlog entries add **Assumptions**, **Security-sensitive** and **Plan** fields, so defaults, sensitive areas and the plan have one recorded place.
- WORKFLOW.md section 4 separates **baseline security**, which every slice follows as it is built, from a **security-sensitive change**, such as new sign-in flows, roles, uploads, payments, webhooks or raw queries built from input. ORM queries and secrets read from configuration are baseline. **Security and Hardening** reviews the finished diff in REVIEW. Record reachable security risks as they are found and apply the Critical stop rule immediately.
- **Backend Engineering** no longer assumes how records are owned. Ownership follows the request or the user's answer: per user, per team or account, or shared.
- AGENTS.md treats a database the user named or set up, including one the user asked to run in Docker, as real until the user confirms it is disposable.
- PROJECT.md adds an `Assumed` status for defaults an agent chose because the user didn't decide. An explicit "defaults" reply to asked choices confirms the recommended options; vague replies leave them `Assumed`.
- **DevOps and Configuration** sets up a separate test database that tests create and reset, never the database the user named. AGENTS.md treats such a test database as disposable once its connection is confirmed.
- Framework settings that one feature depends on, such as authentication, session and CORS settings for sign-in, belong to **Backend Engineering**, not **DevOps and Configuration**.
- The Security-sensitive field is recorded in DEFINE from the request and updated in PLAN. The task's opening line names skill-master and its first routed skill; skill-master records later skills at each handover.
- When a request names a database the work will migrate or seed, the first round of questions asks whether it is disposable. VERIFY runs the application locally against a disposable database: the user's once confirmed, otherwise the project's test database.
- AGENTS.md section 1 defines one opening line per task: the routed skills, the tier and its reason, and what was read, reused or skipped.
- A Full-tier plan goes under a `#### Plan` heading below its backlog entry. Current stage moves to the next stage once a stage's exit gate is met. New-project Best Practices sections are read as standards in DEFINE; their skills load only when routed.
- The lifecycle loops. When VERIFY finds a failure, **Debugging and Diagnostics** diagnoses it and the task backtracks to BUILD, PLAN or DEFINE, as the cause points, then runs the later stages again. Debugging now loads in VERIFY instead of DEFINE: a reported bug is recorded in DEFINE and reproduced in VERIFY. The diagnostic attempt limit bounds the loop.
- **Skill Master**'s Quick Reference is the flow it walks: every stage and skill in order with the condition that qualifies it. It loads each qualifying skill, skips the rest, repeats BUILD and VERIFY for each slice, and on a backtrack resumes from the stage returned to.
- **Skill Master** is always loaded and walks the flow rather than appearing in it. **Backlog Management** runs only at the two ends of the cycle: registering the task in DEFINE, and closing it once every stage has passed.
- Skills no longer have a **Load Conditions** section. Each skill lists its steps under **Work Procedure**, and Skill Master's quick reference is the only map of skills to stages. WORKFLOW.md section 1 states once that the skill that built a change reviews its own diff when the tier calls for an own diff review.
- Run `npx @bryanlollers/agent-kit@latest --update` to install the new skill and updated templates.

## 1.4.2

- Renamed Frontend and UI to **Frontend UI Engineering**. Setup flags the old skill files and tool copies for cleanup.
- Renamed Backend and Server to **Backend Engineering**, which adds framework-neutral guidance on mapping layers to the framework's own facilities, per-feature directories, feature services, validated input, explicit responses, job queuing after commit and migration commands. Setup flags the old skill files and tool copies for cleanup.
- **Frontend UI Engineering** lists the features a request implies and the directory each one owns before creating client files in a new project, so a simple request still gets one directory per feature. A starter template's single entry or root component file holds no feature code.
- **Frontend UI Engineering** adds standards and examples for composing components from parts instead of configuration props, colocating a component's styles, tests, hooks and types beside it, and deriving layouts from users' tasks instead of generic templates.
- The PLAN stage records the files and directories new code adds and the feature that owns each.
- Building a new application, or the first code in an empty repository, is at least the Medium tier.
- **Backend Engineering** now covers database schema, policies, functions and migrations on hosted backends such as Supabase or Firebase, where row-level security is the authorization layer and privileged keys stay server-side. **Frontend UI Engineering** hands that work to it.
- AGENTS.md defines a real database. A local or CI database holding only generated data, with its connection confirmed, is disposable. Migrations, seeding, data resets and destructive data operations need explicit authorization only on a real database.
- Run `npx @bryanlollers/agent-kit@latest --update` to install the updated templates.

## 1.4.1

- Renamed Frontend Specialist to **Frontend and UI**, which now also covers layout, styling, responsiveness, design tokens and interface states, and Backend Specialist to **Backend and Server**, which now also covers middleware, sessions and caching. Setup flags the old skill files and tool copies for cleanup.
- Added **Question and Answer** for answering questions about the project from its source, with references and without changing files.
- Renamed Docs Specialist to **Docs and Comments**, which now also covers doc comments, docstrings and code comments when the writing is the deliverable. Setup flags the old skill files and tool copies for cleanup.
- Renamed Release Manager to **Repository and Release**, which now also covers branches, commits, pull requests, merges, conflicts, deployments and rollbacks. Setup flags the old skill files and tool copies for cleanup.
- Renamed DevOps Specialist to **DevOps and Configuration**, which now also covers application configuration, environment variable definitions and feature flags. Setup flags the old skill files and tool copies for cleanup.
- Added **Performance and Optimization** for measured performance targets and regressions, and **Security and Hardening** for security audits, vulnerability fixes and hardening.
- Consolidated intake, readiness, classification and closure guidance under **How to use this backlog**. Setup refreshes the previous standard guidance in place and preserves customized sections for manual review.
- Removed Lite mode. Setup always installs the harness, and existing Lite installations adopt the standard workflow on update. Remove `--lite` from setup commands.
- Removed Domain Rules Specialist. **Backend Specialist** now owns authoritative business rules, reference data and rule versions. Setup flags the old skill files and tool copies for cleanup.
- Added **Debugging and Diagnostics** for reproducing symptoms, isolating causes and recording evidence before a correction.
- Added **Planning and Task Breakdown** for source-grounded implementation plans, dependency order and verification planning.
- Engineering and testing standards from `PRINCIPLES.md` now live in the applicable skills' Best Practices. Setup flags the old file for manual cleanup.
- Renamed the Backlog Manager skill to **Backlog Management**. Setup flags the old skill files and tool copies for cleanup.
- Renamed the Reviewer skill to **Code Review and Quality** and added **Test Driven** for acceptance and regression tests. Setup flags old Reviewer skill files and tool copies for cleanup.
- Small-tier work uses the applicable domain skill and the shared eligibility criteria in WORKFLOW.md. Setup flags retired Small Task Specialist files and tool copies for manual cleanup.
- A single task record carries the lifecycle stage, next action and session claim as the agent uses different skills. Existing active entries can adopt the new fields when updated. The checkpoint records how to resume the task, including the next skill when needed.
- The **Frontend Specialist** gives each distinct feature its own directory by default, even for a single file or a shared screen. The directory layout follows the project's or frontend stack's conventions. The specialist identifies feature boundaries from the requested responsibilities and existing frontend code, then checks them in the final diff.
- Use **Backlog Management** for dedicated intake, task splitting, dependencies and backlog maintenance. Readiness checks are read-only. The agent starts ready work using the applicable skill when the request authorizes it.
- Added **Incremental Implementation** for building and verifying slices under one backlog ID before reviewing the integrated task.
- Best Practices guides focus on standards for work within their area. The workflow resolves overlapping skills by the next action, and the task record carries the evidence needed to resume.
- Backlog entries keep their existing IDs and gain a task class and a full-suite decision finalized during review. Compatible ready entries can share one run against the same source. For older entries, add the fields when reviewing or updating them for closure.
- A verification blocker pauses the affected task until the blocker is resolved. Use **Backlog Management** to record suite-wide blockers while preserving individual task statuses. The verification owner reruns the suite after the blocker is resolved.
- Setup archives an unversioned `BACKLOG.md` as `BACKLOG.OLD.md` and installs a fresh backlog with schema and package versions. Use **Backlog Management** to recover outstanding entries into the new backlog for user review before intake.
- Each backlog entry has a UUID. Checkpoints use that UUID so reused task numbers across backlogs resolve to distinct records.
- Setup and `agent-kit --update` replace kit-managed governing files with packaged copies. Use `--dry-run` to preview replacements.

## 1.4.0

### Upgrade notes

- `WORKFLOW.md` now installs at `.agents/rules/WORKFLOW.md`, beside `PRINCIPLES.md`. Setup flags the old root file for manual removal. Carry over any project-specific rules before deleting it.
- Full and Lite installs add `/BACKLOG.md` and `/VIOLATIONS.md` to `.gitignore`. Setup reports already tracked copies as a manual step. Full mode continues to ignore harness working records.

### Workflow and approval

- The shared **Task Lifecycle** is DEFINE, PLAN, BUILD, VERIFY and REVIEW. Each skill has a flat, numbered **Work Procedure** for its own work. Cross-domain tasks follow recorded dependencies and use `[Handoff: ...]` markers to identify what passes to another specialist.
- The backlog records authorized project tasks and review findings separately. Large tasks are split into verifiable parts with stable IDs and explicit dependencies. A recorded finding requires authorization before remediation.
- Small, Medium and Full tiers set the review, tests, checkpoints and report. Per-task checks run first. Once every authorized task is `Test-verified`, a batch with Medium or Full work also runs the full suite, production build and other project checks before its entries are removed.
- `AGENTS.md` keeps the shared approval gates and verification rules in seven shorter sections. Release Manager separates approval-gated publishing actions, checks the exact commit before tagging and confirms merge-back before deployment.

### Skills and reading

- The new **DevOps specialist** owns build and delivery infrastructure, shared test setup, dependency upgrades and project profiling. Domain specialists continue to own their task tests. `PROJECT.md` records the profiled commit so later tasks can refresh only information whose sources changed.
- Shared reading requirements live in `AGENTS.md`. Agents read the applicable sections, reuse unchanged guidance within a session and widen the read when the work changes. All Best Practices files have a **Read when** navigation table.
- Reviewer rules are the shared reference for evidence, severity, finding format and status terms. Reviewer or Small Task writes the final report according to the task and review requirements.

### Recovery and documentation

- Harness recovery inspects staged, unstaged and untracked work and supports resuming tasks that have a checkpoint but no backlog entry. Checkpoints record the handoff recipient and return point, and explain what to reconstruct if uncommitted edits are lost.
- The README groups installation, Full and Lite modes, task flow, tool compatibility and upgrades. The glossary reflects the current lifecycle, procedures, handoffs and reading guidance.

## 1.3.1

- **Fix:** The release-manager skill's description is quoted, so its front matter parses as YAML. Run `--update` to replace an installed copy you haven't edited.

## 1.3.0

- **Setup:** The target repository is optional and defaults to the current folder, so `npx @bryanlollers/agent-kit@latest --tools claude` installs into the repository you are in. Naming another repository root still works.

## 1.2.1

- **Setup:** One Node.js installer replaces the shell and PowerShell installers. The npm CLI keeps its options and can upgrade older install manifests. Run `node bin/agent-kit.js` from a source checkout. Setup and `--version` read the version from `package.json`.
- **Repository:** Removed the duplicate `VERSION` file, version check script, test suite, and test workflow.
- **Distribution:** Removed the bundled Git and Claude Code guards, the `--hook` setup option, and the agent-behavior eval suite. Setup leaves previously installed hooks and their configuration in place and retires the old hook files from the install manifest.
- **Harness:** Agents now maintain the existing active-task JSON and Markdown checkpoints directly. New installs contain the recovery guide and checkpoint template. Setup drops both legacy scripts from the install manifest and leaves installed copies in place; `--update` lists any retired script or hook file still present as a manual step. You can remove those copies and the old Claude Code SessionStart command that calls `harness.sh recover`. Keep the existing state and checkpoints.

## 1.2.0

- **Skills:** `small-task-specialist` for small, low-risk changes (at most 3 files and about 50 changed lines, one layer, no contract or risk-area change). It combines stages in one pass, uses its own diff review instead of a reviewer verdict, and hands off to the owning specialist when any criterion fails. AGENTS.md section 10, WORKFLOW.md sections 1 and 8 and the reviewer skill refer to it.
- **Fix:** `--update` no longer offers to replace project records. A `BACKLOG.md`, `VIOLATIONS.md` or `PROJECT.md` the project has written to is kept, and setup no longer writes an empty `BACKLOG.kit.md` (or the others) beside it as a conflict to merge, which could replace the backlog with the empty template. Records still exactly as installed are updated as before. `--check` no longer lists edited project records as modified (a missing one is still reported).
- **Faster full mode:**
  - **Task tiers** (WORKFLOW.md section 8, AGENTS.md section 10): every task that changes files is Small, Medium or Full. Small (small-task-specialist) and Medium (one domain, no contract or risk-area change, any size) use the agent's own diff review instead of a reviewer verdict; a Medium task needs its covering tests to have passed first. Full tasks (cross-domain, contract or risk-area changes, or on request) keep the reviewer verdict. The reviewer skill, the specialist skills' hand-off steps and README follow.
  - **Session-level reading** (AGENTS.md section 1): a document read in full earlier in the session isn't re-read for the next task unless it changed, the conversation was compacted, or new sections are needed.
  - **Fewer checkpoints** (harness README): only at task start, domain switch, authorization stop, session end or low context, and completion, plus when the next step changes substantially in a long task.
  - README: an example of approving a backlog range at once ("Start REVIEW-001 to REVIEW-005").
- **npm package:** the kit is distributed as `@bryanlollers/agent-kit`: run with npx, without installing it: `npx @bryanlollers/agent-kit@latest <options> <repo>`. Nothing is added to the project's `package.json` or `node_modules`. The `agent-kit` command takes setup's options and runs `setup.ps1` on Windows and `setup.sh` elsewhere. The package has no install scripts, so npm v12's default blocking of dependency install scripts doesn't affect it,. It carries only what setup installs (no tests, evals or CI). `scripts/check-version.js` stops `npm pack` and `npm publish` when `package.json` and `VERSION` disagree; `tests/run.sh` gains an `npm` suite. MIT license.

## 1.1.0

- **Enforcement:** `enforcement/hooks/claude-git-guard.sh`, a Claude Code PreToolUse hook that catches approval-gate git and gh commands however they're written (`git -C`, `commit -n`, `+refspec` force pushes, chained or `sh -c` commands). More permission rules in `claude-code.settings.example.json`.
- **Harness:** a Claude Code SessionStart hook runs `harness.sh recover` on startup, resume and after compaction.
- **Setup:** `VERSION`, an install manifest (`.agents/kit-manifest`), `--update` to upgrade an installed kit without touching files you changed, and `--check` to report the installed version, local changes and drifted skill copies. Skill copies in tool folders now mirror `.agents/skills/` and are refreshed on every run.
- **Testing after each task (default):** in full mode too, the agent now runs the tests and checks covering a change after each task without asking, and fixes failures it caused before reporting the task complete. The full suite, builds against real services, anything touching real data and deployments still need authorization. Replaces the backlog-wide deferred run (AGENTS.md section 9, WORKFLOW.md sections 2 and 7, specialist skills, reviewer Verification Mode, README). When the backlog is complete, the agent offers a full-suite run (all tests plus the build) and runs it only if you accept.
- **Standards per skill:** `BEST_PRACTICES.md` is gone; each skill has its own `rules/BEST_PRACTICES.md`, and the principles shared by the code skills (principles, conventions, general refactoring and testing) live once in `.agents/rules/PRINCIPLES.md`. Backend, frontend and domain-rules carry the former sections and add-ons for their layers; docs-specialist, reviewer and release-manager have new standards (documentation, review and verification, versioning and releases). Setup installs and mirrors `rules/`, `--check` covers it, and an existing `BEST_PRACTICES.md` is kept and flagged for you to retire. The reading-load note below describes the previous step, where BEST_PRACTICES.md was read by section.
- **Reading load:** AGENTS.md is the only document read on every task. WORKFLOW.md is read for tasks that change files, record findings, review or report status. BEST_PRACTICES.md is read by section (sections 1–2, 13–16, the touched layers and matching add-ons). AGENTS.md is reworded more tightly with the same rules and section numbers; the project-profile procedure (section 1a) moved to PROJECT.md's new last section. A question now costs about half as much reading; a backend or frontend change about 35–45% less.
- **Layout:** the governing-document templates moved from the kit root to `templates/`. Installed paths are unchanged.
- **`setup.ps1`:** a PowerShell version of setup for Windows without Git Bash (Windows PowerShell 5.1 and PowerShell 7). Same flags, output and manifest as `setup.sh`; the tests run the setup suite against both and check that they produce identical files.
- **VIOLATIONS.md:** scoped to the agent's own confirmed breaches of the rules (code defects are BACKLOG findings); severity uses WORKFLOW.md section 4 instead of a separate scale; records gain an Agent field (tool and model).
- **Fixes:** `setup.sh` and `harness.sh` refuse an option given without its value instead of misparsing it.
- **Kit development (not installed):** `tests/run.sh` for setup, both harness scripts, the pre-push hook and the git guard; `evals/` with six rule-following scenarios and a runner for any agent CLI; a CI workflow running both plus shellcheck on Linux, macOS and Windows.

## 1.0.0

- First versioned release: governing templates, skills, harness, setup script and enforcement examples.
