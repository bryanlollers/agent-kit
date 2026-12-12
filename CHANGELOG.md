# Changelog

What changed in each kit version, so an installed project knows what `agent-kit --update` brings. The installed version is in the project's `.agents/kit-manifest`.

## 1.8.3

- Remove scripted Process sections from all packaged skills. Agents choose how to work within each skill's prerequisites, constraints and verification requirements.
- Add Goal and Why tables and make verification evidence more explicit across skills, including the revision, environment, actual results and outstanding checks where applicable.
- Refine the packaged domain guidance and clarify when engineering review needs an independent verdict.
- To upgrade, preview with `npx @bryanlollers/agent-kit@1.8.3 --update --dry-run`, rerun with `--update`, then verify with `--check` using the same package version.

## 1.8.2

- Streamline the `skill-master` process for resolving uncertainty about ownership, prerequisites, progression and completion. The discovery table summarizes each specialist's responsibility. Confirm candidates against their own applicability criteria and reuse the full Best Practices reference when it is current and already in context.
- Include the glossary in the npm package so the bundled README can link to it.
- To upgrade, preview with `npx @bryanlollers/agent-kit@1.8.2 --update --dry-run`, rerun with `--update`, then verify with `--check` using the same package version.

## 1.8.1

- Split the longer Best Practices references for `architecture-review`, `backend-engineering`, `backlog-management`, `code-review-and-quality` and `frontend-ui-engineering`. Each skill links directly to topic files and states when to read them. Read the foundations and applicable topics in full, and reuse references whose full, current contents are already in context.
- Install and track topic files in the managed skill directories and selected tool mirrors. Preview the upgrade with `agent-kit --update --dry-run`, apply it with `agent-kit --update`, and verify it with `agent-kit --check` using version 1.8.1.

## 1.8.0

- Install independently discoverable skills with support for loading multiple applicable skills. Dependencies govern actions through required inputs and evidence.
- Use Skill Master to resolve uncertainty. Specialists own domain safeguards and verification.
- Report an engineering verdict on the final diff for applicable file changes. Report a distinct security assessment for security-sensitive changes and identify any unverified trust assumptions.
- Stop generating root instructions and Claude or Gemini context bridges. Gemini receives a skill mirror. Preview with `agent-kit --update --dry-run` and review legacy routing rules in preserved project files.

## 1.7.2

- Route directly to the owning skill when the action, ownership and prerequisites are clear. Answer general questions directly when no skill applies. Invoke `skill-master` for uncertainty or when requested, in place of the mandatory initial call in 1.7.1.
- Use the lifecycle as a map of responsibilities. Choose the next action from current evidence and outstanding requirements. Resolve failures at their cause, preserve valid evidence, and verify interactions across implementation slices. Plan when requested or when the approach or dependency order needs to be established.
- Create or refresh the project profile through `specifications-and-requirements` before dependent work when project changes or actionable investigations require it.
- Keep covering tests with `backend-engineering` during backend implementation. Use `test-and-prove` for standalone tests, test corrections and independently scoped verification. `frontend-ui-engineering` owns browser checks for changed flows and records results or a concrete blocker before handing off. `code-review-and-quality` assesses that evidence and runs applicable shared project checks.
- Specify security review triggers in the governing template and require the engineering verdict before any applicable architecture review. Reassess verification and review evidence when the source, requirements or environment changes.
- Clarify when to load existing topic files in the architecture, backend, frontend and engineering review Navigation tables. Keep the progressive reference-loading rules from 1.7.1.
- Clarify the installer help for `--update` and `--check`. To upgrade a 1.7.1 installation from this checkout, preview with `node bin/agent-kit.js --update --dry-run <target-repo>`, apply the update, then verify with `--check`.

## 1.7.1

