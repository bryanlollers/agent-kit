# Agent Kit

Agent Kit installs project rules, specialist skills, and a task workflow for AI coding assistants. Use it to keep changes within scope, verify them with evidence, and reserve changes to approved behavior, publishing, and other restricted actions for your approval.

[Quick start](#quick-start) | [Full and Lite modes](#full-and-lite-modes) | [Day-to-day usage](#day-to-day-usage) | [Tool compatibility](#tool-compatibility) | [Upgrading](#upgrading) | [Reference](#reference)

## Quick start

You need Node.js 18 or later, npm, and Git. From the root of your project, preview the install and then run it:

```sh
npx @bryanlollers/agent-kit@latest --tools codex --dry-run
npx @bryanlollers/agent-kit@latest --tools codex
```

1. Review the result with `git status` and `git diff`. If setup placed a `.kit.md` next to a file, merge the parts you want into your existing file.
2. For a new repository, make the initial commit yourself before using the Full-mode harness. The installer never commits.
3. Start a fresh agent session and ask which rules and skills it loaded. Give it a first task. The agent profiles your project in `PROJECT.md`; add approved decisions and business rules that it cannot infer from source.

Use `--init` to create a Git repository and pass a target path as the last argument to install there:

```sh
npx @bryanlollers/agent-kit@latest --init --tools codex path/to/project
```

The installer adds Markdown files and tool integration files. Your project can use any language and does not need a `package.json`.

## Full and Lite modes

| | Full (default) | Lite |
|---|---|---|
| Specialists | Owning skills work in dependency order | Skills are optional |
| Review | Independent verdict for Full-tier work and Medium-tier work whose task tests could not run | The agent reviews its own diff. Use the reviewer on request or for high-risk changes |
| Checkpoints | Required for Full-tier work; used for smaller work when it spans sessions | Record the next step in the backlog when work spans sessions |

Both modes keep the same approval gates, backlog, test requirements, and reporting rules. Use `--lite` at install time or change the `Kit mode` setting in `AGENTS.md` yourself. Full mode suits projects with several domains or contributors, or work that routinely spans sessions.

## Day-to-day usage

| Ask the agent | What happens |
|---|---|
| "Fix the typo on the settings page." | If the change qualifies as Small, the agent makes the targeted edit, reviews its diff, and runs the covering checks. |
| "Review the export flow for correctness." | The read-only reviewer traces the flow and records findings with evidence and severity. |
| "Start REVIEW-001." | The named finding is authorized for remediation within its scope. |
| "Resume the active task." | In Full mode, the agent checks the task and its checkpoint against Git before continuing. |

### Task flow

- **Size the task.** Small, Medium, and Full tiers determine who works on the task, the review depth, and which checks run. The agent records tasks and findings in `BACKLOG.md` and splits larger work by dependency.
- **Follow the Task Lifecycle.** The task moves through DEFINE, PLAN, BUILD, VERIFY, and REVIEW. Each skill uses its own **Work Procedure** for the work it owns. A Backend API change, for example, hands a verified contract to Frontend before dependent work starts.
- **Read selectively.** The agent reads the governing sections relevant to the task and widens that read if scope, risk, or ownership changes. Best Practices files include a `Read when` table for finding the relevant sections and add-ons.
- **Verify and close.** Passing a task's tests and covering checks makes it `Test-verified`. Once all authorized tasks reach that status, a batch with Medium or Full work also needs the full suite, production build, and other whole-project checks before its entries are removed. An all-Small batch closes after per-task verification.

### Human in the loop

Routine work and isolated checks run within the authorized scope. You name restricted actions such as commits, pushes, merges, tags, releases, deployments, and real-data operations. Changes to approved behavior, business rules, architecture, scope, or governing files also need explicit approval.

The agent pauses affected work for Critical failures or risks, conflicting rules, possible user changes in the working tree, or a failure that would require changing approved behavior or weakening a test. It reports checks it could not run and records its own confirmed rule breaches in `VIOLATIONS.md`.

The kit provides written instructions. Enforcement depends on the agent following them, the tool's permissions, and your repository protections.

## Tool compatibility

| `--tools` value | What setup provides |
|---|---|
| `codex`, `opencode` | Uses `AGENTS.md` and `.agents/skills/` directly. |
| `claude` | Adds `CLAUDE.md` with `@AGENTS.md` and mirrors skills into `.claude/skills/`. |
| `cursor`, `copilot` | Mirrors skills into `.cursor/skills/` or `.github/skills/`. Check whether your editor needs project instructions enabled. |
| `gemini` | Configures Gemini CLI to load `AGENTS.md` through `.gemini/settings.json`. |
| `all` | Sets up all supported integrations. |

Pass a comma-separated list for multiple tools. Setup reports manual steps when an existing integration file needs changes. Edit skills in `.agents/skills/`, then rerun setup at the installed version to refresh unedited copies.

## Upgrading

```sh
npx @bryanlollers/agent-kit@latest --check
npx @bryanlollers/agent-kit@latest --update --dry-run
npx @bryanlollers/agent-kit@latest --update
```

- `--check` reports the installed version, local changes, and skill-copy drift.
- `--update` replaces files that still match the install manifest. It keeps edited files and writes new versions beside them as `.kit.md` for you to merge. Without a manifest, differing files are kept for manual review.
- Setup preserves existing `BACKLOG.md`, `VIOLATIONS.md`, and `PROJECT.md`. The installed tools and Lite mode carry forward unless you change them.
- Keep `.agents/kit-manifest` in version control. Use a pinned package version for repeatable installs. See [CHANGELOG.md](CHANGELOG.md) for version changes.

## Reference

### What's in the kit

| Installed path | Purpose |
|---|---|
| `AGENTS.md` | Required reading, approval boundaries, scope, testing, and reporting |
| `PROJECT.md` | Stack, commands, conventions, ownership, and approved decisions |
| `BACKLOG.md`, `VIOLATIONS.md` | Outstanding tasks and findings, and the agent's confirmed rule breaches. Both stay local by default |
| `.agents/rules/WORKFLOW.md` | Task Lifecycle, backlog intake, and task tiers |
| `.agents/rules/PRINCIPLES.md` | Shared engineering and testing principles |
| `.agents/skills/<name>/` | Work Procedure in `SKILL.md` and engineering standards in `rules/BEST_PRACTICES.md` |
| `.agents/harness/` | Full-mode checkpoints and [session recovery](harness/README.md) |

The domain skills cover Domain Rules, Backend, Frontend, DevOps, and Docs. Small Task handles low-risk edits, Reviewer provides independent review, and Release Manager guides approval-gated releases.

### Standards add-ons

| Project type | Rules |
|---|---|
| Libraries and SDKs | [Backend A1](skills/backend-specialist/rules/BEST_PRACTICES.template.md#a1-libraries-and-sdks) |
| Command-line tools | [Backend A2](skills/backend-specialist/rules/BEST_PRACTICES.template.md#a2-command-line-tools) |
| Data pipelines and batch jobs | [Backend A3](skills/backend-specialist/rules/BEST_PRACTICES.template.md#a3-data-pipelines-and-batch-jobs) |
| Mobile apps | [Frontend A4](skills/frontend-specialist/rules/BEST_PRACTICES.template.md#a4-mobile-apps) and [Backend A4](skills/backend-specialist/rules/BEST_PRACTICES.template.md#a4-backends-for-mobile-apps) |

Each matching add-on applies alongside the numbered rules. For other project types, start with the shared workflow and principles and add standards for the project.

Run `npx @bryanlollers/agent-kit@latest --help` for the full option list, including `--branch NAME` with `--init`. From a checkout of this repository, use `node bin/agent-kit.js [options] [target-repo]`.

[Glossary](GLOSSARY.md) | [Changelog](CHANGELOG.md) | [MIT License](LICENSE)
