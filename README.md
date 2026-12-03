# Agent Kit

Agent Kit gives AI coding agents a shared workflow for Git repositories. It installs approval rules, engineering standards, and task records into your project. Agents implement and verify changes within the approved scope. You decide when to accept the work and authorize actions such as commits, pushes, and releases.

Use full mode for work that benefits from specialist review, written handoffs, and checkpoints across sessions. Use [lite mode](#lite-mode) for a shorter workflow with the same approval rules.

## Contents

1. [Quick start](#quick-start)
2. [What it does](#what-it-does)
3. [Scope and limitations](#scope-and-limitations)
4. [How it fits together](#how-it-fits-together)
5. [Human in the loop](#human-in-the-loop)
6. [Getting started](#getting-started): [installing](#installing), [tool compatibility](#tool-compatibility), [upgrading](#upgrading), [new project](#new-project), [existing project](#existing-project)
7. [Day-to-day usage](#day-to-day-usage)
8. [Customizing](#customizing): [lite mode](#lite-mode), [standards add-ons](#standards-add-ons)
9. [Reference](#reference): [what's in the kit](#whats-in-the-kit), [development practices](#development-practices), [driven-design approaches](#driven-design-approaches), [so what is this approach?](#so-what-is-this-approach)
10. [Glossary](GLOSSARY.md): the terms these documents use

## Quick start

The kit is installed with npx (Node.js 18 or later, and git). Nothing is added to your project's dependencies, so it works the same in any project, JavaScript or not. In the root of your git repository:

```sh
npx @bryanlollers/agent-kit@latest --tools claude --hook .
```

Add `--dry-run` to preview, `--lite` for [lite mode](#lite-mode), or change `--tools` to the [tool integration](#tool-compatibility) you use ([Installing](#installing)).

1. Review the installed files with `git status` and merge any `.kit.md` files setup wrote next to your existing ones. Make the initial commit yourself if the repository is new. The full-mode harness needs an existing commit.
2. Start a session and ask which project rules and skills the agent loaded.
3. In a repository with existing code, ask the agent to **profile the project**. It records the stack, commands, and conventions it can detect in `PROJECT.md`, with sources for you to review.

## What it does

- **Sets the rules agents work under:** what needs your explicit approval (commits, pushes, merges, tags, destructive data operations, behavior changes, edits to the rule files), what order instructions take priority in, and that silence or tool access is never permission.
- **Keeps you in the loop:** agents stop at approval gates and pause for your judgment on ambiguity, conflicts and risks ([Human in the loop](#human-in-the-loop)).
- **Keeps work in scope:** agents implement only what was asked, add no UI you didn't request, fix root causes instead of adding workarounds, and record unrelated findings instead of fixing them.
- **Gives every task the same lifecycle:** understand, analyze, design, plan, implement, review, verify and report, with fixed terms for evidence, severity and status so reports mean the same thing every time.
- **Separates implemented, verified and accepted:** an agent can report work as implemented and reviewed, or verified once tests ran, but only you can accept it.
- **Splits work by domain:** one skill per layer, a read-only reviewer that gives a verdict before Full-tier work is reported complete (Small and Medium tasks use the agent's own diff review, WORKFLOW.md §8), and written handoff notes between domains.
- **Tracks tasks and mistakes:** a backlog with stable IDs and statuses, and a record where agents log their own confirmed rule violations.
- **Survives interrupted sessions:** the harness records the active task, its progress and the next step, so a new session or a different agent can check the record against git and resume.
- **Tests each task as it goes:** after a task is implemented and reviewed, the agent runs the tests and checks covering the change without asking and fixes what it broke. The full suite, builds against real services and anything touching real data still wait for your approval.

## Scope and limitations

### Scope

| | |
|---|---|
| **Built for** | Long-lived software projects where an agent's mistake is expensive: real users or data, business rules that must not change silently, releases, and work that spans sessions or tools |
| **Covers** | How agents work (approval gates, scope, reporting), engineering standards per domain, task and violation tracking, session continuity, and hard backstops for git |
| **Project types** | Web applications in full (domain rules, backend, frontend), with add-ons for libraries and SDKs, command-line tools, data pipelines and mobile apps. Other project types (embedded, games, desktop, infrastructure-as-code, machine learning) get only the shared principles and the process rules |
| **Not built for** | Prototypes, throwaway scripts and quick experiments, where the process costs more than it protects; several agents working in parallel |
| **Requires** | git (a project without it isn't supported, and the harness needs at least one commit); Node.js 18 or later with npm, to run the installer through `npx`; a shell for setup and the harness: POSIX `sh` (Linux, macOS, Git Bash) or PowerShell 5.1 or 7 (setup uses PowerShell on Windows); an agent tool that loads `AGENTS.md` and, for full use, skills ([Tool compatibility](#tool-compatibility)) |

### Limitations

- **The rules alone can't enforce anything.** They are written instructions. An agent that skips reading them, misreads them or ignores them is not stopped. The `enforcement/` examples add hard checks for the riskiest actions (commits, pushes, merges, tags, force pushes), but only for the commands and branches they cover, and only once you install them.
- **It doesn't make agents correct.** Rules reduce mistakes but don't prevent them. An agent can still misjudge a change, report something inaccurately, or act on the wrong state; the violation record exists because this happens.
- **It doesn't replace human review.** A reviewer verdict is a static check by an agent, not proof that the code works, and not acceptance.
- **Evidence so far is limited.** The [evals](evals/README.md) passed 18 of 18 runs with one agent (Codex), on small single-file scenarios with no enforcement installed. That shows the core rules hold under easy conditions, not on real projects or with other agents.
- **It only knows what it can detect about your project.** Agents fill PROJECT.md from manifests, configuration, CI, scripts and git history, but they can't detect business rules, approved decisions, unclear module ownership or release policy. Detected entries can be wrong until you confirm them, and agents ask about unknowns only when a task depends on them.
- **It is slower than working without it.** Approval stops, reviewer verdicts, status reporting and per-task test runs add steps. Full mode scales the process to each task ([task tiers](GLOSSARY.md)), and approving a range of backlog tasks at once keeps stops to a minimum ([Day-to-day usage](#day-to-day-usage)). [Lite mode](#lite-mode) removes most of the remaining overhead, but the approval gates remain.
- **Per-task checks aren't the whole suite.** The agent runs only the checks that cover each change, so an effect on distant code can still go unnoticed until you take the full-suite run offered at the end of the backlog.
- **The harness only helps if it is kept up to date.** Agents must write checkpoints at the listed points (task start, domain switch, authorization stop, session end, completion); a session that ends abruptly before a checkpoint loses whatever happened since the last one. Records are local to one working copy and are not shared between machines.
- **Skills depend on tool support.** Tools discover skills in different places, and some don't support them at all ([Tool compatibility](#tool-compatibility)).
- **The scripts are tested mainly on Windows so far.** `sh tests/run.sh` covers setup, the harness and the hooks; locally it has run on Git Bash and Windows PowerShell 5.1. `.github/workflows/test.yml` also runs it on Linux, macOS and Windows on every push.

## How it fits together

1. **Set scope.** `AGENTS.md` defines approval boundaries. `PROJECT.md` supplies project facts, and `BACKLOG.md` tracks authorized tasks and review findings.
2. **Implement in dependency order.** `WORKFLOW.md` directs work through domain rules, backend, frontend, and docs as needed. Specialists pass business-rule and API contract notes to the layers that depend on them.
3. **Review and verify.** Each task gets a tier. Full-tier work (cross-domain, contract or risk-area changes) gets a verdict from the read-only reviewer; Small and Medium tasks use the agent's own diff review, Small ones through the [small-task specialist](skills/small-task-specialist/SKILL.template.md). Then the tests covering the change run.
4. **Report and accept.** The agent reports what it implemented, what checks ran, and any remaining manual checks. You decide whether to accept the result.

When work spans sessions, the [harness](harness/README.md) records the active task and next step. A resumed session checks the latest checkpoint against Git before continuing.

## Human in the loop

The kit is built so that an agent does the routine work on its own and stops only where your judgment or permission matters.

### Two kinds of touchpoints

| | Approval gate `◆` | Decision point `◇` |
|---|---|---|
| **What the agent does** | Stops that work and does nothing until you name the action | Pauses for your judgment; continues other authorized work meanwhile |
| **Examples** | Authorizing tasks, behavior or business-rule changes, scope expansion or new UI, running the full suite and production builds, accepting work, each commit, push, merge, tag, release and deploy, destructive data operations, edits to governing files | Ambiguous requirements, unclear ownership, conflicting rules, serious risks, possible user changes in the working tree, a test expectation that may be wrong, sharing the approach before a substantial change |
| **Defined in** | AGENTS.md §3 | AGENTS.md §2, §7; WORKFLOW.md §2 |

### What counts as approval

Approval must name the action or scope: "commit it", "run the tests", "start REVIEW-004". These do **not** count:

- silence, or a general "go ahead" that doesn't name what it covers;
- an earlier approval for something else, or for the same action last time;
- tool access, the agent's own plan, a reviewer verdict, or harness records.

Each commit, push, merge and tag needs its own approval, unless you give a standing instruction (for example, "commit after each accepted task").

### What only you can do

- Accept work as complete.
- Approve changes to product behavior, business rules or user-facing outcomes.
- Expand scope, restructure architecture or change module ownership.
- Change the governing files.
- Approve anything destructive or outward-facing: data resets, migrations on real data, history rewrites, pushes, merges, tags, releases, deployments.

### What the agent does without you

Reading and analysis, the routine workflow stages, writing tests within scope, reviewer iterations, recording findings and writing harness checkpoints. Keeping these automatic is what keeps the stops few and meaningful.

### Your manual checks

Agents report checks they couldn't perform, such as visual layout or a flow in the running app, as **not performed** rather than passed. Those are yours to do before you accept.

### When the agent makes a mistake

The agent records its own confirmed violations in VIOLATIONS.md with what happened, the impact and the correction. Fixing anything already published, such as deleting a wrongly placed tag, is itself an approval gate.

### What human in the loop can't guarantee

The gates are instructions, not locks. If an agent skips one, nothing in the rules stops it. Install the [enforcement](enforcement/README.md) backstops: tool permissions that ask before commits, pushes, merges and tags; a pre-push hook that blocks direct pushes to protected branches and release tags on the wrong commit; and branch protection on your hosting platform.

## Getting started

### Installing

The kit is distributed as an npm package and run with `npx`, without installing it: npx downloads the package to npm's cache and runs its setup (`setup.ps1` on Windows, `setup.sh` elsewhere). Nothing is added to `package.json` or `node_modules`, and the project doesn't need a `package.json` at all. The package has no install scripts, so npm's script blocking (npm v12 and later) doesn't affect it.

```sh
npx @bryanlollers/agent-kit@latest --dry-run --tools claude --hook .   # preview
npx @bryanlollers/agent-kit@latest --tools claude --hook .             # install
npx @bryanlollers/agent-kit@latest --init --tools claude --hook path/to/new-dir   # new project: create the folder and repository too
npx @bryanlollers/agent-kit@latest --version
```

- **Always give a version.** Without one, npx may reuse an older copy from its cache. Use `@latest`, or an exact version (`@1.2.0`) when you want a teammate or a script to install exactly what you did.
- **The installed version is recorded** in `.agents/kit-manifest`; that's the version to use for later re-runs of the same kit.

| Option | Does |
|---|---|
| `--tools LIST` | Comma-separated tool integrations to set up ([Tool compatibility](#tool-compatibility)) |
| `--hook` | Installs the pre-push hook into `.githooks/` and sets `core.hooksPath` |
| `--lite` | Sets the kit mode to lite ([Lite mode](#lite-mode)) and skips the harness |
| `--init` | If the target folder doesn't exist or isn't a git repository, creates it and runs `git init`. No commit is made. Without `--init`, setup refuses a folder that isn't a repository |
| `--branch NAME` | Initial branch for `--init` (default `main`) |
| `--update` | Upgrades an installed kit ([Upgrading](#upgrading)). Reuses the tools and hook recorded at install unless you pass them |
| `--check` | Read-only: the installed and available version, kit files changed since install (not project records, which are meant to change; a missing one is still reported), and skill copies in tool folders that differ from `.agents/skills/` (exit 1 if any do) |
| `--dry-run` | Shows every action without writing anything |

Setup copies the documents, skills and harness to their paths without the `.template` suffix, and adds the harness lines to `.gitignore`.

- **It never overwrites your changes.** When a file already exists and differs, the kit version is written next to it as `<name>.kit.md` for you or an agent to merge. Identical files are skipped and a `.kit.md` you're merging is left alone. Re-running it is safe. Files are replaced only with `--update`, and only while they are still exactly as the kit installed them.
- **Project records are yours.** `BACKLOG.md`, `VIOLATIONS.md` and `PROJECT.md` are created once. After the project has written to them, setup always keeps them and writes no `.kit.md` beside them, so a merge can never replace your backlog with the empty template. Check [CHANGELOG.md](CHANGELOG.md) for changes to their templates.
- **It records what it installed** in `.agents/kit-manifest`: the kit version, the tools, and a hash of each file. Commit it; `--update` and `--check` rely on it.
- **Skills have one source.** Edit skills only in `.agents/skills/`. The copies in `.claude/skills/`, `.cursor/skills/` and `.github/skills/` mirror it, and every setup run refreshes them: after editing a skill, re-run setup with the installed version from `.agents/kit-manifest` (for example `npx @bryanlollers/agent-kit@1.2.0 .`). A copy edited in its tool folder is never replaced; setup and `--check` report it so you can move the edit into `.agents/skills/`. (Symlinks would avoid copies, but git on Windows often checks them out as plain text files.)
- **It never commits.** Review the result with `git status` and `git diff`, then commit it yourself.
- **What it can't do:** merge into existing files, edit an existing `CLAUDE.md` or `.gemini/settings.json` (it lists these as manual steps), apply tool permission settings, or configure branch protection.

### Tool compatibility

Your agent needs to load `AGENTS.md` and discover the installed skills. After installing, check discovery in a fresh session, especially if your repository already has tool-specific instructions.

| `--tools` value | What setup provides |
|---|---|
| `codex`, `opencode` | Uses `AGENTS.md` and `.agents/skills/`. |
| `claude` | Adds `CLAUDE.md` with `@AGENTS.md` and mirrors skills into `.claude/skills/`. |
| `cursor`, `copilot` | Mirrors skills into `.cursor/skills/` or `.github/skills/`. Check whether your editor needs project instructions enabled. |
| `gemini` | Configures Gemini CLI to load `AGENTS.md` in `.gemini/settings.json`. |
| `all` | Sets up all supported tool integrations. |

Setup prints manual steps when an existing bridge file needs changes. For Claude Code, use `@AGENTS.md` in the existing `CLAUDE.md` to import the rules.

### Upgrading

Run the newest kit with `--update`:

```sh
npx @bryanlollers/agent-kit@latest --check .              # installed vs available version, local changes, skill drift
npx @bryanlollers/agent-kit@latest --update --dry-run .   # preview
npx @bryanlollers/agent-kit@latest --update .             # upgrade
```

- Files still exactly as the kit installed them are replaced; files you changed are kept, with the new version beside them as `.kit.md` ([Installing](#installing)). Read [CHANGELOG.md](CHANGELOG.md) for what changed.
- Lite mode is kept (read from AGENTS.md), and so are the tools and hook recorded at install.
- Downgrades are refused.
- Installed before manifests existed? `--update` still works, but it can't tell kit files from your edits, so every file that differs is kept and gets a `.kit.md`. From then on the manifest exists.

### New project

The kit needs a git repository. If you're starting from an empty folder, or one that doesn't exist yet, `--init` creates both.

1. Run `npx @bryanlollers/agent-kit@latest` with the tools you use and `--hook`, adding `--init` if the folder isn't a git repository yet ([Installing](#installing)).
2. Review the result and make the commit yourself. In a new repository this is the first commit; the harness refuses to start until one exists, because it records progress against commits.
3. Start a session.
   - **Existing code:** ask the agent to profile the project ([Existing project](#existing-project)).
   - **Empty project:** there's nothing to detect yet. When a task first needs to know the stack or a convention, the agent asks, with a recommendation, and records your answer as `Confirmed`. You can also state your choices up front ("Python 3.13, FastAPI, PostgreSQL, pytest") and the agent records them.

   Either way, an incomplete PROJECT.md never blocks work. Review it when convenient: mark correct entries `Confirmed`, fix wrong ones, and add approved decisions.
4. Install the remaining hard backstops from [enforcement/](enforcement/README.md): tool permission settings and branch protection on your hosting platform (`--hook` covers the pre-push hook).

### Existing project

- **Install it anyway.** Setup keeps every existing file and writes the kit's version beside it as `.kit.md` to merge ([Installing](#installing)).
- **Already has an `AGENTS.md` or tool instruction file:** merge, don't overwrite. An agent can do the merge for you from `AGENTS.kit.md` if you authorize it, since AGENTS.md is a governing file. Keep the project's own rules in a clearly marked project section of `AGENTS.md`, below the kit's sections. Where they conflict, decide which wins and delete the other; don't leave both.
- **Profile it first.** Ask the agent to profile the project before the first real task. In an existing project it can detect much more: the stack from manifests, commands from scripts and CI, conventions from existing docs and git history. It fills PROJECT.md with each entry marked `Detected` and its source.
- **Already has contribution or release conventions** (a `CONTRIBUTING.md`, branch naming, changelog format): keep them. The kit's rules govern how agents work; the project's conventions govern what the output looks like. Profiling summarizes them in PROJECT.md §5 and links the full documents from §8.
- **Already has a task tracker:** keep `BACKLOG.md` for agent remediation work only, or replace it with a link to the tracker and keep the same ID, status and finding format there.
- **Existing code doesn't follow the standards:** that's expected. AGENTS.md §2 says non-compliant code is not a precedent; agents improve what they touch within scope and record the rest as findings, rather than rewriting the codebase.
- **Introduce it gradually if needed:** start with AGENTS.md and WORKFLOW.md, then add the skills with their rules and the harness once the team is used to the approval flow.

## Day-to-day usage

You drive the kit with short instructions. Each one is a separate approval; none implies the next ([What counts as approval](#what-counts-as-approval)).

| You say | The agent |
|---|---|
| "Profile the project" | Detects the stack, commands, structure and conventions from the repository and fills PROJECT.md, marking each entry `Detected` with its source and leaving what it can't detect as `Unknown`. Changes no code. In an empty project, it asks for your choices instead. |
| "Audit the payment module" | Analyzes and records findings in BACKLOG.md with IDs, severity and evidence. Changes no code. |
| "Start REVIEW-001" | Names the documents it read, implements the fix with the owning skill, runs the tests covering it, and marks the entry `Test-verified` (or `Statically remediated` if checks couldn't run, with the reason). |
| "Start REVIEW-001 to REVIEW-005" | Works through the five tasks in order without stopping between them: each gets its tier, review and covering tests as usual. It stops only for something the authorization doesn't cover (a commit, a push, a contract change you didn't approve, a blocker) and reports when the range is done. Authorization covers only the named IDs; a task found along the way is recorded, not started. |
| "Run the reviewer on REVIEW-001" | Reviews the diff read-only and gives a verdict. Reports `Implementation complete` only after a verdict with no blocking findings. |
| "What else is needed for completion?" | Lists what's left: tests to write, a full-suite run to authorize if wanted, your acceptance, commits. |
| "Run the full suite" | Runs the whole test suite and production build against the current source and reports each check. Needs your approval each time. |
| "Mark it as complete" | Records your acceptance next to the status. Only you can do this. |
| "Commit it" / "Push it" | Commits or pushes, once per instruction. A commit approval doesn't cover the push. |
| "Fix the typo in the login error message" | Uses the small-task-specialist skill if the change meets every small-task criterion (one layer, at most 3 files and about 50 lines, no contract or risk-area change): fixes it in one pass, reviews its own diff, runs the covering tests and reports. If the task turns out bigger, it stops and hands off to the owning specialist. |
| "Cut a release" | Uses the release-manager skill: agrees scope and version with you, prepares the release branch, and asks before each commit, push, merge, tag and release, checking the remote state before every one. |
| "Resume" (in a new session) | Follows the harness recovery steps: reads the state and checkpoint, checks them against git, and continues from the recorded next step. |

**A typical backlog cycle:** audit → authorize tasks → start each task (implement → review for its tier → tests covering the change) → (repeat for every task) → the agent offers a full-suite run and you choose to run it or skip → check manually → accept → commit → push. To defer all test runs until the end instead, say so; that overrides the per-task default ([Customizing](#customizing)).

**When the agent stops and asks,** it has reached an approval gate or a decision point ([Human in the loop](#human-in-the-loop)). Answer the specific question.

## Customizing

The kit has core rules that make it work and policies that suit one way of working. Change policies freely; change core rules only knowing what you lose.

**Core rules (keep these):**

- Restricted actions need explicit, named authorization (AGENTS.md §2–§3).
- Every rule has one owner, and consumers derive from it (AGENTS.md §4).
- Implemented, verified and accepted are reported separately, and unexecuted checks are never reported as passed (AGENTS.md §9, §11).
- Tests are never weakened to pass (AGENTS.md §9).
- Agents don't edit the governing files without approval (AGENTS.md §8).
- Scope stays within the request (AGENTS.md §7).

**Policies (adjust to your team):**

| Policy | Full mode (default) | Lite mode | Other common alternative |
|---|---|---|---|
| When tests run | After each task, the checks covering the change; the full suite when you authorize it (AGENTS.md §9) | Same | Defer all runs until the backlog is done; or adopt TDD |
| Reviewer verdict | Full-tier tasks, and Medium-tier tasks whose covering tests couldn't run; Small and Medium tasks otherwise use the agent's own diff review (WORKFLOW.md §8, Task tiers) | Agent's own diff review; reviewer on request or for high-risk changes | Required only for changes to several modules |
| Domain split | Four domain skills plus small-task specialist, reviewer and release manager, one at a time (WORKFLOW.md §8) | Optional; one agent may work across domains | Drop the skills for layers you don't have |
| Harness | Required except for small single-session tasks | Not used | Keep it for tasks that span sessions |
| Backlog | Used for all tracked work | Optional for single tasks | Link to your own tracker instead |
| Compatibility layers | None by default (AGENTS.md §6) | Same | Allowed for projects with production users or public APIs |
| Commit approvals | Each commit, push, merge and tag (AGENTS.md §3) | Same | A standing instruction, e.g. "commit after each accepted task" |
| Severity and evidence scales | Five levels each (WORKFLOW.md §3–§4) | Same | Keep as is; changing them breaks existing reports |

Edit the copied files in your project, not this kit. They are protected there too, so make the change yourself or authorize it explicitly.

### Lite mode

For small projects, solo work and short tasks, where the full process costs more than it protects. Choose it at install with `--lite`, or change `**Kit mode: full**` to `**Kit mode: lite**` at the top of AGENTS.md.

- **Relaxed:** no harness, skills and backlog optional, the agent's own diff review instead of a reviewer verdict (AGENTS.md §13).
- **Unchanged:** every approval gate (commits, pushes, merges, tags, releases, destructive operations, behavior and scope changes), single source of truth, scope, governing-file protection, never weakening tests, acceptance by you only, and honest reporting.
- **Still needs your approval:** running the full suite, anything touching real data, and switching modes. The agent suggests full mode when the project outgrows lite (several domains or contributors, tasks spanning sessions).

### Standards add-ons

The add-ons A1–A4 in the skills' `rules/BEST_PRACTICES.md` add rules for project types beyond web applications. They apply alongside the numbered sections, and a project uses every add-on that matches.

| Add-on | In | For | Key rules |
|---|---|---|---|
| A1 Libraries and SDKs | backend rules (frontend points to it for UI libraries) | Code other projects depend on | Explicit public surface, semantic versioning, deprecate before removing, minimal dependencies, no global side effects |
| A2 Command-line tools | backend rules | Programs run in terminals and scripts | Stable flags and exit codes, stdout for results and stderr for diagnostics, machine-readable output, safe defaults with `--dry-run` and `--yes` |
| A3 Data pipelines and batch jobs | backend rules | Scheduled or on-demand data processing | Idempotent re-runs, explicit run parameters, validation at the edges, atomic publishing, lineage, no production data in test environments |
| A4 Mobile apps | frontend rules (app) and backend rules (its APIs) | Store-released apps | Backward-compatible APIs for old app versions, offline handling, lifecycle and state restoration, secure storage, staged rollouts |

## Reference

### What's in the kit

The kit's files and where setup puts them in your project. This repository ships reference files with a `.template.md` suffix so agents do not auto-load them here. Setup installs the active files in your target repository.

| File | Installed as | What it's for |
|---|---|---|
| `templates/AGENTS.template.md` | `AGENTS.md` | The rules: priority, what needs approval, scope, reporting |
| `templates/WORKFLOW.template.md` | `WORKFLOW.md` | The process: task stages, evidence and severity scales, status terms, domain order |
| `templates/PROJECT.template.md` | `PROJECT.md` | Your project's facts: stack, commands, module ownership, conventions, approved decisions. Agents detect and fill it; you confirm entries when convenient |
| `templates/BACKLOG.template.md` | `BACKLOG.md` | Working register of tasks and review findings |
| `templates/VIOLATIONS.template.md` | `VIOLATIONS.md` | Where agents log their own confirmed rule violations |
| `skills/<name>/SKILL.template.md` | `.agents/skills/<name>/SKILL.md` | One skill per domain (domain rules, backend, frontend, docs), a small-task specialist, a reviewer, and a release manager |
| `skills/<name>/rules/BEST_PRACTICES.template.md` | `.agents/skills/<name>/rules/BEST_PRACTICES.md` | Each skill's engineering standards. Backend and frontend include add-ons for libraries, command-line tools, data pipelines and mobile apps; the reviewer reviews against the owning skill's rules |
| `templates/PRINCIPLES.template.md` | `.agents/rules/PRINCIPLES.md` | Principles shared by the code skills (domain rules, backend, frontend): conventions and general refactoring and testing rules |
| `harness/` | `.agents/harness/` | Session continuity: active-task state, checkpoints, recovery, optional script |
| `enforcement/` | Tool settings, `.githooks/`, your hosting platform | Hard backstops: tool permission settings, a git pre-push hook, branch protection guidance |
| `bin/agent-kit.js`, `setup.sh`, `setup.ps1` | Run, not copied | The `agent-kit` command runs setup, which installs everything above into the repository without overwriting your files, upgrades it later, and checks it ([Installing](#installing)) |
| `tests/`, `evals/` | Not copied | `tests/run.sh` tests the kit's scripts; `evals/` checks whether an agent actually follows the rules ([evals/README.md](evals/README.md)) |
| `GLOSSARY.md` | Not copied | Definitions of the terms used in these documents; repository documentation only, not in the npm package |
| `VERSION`, `CHANGELOG.md` | Not copied | The kit's version and what changed in each; the installed version is recorded in `.agents/kit-manifest` |

### Development practices

Citations like "shared principles §1" mean `.agents/rules/PRINCIPLES.md` §1; "backend rules §4" means `.agents/skills/backend-specialist/rules/BEST_PRACTICES.md` §4.

**Design**

- **Simplicity first:** KISS, YAGNI, and DRY without premature abstraction. Prefer framework-native features, then existing mechanisms, then a targeted change; add a new abstraction only for a concrete need (shared principles §1, WORKFLOW.md §2).
- **Single source of truth:** every rule, formula, constant and contract has one owner; everything else derives from it, and the client never recomputes server rules (AGENTS.md §4).
- **Root-cause fixes:** no hardcoded exceptions, suppressed errors, disabled validation, fallbacks or temporary workarounds (AGENTS.md §7).
- **No compatibility layers by default:** replace obsolete code and remove what it superseded; convert old stored values once with a migration instead of translating them at runtime (AGENTS.md §6).
- **Separation of concerns:** clear layers (entry point, validation, handler, use case, domain, persistence, response), each with what it owns and what it must not do; one write path for data with invariants (backend rules §3).

**Data and concurrency**

- **Server-side authority:** authorization, ownership scoping and business eligibility are enforced on the server; client checks are for usability only (backend rules §4).
- **Transactions and locking:** the use case owns the transaction, locks in a consistent order, rechecks state after locking, and publishes background work only after commit (backend rules §5).
- **Idempotency:** retried requests and duplicate job deliveries cannot apply twice (backend rules §5–§6).
- **Durable background work:** the database is the record, jobs are safe to run twice, and recovery uses the same code path (backend rules §6).
- **Reproducible results and snapshots:** calculations that must be repeatable take explicit inputs and never read the clock or I/O; long-running work freezes its inputs, and past results are never recomputed with current rules (domain-rules rules §4–§5).
- **Schema through migrations:** constraints and indexes in the database, reversible or explicitly irreversible migrations, never run against real data without approval (backend rules §5).

**Client**

- **Feature-based structure:** code grouped by feature, shared code that never depends on features, and one HTTP client (frontend rules §3).
- **Disciplined state and effects:** derive values instead of storing copies, keep effects for syncing with external systems, cancel stale requests, and let the server decide when timed work is complete (frontend rules §4).
- **Accessibility and UI integrity:** semantic markup, keyboard and focus support, no state shown by color alone, and no unrequested redesigns or controls (frontend rules §5, AGENTS.md §7).

**Change and quality**

- **Refactors separate from behavior changes:** a refactor must preserve inputs, outputs, errors, ordering and side effects; behavior changes are classified and approved on their own (shared principles §3 and each specialist's rules).
- **Understand before removing:** establish what code does and what depends on it before deleting it (WORKFLOW.md §2).
- **Behavior-focused tests:** deterministic seeds and a controlled clock, mocks only at external boundaries, edge cases around deadlines, and regression tests shown to fail without the fix (shared principles §4, WORKFLOW.md §2).
- **Tests are never bent to pass:** no weakened assertions, skipped tests or changed expectations without establishing that the test was wrong (AGENTS.md §9).
- **Evidence-based review:** findings cite source, use fixed evidence and severity scales, separate new defects from existing ones, and never present inference as proof (WORKFLOW.md §3–§5, reviewer skill).
- **Small, ordered, cross-domain changes:** one domain at a time, source before consumers, with written handoff notes between domains (WORKFLOW.md §8).
- **Honest reporting:** implemented, verified and accepted are reported separately, and unexecuted checks are never reported as passed (AGENTS.md §9, §11).

### Driven-design approaches

The kit borrows from several "-driven" approaches without requiring any of them in full.

| Approach | Applied | How the kit uses it |
|---|---|---|
| **Domain-Driven Design (DDD)** | Partly | A domain layer that owns business rules and is free of I/O (backend rules §3, domain-rules rules §3). Independent domains are never merged because their code looks alike, which keeps bounded contexts apart (AGENTS.md §4). Locking starts at the aggregate root, and invariants change only through it (backend rules §5). Use cases act as application services. Docs keep terminology consistent with the code, a light form of ubiquitous language. Not included: entity / value-object modeling, domain events, context maps or event storming. |
| **Contract-driven development** | Yes | The backend writes an API contract note (method, path, fields, types, status and error codes, idempotency) before the frontend starts, and the frontend never guesses response fields (WORKFLOW.md §8). Client types stay aligned with server responses (backend rules §7, frontend rules §6). |
| **Data-driven configuration** | Yes | Formulas, thresholds and reference data live in one definition; stored copies and seed data are generated from it, never duplicated (domain-rules rules §3). |
| **Evidence-driven review** | Yes | Every finding cites source and carries an evidence label (Confirmed, Observed, Inferred, Potential risk, Unverified) and a severity, separately (WORKFLOW.md §3–§5). |
| **Test-Driven Development (TDD)** | No | Tests are written in scope, but the kit does not require writing them first, and runs them after each task rather than before the code (AGENTS.md §9). The closest practice: a new regression test should be shown to fail without the fix (WORKFLOW.md §2). A project can adopt TDD on top. |
| **Behavior-Driven Development (BDD)** | No | Tests focus on observable behavior (shared principles §4), but there are no Given/When/Then specifications or shared scenarios with stakeholders. |
| **Event-driven architecture** | Partly | Background jobs are triggered by state changes, published after commit and safe to deliver twice (backend rules §5–§6). The kit does not prescribe event sourcing, a message bus or domain events. |
| **Human-in-the-loop (HITL)** | Yes | Approval gates and decision points throughout the workflow; only you accept work or approve outward-facing actions ([Human in the loop](#human-in-the-loop)). |

### So what is this approach?

None of the approaches above describes the kit on its own. Taken together, it is best described as **governed, human-in-the-loop agent development**: AI agents do the engineering work, inside written rules, under your authority, and with evidence for every claim.

It rests on four ideas, each borrowed from the approaches above and adapted for agents:

| Idea | What it means here | Comes from |
|---|---|---|
| **Governance** | Agents work under explicit rules (AGENTS.md, WORKFLOW.md, each skill's `rules/`) that state what they may do, in what order, and to what standard. The rules are versioned and protected like code | Policy-driven engineering, coding standards |
| **Human authority** | Agents do the routine work on their own; you keep every decision that changes behavior, scope, data or anything outside the repository, and only you accept work | Human-in-the-loop |
| **Evidence over assertion** | Nothing is "done" or "passing" because an agent says so: findings cite source, checks are reported as run or not run, and implemented, verified and accepted stay separate | Evidence-driven review, TDD's regression-test discipline |
| **Ownership** | Every rule, formula and contract has one owner; work moves between domains in a fixed order with written handoffs | DDD, contract-driven development |

What makes it different from the approaches it borrows from is the target. DDD, TDD and the others tell people how to design and build software. This kit tells an AI agent how to behave while it does that work: when to stop, what to ask, what not to touch, and how to report. The engineering practices live in the skills; the kit's own contribution is the governance around them.

In one line: **the agent does the work, the rules define how, git and the checks hold the evidence, and you hold the authority.**