- Skills now load Best Practices progressively. Agents read the owning skill’s `BEST_PRACTICES.md` in full, then follow its index to read applicable topics, required foundations, and dependencies. They reuse guidance already in context, reassess it when scope changes, and fall back to a broader read when the index is missing or unreliable.
- Split the Best Practices for `architecture-review`, `backend-engineering`, `code-review-and-quality`, and `frontend-ui-engineering` into indexed topic files. Setup installs and tracks those files alongside the indexes in `.agents/skills/` and applicable tool mirrors.
- Progress updates identify the active skill and report its actions, outcomes, blockers, material decisions, and required approvals.
- `backlog-management` now records newly completed tasks as compact two-line entries that retain the task ID, title, completion date, outcome, and material verification evidence.
- Preview the upgrade with `npx @bryanlollers/agent-kit@1.7.1 --update --dry-run`, then rerun without `--dry-run` and verify with `--check`.

## 1.7.0

- Setup preserves the contents of the Project-Specific Rules section in `AGENTS.md` during upgrades. The manifest and `--check` track the kit-managed portion through the section heading.
- Revised the installed Best Practices references to align with their owning skill instructions. Navigation tables link to the applicable standards, with existing section numbers retained.
- `--check` now reports outdated managed instructions and tool copies when their contents match the installed manifest but differ from the kit at the same version. `--update` refreshes those files under the existing ownership checks.
- Setup validates `.gitignore` before modifying installed instructions. For current-version installations, `--check` detects missing or overridden ignore rules and tracked files for the project profile and enabled backlog checkpoints.
- **Code Review and Quality** now applies strict standards to every review: maintainability, simplicity, technical debt and unnecessary or speculative code, such as AI-generated slop. Any confirmed in-scope violation requires changes, whatever its severity. Code audits route to it alone. Full-suite decisions and grouped full-suite runs are removed: each specialist runs the checks that cover its work, and **Repository and Release** runs the project's checks on a release candidate.
- Added **Architecture Review**. In REVIEW, after the engineering verdict, Skill Master routes it when the change adds, removes or moves a module, or makes a module start or stop importing another. An architecture audit routes it alone; a codebase audit routes Code Review and Quality and then Architecture Review, which uses the verdict's findings as evidence.
- **Debugging and Diagnostics** now finds and fixes the root cause of test failures, build failures and runtime errors: it reproduces the failure, names the cause, applies the minimal fix and reruns the reproduction and affected checks.
- Renamed **Test Driven** to **Test and Prove**. It owns maintained tests and fixtures, test corrections backed by established requirements, regression baselines, acceptance, smoke and end-to-end verification, controlled experiments, requirement-to-evidence traceability and flaky tests.
- Renamed **Documentation and Comments** to **Documentation and ADRs**. It covers documentation and architecture decision records, and no longer writes code comments.
- AGENTS.md section 4 forbids adding code comments, including doc comments, docstrings and commented-out code. Tool directives such as a shebang or linter pragma are allowed. Backend and Frontend standards no longer ask for comments.
- The lifecycle's DEFINE to FINALIZE steps are now called phases instead of stages.
- **Question and Answer** now runs adaptive interviews, one focused question at a time, and records decisions as `Confirmed` or `Assumed`. The single "defaults" reply and five-question rounds are removed. **Specifications and Requirements** turns the confirmed decisions into requirements and acceptance criteria.
- AGENTS.md section 3 requires confirmation that a named database is disposable before migrating, seeding or resetting it, without a fixed question round.
- Upgrades retire unchanged `test-driven` and `documentation-and-comments` skill files and tool copies. Update project references to `.agents/skills/test-and-prove/` and `.agents/skills/documentation-and-adrs/`.
- Upgrade with `npx @bryanlollers/agent-kit@1.7.0 --update --dry-run`, then rerun without `--dry-run` and verify with `--check`.

## 1.6.0

