# Agent Kit

Agent Kit is a toolbox for your coding agent. It equips one agent to plan changes, diagnose failures, write tests, implement fixes, tune performance, harden security, review code, and manage the repository and releases. The agent picks the skill that fits its next action and keeps the same task context as it works.

Install it in a Git repository to give the agent universal instructions, lifecycle orchestration, and independent specialist skills.

[Quick start](#quick-start) | [The toolbox](#the-toolbox) | [Day-to-day usage](#day-to-day-usage) | [Backlog tracking](#backlog-tracking) | [Tool compatibility](#tool-compatibility) | [Upgrading](#upgrading) | [Reference](#reference)

## Quick start

You need Node.js 18 or later, npm, and Git. From the root of your project, preview the install and then run it:

```sh
npx @bryanlollers/agent-kit@latest --tools codex --dry-run
npx @bryanlollers/agent-kit@latest --tools codex
```

1. Review the installed files with `git status` and `git diff`.
2. Start a fresh agent session and give it an outcome. Include decisions or constraints the agent cannot infer from project evidence.

Use `--init` to create a Git repository and pass a target path as the last argument to install there:

```sh
npx @bryanlollers/agent-kit@latest --init --tools codex path/to/project
```

The installer adds Markdown files and tool integration files. Your project can use any language and does not need a `package.json`.

## The toolbox

Give the agent the outcome you want or name a skill directly. Each skill describes when to use it and the Best Practices for its work. **Skill Master** establishes the initial route. Each invoked skill performs and reports its own work. The agent invokes the next applicable skill directly when the route is clear, returning to Skill Master when routing or completion is uncertain. The skill that fulfills the request gives the final response once every applicable gate is met.

| Work | Skills |
|---|---|
| Initial routing, uncertain routing and completion standards | [Skill Master](skills/skill-master/SKILL.md) |
| Planning | [Planning and Task Breakdown](skills/planning-and-task-breakdown/SKILL.md) |
| Requirements, tooling and project profiles | [Specifications and Requirements](skills/specifications-and-requirements/SKILL.md) |
| Failure fixes, tests and verification evidence | [Debugging and Diagnostics](skills/debugging-and-diagnostics/SKILL.md), [Test and Prove](skills/test-and-prove/SKILL.md) |
| Application code and business rules | [Backend Engineering](skills/backend-engineering/SKILL.md), [Frontend UI Engineering](skills/frontend-ui-engineering/SKILL.md) |
| Shared API contracts and third-party integrations | [API and Integration](skills/api-and-integration/SKILL.md) |
| Performance and security | [Performance and Optimization](skills/performance-and-optimization/SKILL.md), [Security and Hardening](skills/security-and-hardening/SKILL.md) |
| Setup, configuration, documentation and decision records | [DevOps and Configuration](skills/devops-and-configuration/SKILL.md), [Documentation and ADRs](skills/documentation-and-adrs/SKILL.md) |
| Separate review and shared verification | [Code Review and Quality](skills/code-review-and-quality/SKILL.md), [Architecture Review](skills/architecture-review/SKILL.md) |
| Questions about the project | [Question and Answer](skills/question-and-answer/SKILL.md) |
| Repository operations, releases and deployments | [Repository and Release](skills/repository-and-release/SKILL.md) |
| Persistent task records, when backlog tracking is enabled | [Backlog Management](skills/backlog-management/SKILL.md) |

## Day-to-day usage

| Ask the agent | How it uses the toolbox |
|---|---|
| "Build a CRM using React and Laravel, with MySQL in Docker." | **Planning and Task Breakdown** maps the features the request implies, including accounts, setup and each resource, with their build order and an out-of-scope list. **DevOps and Configuration** sets up the project, containers and CI first; then the REST API contract and authentication; then each resource end to end. Defaults the request leaves open are recorded as assumptions. |
| "Fix the typo on the settings page." | The agent makes the targeted edit, runs the applicable checks and obtains the required review. |
| "Review the export flow for correctness." | **Code Review and Quality** reports its verdict and evidence-backed findings. |
| "Find out why export sometimes stays queued." | **Debugging and Diagnostics** reproduces the symptom, names the root cause, applies the minimal fix and reruns the reproduction, or records what evidence is still missing. |
| "Add a regression test for the export bug." | **Test and Prove** writes the test ahead of the fix and records its expected failure. |
| "The cart page is slow." | **Performance and Optimization** measures a baseline, optimizes the measured bottleneck and measures again. |
| "Check the login flow for security issues." | **Security and Hardening** records evidence-backed findings. Authorized fixes go through the owning skill and return to security review. |
| "Resume the CSV export change." | Skill Master re-establishes scope and progress from the request, source and available evidence before routing the next action. With backlog tracking enabled, **Backlog Management** first identifies the recorded task; with a checkpoint, it reconciles the recorded state against Git before work continues. |

### Task flow

Each project request moves through DEFINE → PLAN → BUILD → VERIFY → REVIEW → FINALIZE in order. Skill Master defines the phases and their gates, and each skill satisfies the applicable gates before work advances, including on direct handoffs. For a direct change, the plan can be a brief approach and covering check.

```mermaid
flowchart TD
    A[Request] --> B[Skill Master: scope and initial route]
    B --> C[Specialist skill acts and reports]
    C --> D{Request fulfilled and every gate met?}
    D -- Yes --> E[Final response]
    D -- No --> F{Next skill and prerequisites clear?}
    F -- Yes --> C
    F -- No --> B
    C -. Blocked or needs approval .-> G[Report blocker and return point]
```

Skills run one at a time: each finishes and reports before the next is invoked. Work moves through the phases in order, and each phase's gates are met before advancing:

```mermaid
flowchart LR
    DEFINE --> PLAN --> BUILD --> VERIFY --> REVIEW --> FINALIZE
```

For example, a background CSV export might use **Planning and Task Breakdown** to order the server and client work. **Backend Engineering** and **Frontend UI Engineering** implement their respective responsibilities with covering checks. Each skill reports its outcome and passes the necessary evidence to the next applicable skill. Prerequisites and applicable checks must be satisfied before dependent work starts.

**Code Review and Quality** reports the engineering verdict and check evidence separately. Every final response meets Skill Master's completion criteria: current evidence, required reviews and no outstanding checks or blockers. **Skill Master** assesses completion when it is uncertain. Specialists can also perform their own responsibilities with the necessary inputs in the current request.

### Approvals

The request authorizes the work it names. Remediating a recorded finding, changing approved behavior or architecture, and expanding scope require authorization. Commits, pushes, merges, tags, releases, deployments, and operations against real services or data have explicit approval gates. The kit provides written instructions. Tool permissions and repository protections govern what actions can run.

## Project profile

At the start of every request the agent reads `.agent-docs/PROJECT.md`: the project's stack, tools, commands, directory structure and conventions. When the file is missing, **Specifications and Requirements** creates it from the project's manifests, configuration and source. It is refreshed only when current evidence contradicts it.

Setup adds `/.agent-docs/` to `.gitignore`, so each working copy keeps its own profile. The profile is context, not permission. When it and the source disagree, the source wins.

## Backlog tracking

Every installation includes **Backlog Management**, but tracking is optional for each project. It is enabled only while `BACKLOG.md` exists directly in the project root.

```sh
npx @bryanlollers/agent-kit@latest --backlog --dry-run
npx @bryanlollers/agent-kit@latest --backlog
```

`--backlog` creates `BACKLOG.md` in the root of an existing Git repository and adds `/.backlog/checkpoints/` to `.gitignore`. It does not install or update skills, governing files, the manifest or tool integrations. It accepts only `--dry-run` and a target path.

| Action | Result |
|---|---|
| Enable | Run `--backlog`. An existing `BACKLOG.md` is preserved unchanged; the checkpoint ignore entry is added if missing. |
| Disable | Move `BACKLOG.md` outside the project root. Records are kept; deletion is not required. |
| Re-enable | Restore the file to the project root as `BACKLOG.md`. |

> **Your records are safe.** Setup never creates, overwrites, migrates or restores a backlog. Default installs and `--update` leave existing backlog records byte-for-byte unchanged, and restore the checkpoint ignore entry while `BACKLOG.md` exists.

The agent does not search for a moved backlog.

With tracking enabled, the agent registers or identifies a task before tracked work, such as changes and actionable investigations, updates it when work is blocked, and reconciles and closes it before the final response. Questions and backlog queries are not registered. Specialists do not depend on backlog records.

```mermaid
flowchart TD
    A[Request] --> B[Skill Master: scope and initial route]
    B --> C[Backlog Management: register the task, or recover it from its checkpoint]
    C --> D[Specialist skill acts and reports]
    D --> E{Blocked?}
    E -- Yes --> F[Backlog Management: record the blocker in the record and checkpoint]
    F --> H
    E -- No --> G{Request fulfilled and every gate met?}
    G -- No --> D
    G -- Yes --> I[Backlog Management: close the task and remove its checkpoint]
    I --> H[Final response]
```

The lifecycle, verification, review and completion requirements are the same with or without a backlog. A backlog records evidence; closing a task never replaces them. Tasks have a stable ID and one of five statuses: Pending, In progress, Blocked, Completed or Cancelled.

### Checkpoint recovery

While a task is In progress or Blocked, **Backlog Management** keeps a local checkpoint at `.backlog/checkpoints/<task ID>.md`, written when the task starts and updated when it becomes Blocked. If a session is interrupted or closed early, the next session reconciles the checkpoint against Git, treats work already present as done, and routes the next action from the reconciled state. Checkpoints are Git-ignored and removed when the task closes.

> **Checkpoints are evidence, not permission.** A checkpoint never grants authorization. When a checkpoint and the repository disagree, the repository wins.

## Tool compatibility

| `--tools` value | What setup provides |
|---|---|
| `codex`, `opencode` | Uses `AGENTS.md` and `.agents/skills/` directly. |
| `claude` | Adds `CLAUDE.md` with `@AGENTS.md` and mirrors skills into `.claude/skills/`. |
| `cursor`, `copilot` | Mirrors skills into `.cursor/skills/` or `.github/skills/`. Check whether your editor needs project instructions enabled. |
| `gemini` | Configures Gemini CLI to load `AGENTS.md` through `.gemini/settings.json`. |
| `all` | Sets up all supported integrations. |

Pass a comma-separated list for multiple tools. Setup installs each skill's `SKILL.md` and `references/BEST_PRACTICES.md` in `.agents/skills/` and refreshes the selected tool mirrors. It reports manual steps when an existing integration file needs changes.

> **Edit skills in `.agents/skills/` only.** Setup refreshes the tool mirrors, such as `.claude/skills/`, from that folder. A mirror edited by hand stops the next update until you move it aside or approve its replacement.

If an existing Claude or Gemini entry point is incompatible, setup reports what to change and stops before writing. Correct the existing file and retry. Setup preserves its other settings.

## Upgrading

```sh
npx @bryanlollers/agent-kit@latest --check
npx @bryanlollers/agent-kit@latest --update --dry-run
npx @bryanlollers/agent-kit@latest --update
```

- `--check` reports missing or modified managed files, mirror drift, incompatible tool bridges, and obsolete or unexpected instructions. When the installed version matches the running kit, it also flags managed instructions that match the manifest but differ from the kit's contents. Run `--update --dry-run` to preview refreshing those files and their tool copies. Unrelated custom skills are outside the check.
- For a current-version installation, `--check` verifies that Git ignores the project profile and, when `BACKLOG.md` exists, the recovery checkpoint folder. It reports missing entries, overridden ignore rules, and tracked content. Use `--update --dry-run` to preview restoring `/.agent-docs/` or `--backlog --dry-run` for `/.backlog/checkpoints/`. Resolve overrides and tracked content manually.
- Setup validates inventory, manifest and destinations before writing, and refuses to downgrade a newer install. Use `--dry-run` to preview writes, retirements and conflicts.
- Keep your project rules and references under `## 10. Project-Specific Rules` in `AGENTS.md`. Upgrades preserve everything below that heading byte for byte. The manifest tracks the kit-managed portion through the heading.
- Setup stops before writing when proposed changes would replace differing unmanaged or locally modified kit-controlled content. Move the file aside, merge the guidance, or explicitly authorize replacement with `--replace-unmanaged PATH`, using the reported repository-relative path. Identical contents can be recorded as managed without rewriting.
- If the manifest is invalid, restore a known-good copy from Git or a backup and retry. The installer preserves the existing files and mirrors while ownership is uncertain.
- Upgrading from 1.5.2 preserves project records, including `BACKLOG.md`, existing harness state and Git ignore settings. Legacy backlogs are not migrated. Setup installs the current Backlog Management skill and retires obsolete instructions, including legacy Backlog Management files and their mirrors, only when the manifest hash matches and Git reports no local changes to those files.
- Setup preserves obsolete files with unclear ownership or local changes, reports the paths and exits nonzero. Review and move those files outside active instruction paths, then rerun setup and `--check`. Existing project records may still link to retired instructions.
- Omitting `--tools` keeps the saved selection. When the selection changes, setup applies the same retirement checks to deselected skill mirrors. Existing tool bridge files and custom skills stay in place.
- Keep `.agents/kit-manifest` in version control. Use a pinned package version for repeatable installs. See [CHANGELOG.md](CHANGELOG.md) for version changes.

## Reference

### What's in the kit

| Installed path | Purpose |
|---|---|
| `AGENTS.md` | Required reading and the project profile, approval boundaries, scope, testing, skills, reporting, core behaviors, backlog management and project-specific rules |
| `.agents/skills/skill-master/` | Skill mapping, lifecycle gates and completion standards |
| `.agents/skills/<name>/` | Skill selection and Process in `SKILL.md`, and standards in `references/BEST_PRACTICES.md` |
| `.agents/kit-manifest` | Installed version, tool selection and hashes of kit-managed content |
| `BACKLOG.md` | Optional task records, created only by `--backlog` |
| `.backlog/checkpoints/` | Local, Git-ignored recovery checkpoints, used only when backlog tracking is on |
| `.agent-docs/PROJECT.md` | Local, Git-ignored project profile, created and refreshed by the agent |

### Standards add-ons

| Project type | Rules |
|---|---|
| Libraries and SDKs | [Backend A1](skills/backend-engineering/references/BEST_PRACTICES.md#a1-libraries-and-sdks) |
| Command-line tools | [Backend A2](skills/backend-engineering/references/BEST_PRACTICES.md#a2-command-line-tools) |
| Data pipelines and batch jobs | [Backend A3](skills/backend-engineering/references/BEST_PRACTICES.md#a3-data-pipelines-and-batch-jobs) |
| Mobile apps | [Frontend A4](skills/frontend-ui-engineering/references/BEST_PRACTICES.md#a4-mobile-apps) and [Backend A4](skills/backend-engineering/references/BEST_PRACTICES.md#a4-backends-for-mobile-apps) |

Each matching add-on applies alongside the numbered rules. For other project types, start with the applicable skill standards.

Run `npx @bryanlollers/agent-kit@latest --help` for the full option list, including `--branch NAME` with `--init`. From a checkout of this repository, use `node bin/agent-kit.js [options] [target-repo]`.

[Glossary](GLOSSARY.md) | [Changelog](CHANGELOG.md) | [MIT License](LICENSE)