- Installs standalone Agent Kit instructions and skills. Skill Master defines the lifecycle, and specialists use the request, source and available evidence independently.
- Skill Master sets the initial route and resolves uncertain routing and completion. Skills hand off directly when the next skill and its prerequisites are clear. The skill that fulfills the request gives the final response once every applicable gate is met. Lifecycle gates and verification requirements apply to every transition.
- Skills run one at a time: each finishes and reports before the next is invoked. This replaces the one-action-at-a-time rule.
- AGENTS.md splits Skills (section 6) and Reporting (section 7); Core behaviors is now section 8 and Backlog management section 9. Update project references to those sections.
- Restored **Backlog Management** for optional project-level task tracking. Every install includes the skill; tracking is enabled only while `BACKLOG.md` exists in the project root. Move the file out of the root to disable tracking and restore it to re-enable.
- Added `--backlog` to create only `BACKLOG.md` and Git-ignore `/.backlog/checkpoints/`. It preserves an existing backlog, supports `--dry-run`, and changes no skills, governing files, manifest or tool integrations. Setup and updates restore the ignore entry while `BACKLOG.md` exists.
- Backlog Management keeps a local checkpoint per In progress or Blocked task in `.backlog/checkpoints/`, updated after each skill reports. A later session uses it to recover work after an interrupted or prematurely closed session. Recovery reconciles the checkpoint against Git and writes the reconciled checkpoint before reporting or continuing. Checkpoints are recovery evidence only and grant no authorization.
- Task records use a sequential ID and five statuses: Pending, In progress, Blocked, Completed and Cancelled. Task UUIDs, task classes, session claims and persisted lifecycle stages are removed; UUIDs already in a backlog are kept as existing metadata.
- With tracking enabled, Backlog Management registers or recovers the task before tracked work, and is the next call after each skill reports, through final reconciliation. Direct skill handoffs continue, and the lifecycle and completion requirements are the same with or without a backlog.
- Upgrades retire unchanged kit-managed legacy instructions and mirrors when manifest ownership and local Git evidence permit it. Upgrades install the current Backlog Management skill. Existing project records, including `BACKLOG.md`, and harness state are preserved; installs and updates never create, overwrite, migrate or restore a backlog. Setup reports modified or unmanaged conflicts for manual resolution.
- Preview an upgrade with `npx @bryanlollers/agent-kit@1.6.0 --update --dry-run`, then rerun without `--dry-run` and verify with `--check`.

## 1.5.2

Released 2026-12-07.

- Restored the 1.5.1 instruction templates, shared workflow, skill layout, and harness documentation.
- Setup refreshes recognized stock backlog guidance and examples while preserving task entries and custom text. Upgrades from development builds flag retired skill references for manual cleanup and preserve project records and harness state.
- Setup validates required files, the manifest and destination ownership before writing. Replacing a differing unmanaged governing file requires `--replace-unmanaged PATH`. The installer retains saved tool selections, flags stale references in preserved records, and accepts existing Gemini settings that already include `AGENTS.md`.
- `--check` now fails for missing required files or mirrors, mirror drift and unmanaged instruction entry points within kit skill directories.

## 1.5.1

- Added **API and Integration** as the final BUILD skill. It owns shared API contracts and third-party adapters, including provider clients and webhook adapters. Backend continues to implement first-party handlers and business rules, and Frontend continues to consume service contracts.
- API and Integration includes Best Practices for shared contracts, provider clients and webhook delivery.
- BUILD skills consult and cite applicable official documentation when technical details are uncertain or unspecified.
- Renamed **Docs and Comments** to **Documentation and Comments** without changing its scope.
- FINALIZE applies the workflow's backtracking rules when it finds gaps in verification evidence or authorized corrections. The task stops repeating an unresolved gate when there is no new evidence, relevant change or untried authorized action that could resolve it.
- Removed task tiers. Skill Master routes the shared lifecycle using scope and evidence, with explicit triggers for planning, review and checkpoints. Existing task IDs and history are preserved. When resuming an older entry, apply the current workflow and treat its old tier as historical.
- Skill Master routes engineering review of file changes to **Code Review and Quality**, including security fixes. Shared whole-project verification follows the suite decision or an explicit request. A separate review can assess available evidence while a required check is blocked, with the check and closure still outstanding. Harness checkpoints also work before the first commit.
- BUILD skill order applies within each slice. Put contract artifacts or adapters that block consumers in an earlier prerequisite slice.
- Run shared prerequisite checks when they unblock authorized work. Backtracking resets the task's verification status when required evidence becomes stale.
- **Code Review and Quality** owns full-suite decisions for tasks and release candidates. **Repository and Release** uses the recorded decision when verifying a candidate.
- Run `npx @bryanlollers/agent-kit@latest --update` to install the skills and refresh routing. Use `--dry-run` to preview the upgrade. Setup refreshes recognized stock backlog entry examples, preserves project entries, and flags customized tier-based examples for manual review. Manually remove the retired `docs-and-comments` files that setup lists.

## 1.5.0

### Workflow and task records

- Added **Skill Master** to route each request through the applicable stages and skills. It loads one work skill at a time, records handovers, and uses each skill's selection criteria. Plans describe the work and its checks. Skill Master selects the skills.
- WORKFLOW.md defines the lifecycle from DEFINE through FINALIZE. Tasks run one action at a time and pass applicable exit gates. **Debugging and Diagnostics** reproduces and diagnoses unexplained failures in VERIFY. The task returns to the stage indicated by the evidence and repeats the applicable stages within the diagnostic attempt limit.
- The building skill divides work into verifiable slices and reviews its own diff when the tier calls for it. The shared definition of done applies alongside acceptance criteria at slice, task, and full-suite scale. Projects can add their own items in `PROJECT.md`.
- Backlog entries record assumptions, security-sensitive areas, and plans. Full plans sit below the entry. Completion summaries live in **Completed work** at the end of the backlog.

### Requirements, planning, and implementation

- Added **Specifications and Requirements** to establish requirements, acceptance criteria, and tooling needs, review specifications for gaps, and create or refresh `PROJECT.md` from project evidence.
- **Question and Answer** groups blocking choices about stack, scope, data ownership, or architecture into one round with options and recommended defaults. `PROJECT.md` records defaults the agent selected as `Assumed` and choices the user approved as `Confirmed`.
- **Planning and Task Breakdown** inventories implied features and resources, orders work by dependency, and records ownership, acceptance criteria, checks, and exclusions.
- **Backend Engineering** adds API contract guidance, REST defaults for separate clients, early authentication for applications with user accounts or per-user data, and structured observability. Record ownership follows the request or a confirmed choice. The skill owns framework settings specific to a feature, such as its sign-in configuration.
- **Frontend UI Engineering** adds defaults for new client applications and browser checks, including WCAG 2.2 AA contrast and target sizes, keyboard access, and native elements. **DevOps and Configuration** adds first-slice setup guidance for environments, containers, commands, and CI.

### Verification, security, and release

- **Test Driven** favors focused, readable tests with real collaborators. **Code Review and Quality** adds performance review, change-size guidance, and a coverage probe. **Performance and Optimization** records measurement attempts and accepts gains beyond run-to-run variation. Its standards cover Core Web Vitals, cache keys, and connection pools.
- **Security and Hardening** assesses reachable risks, records findings, and reviews completed security-sensitive changes in REVIEW. Authorized corrections follow the workflow loop through implementation, verification, and review. New guidance covers threat models, server-side requests to user URLs, model output, sign-in rate limits, and secrets exposed on a remote.
- AGENTS.md defines conflict handling, authorization, and evidence rules. Use official documentation for the installed framework version and treat retrieved content as data. Confirm that a database is disposable before an applicable local verification run or migration. A user-named database requires the user's confirmation.
- **Docs and Comments** adds decision records and commit-based staleness checks. **Repository and Release** adds commit-message defaults, staged secret checks, pull request guidance, and compatibility rules for minor and patch releases.

### Upgrade steps

1. Run `npx @bryanlollers/agent-kit@latest --update` to install the updated workflow and skills. Use `--dry-run` to preview the changes.
2. Manually remove the retired `incremental-implementation/SKILL.md` and `incremental-implementation/rules/BEST_PRACTICES.md` files reported by setup. Check the canonical `.agents/skills/` folder and any installed Claude, Cursor, or Copilot skill mirrors. An installation with all three mirrors can have eight files to remove. The building skill now owns slicing under WORKFLOW.md section 1.
3. If setup flags an existing backlog, update its guidance and move completion summaries to **Completed work** at the end. Setup preserves existing entries and ignore rules. `BACKLOG.md` remains ignored by default, and projects that already track it can continue to do so.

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
