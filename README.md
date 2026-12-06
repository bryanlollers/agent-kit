# Agent Kit

Agent Kit is a toolbox for your coding agent. It equips one agent to plan changes, diagnose failures, write tests, implement fixes, tune performance, harden security, review code, and manage the repository and releases. The agent picks the skill that fits its next action and keeps the same task context as it works.

Install it in a Git repository to give the agent project rules, a backlog for tracking work and evidence, and a harness for resuming across sessions.

[Quick start](#quick-start) | [The toolbox](#the-toolbox) | [Checkpoints](#checkpoints) | [Day-to-day usage](#day-to-day-usage) | [Tool compatibility](#tool-compatibility) | [Upgrading](#upgrading) | [Reference](#reference)

## Quick start

You need Node.js 18 or later, npm, and Git. From the root of your project, preview the install and then run it:

```sh
npx @bryanlollers/agent-kit@latest --tools codex --dry-run
npx @bryanlollers/agent-kit@latest --tools codex
```

1. Review the installed files with `git status` and `git diff`.
2. Make the initial commit before using the harness in a new repository. The installer leaves commits to you.
3. Start a fresh agent session and give it a task. Use `PROJECT.md` for the project's stack, commands and conventions. Record approved decisions and business rules the agent cannot infer from source.

Use `--init` to create a Git repository and pass a target path as the last argument to install there:

```sh
npx @bryanlollers/agent-kit@latest --init --tools codex path/to/project
```

The installer adds Markdown files and tool integration files. Your project can use any language and does not need a `package.json`.

## The toolbox

Give the agent the outcome you want or name a skill directly. Each skill describes when to use it, the lifecycle stages it loads in, and the Best Practices for that work. **Skill Master** loads at the start of every request. Its Quick Reference lists candidate skills by stage. Skill Master checks each candidate against its selection criteria and reads the references needed for the current action.

| Work | Skills |
|---|---|
| Routing requests and handing over between skills | [Skill Master](skills/skill-master/SKILL.template.md) |
| Intake, readiness and closure | [Backlog Management](skills/backlog-management/SKILL.template.md) |
| Planning | [Planning and Task Breakdown](skills/planning-and-task-breakdown/SKILL.template.md) |
| Requirements, tooling and project profiles | [Specifications and Requirements](skills/specifications-and-requirements/SKILL.template.md) |
| Failure investigation and tests as deliverables | [Debugging and Diagnostics](skills/debugging-and-diagnostics/SKILL.template.md), [Test Driven](skills/test-driven/SKILL.template.md) |
| Application code and business rules | [Backend Engineering](skills/backend-engineering/SKILL.template.md), [Frontend UI Engineering](skills/frontend-ui-engineering/SKILL.template.md) |
| Shared API contracts and third-party integrations | [API and Integration](skills/api-and-integration/SKILL.template.md) |
| Performance and security | [Performance and Optimization](skills/performance-and-optimization/SKILL.template.md), [Security and Hardening](skills/security-and-hardening/SKILL.template.md) |
| Setup, configuration and documentation | [DevOps and Configuration](skills/devops-and-configuration/SKILL.template.md), [Documentation and Comments](skills/documentation-and-comments/SKILL.template.md) |
| Separate review and shared verification | [Code Review and Quality](skills/code-review-and-quality/SKILL.template.md) |
| Questions about the project | [Question and Answer](skills/question-and-answer/SKILL.template.md) |
| Repository operations, releases and deployments | [Repository and Release](skills/repository-and-release/SKILL.template.md) |

## Checkpoints

The harness records how to resume a task and checks the saved context against Git. Checkpoint requirements depend on the work and its need for recovery or handoff. See the [harness instructions](harness/README.md).

## Day-to-day usage

| Ask the agent | How it uses the toolbox |
|---|---|
| "Build a CRM using React and Laravel, with MySQL in Docker." | **Planning and Task Breakdown** maps the features the request implies, including accounts, setup and each resource, with their build order and an out-of-scope list. **DevOps and Configuration** sets up the project, containers and CI first; then the REST API contract and authentication; then each resource end to end. Defaults the request leaves open are recorded as assumptions. |
| "Fix the typo on the settings page." | If the change qualifies as Small, the agent makes the targeted edit, reviews its diff, and runs the covering checks. |
| "Review the export flow for correctness." | **Code Review and Quality** records evidence-backed findings as `REVIEW-NNN` entries. |
| "Find out why export sometimes stays queued." | **Debugging and Diagnostics** reproduces the symptom and traces it to a cause or records what evidence is still missing. |
| "Add a regression test for the export bug." | **Test Driven** writes the test ahead of the fix and records its expected failure. |
| "The cart page is slow." | **Performance and Optimization** measures a baseline, optimizes the measured bottleneck and measures again. |
| "Check the login flow for security issues." | **Security and Hardening** records evidence-backed findings. Authorized fixes follow the workflow loop and return to security review. |
| "What’s ready to start?" | The agent uses **Backlog Management** to check prerequisites, authorization, blockers and session claims. The register review is read-only. |
| "Start TASK-012." | The agent checks readiness using **Backlog Management**, then continues with the applicable skill under the same task ID or reports what blocks it. |
| "Start REVIEW-001." | The named finding is authorized for remediation within its scope. |
| "Resume the active task." | The agent checks the task and its checkpoint against Git before continuing. |

### Task flow

Follow the task lifecycle in TASK_LIFECYCLE.md section 1, from DEFINE through FINALIZE.

The agent records requested work as `TASK-NNN` and review findings as `REVIEW-NNN`. Each task record carries its scope, authorization, stage, next action and verification evidence. The task scope and evidence determine planning, checks, review and checkpoints. Changing skills keeps the same task ID. Split work into separate entries when the outcomes need separate acceptance or tracking.

For example, a background CSV export might use **Planning and Task Breakdown** to order the server and client work. **Skill Master** then routes each piece: **Backend Engineering** and **Frontend UI Engineering** implement them in turn with their tests, slicing work that is too large to verify in one step, and each slice passes its checks before dependent work starts. The agent loads one skill at a time and carries the recorded evidence forward.

Passing task checks records `Test-verified`. Code Review and Quality decides whether the entry also requires the full test suite, production build and other whole-project checks. One run can cover multiple ready entries when the tested source includes their changes and prerequisites. Eligible entries close once their checks, review and dependencies are satisfied and they meet the definition of done in TASK_LIFECYCLE.md section 1. The final report includes completed work and any outstanding checks or blockers.

### Approvals

The request authorizes the work it names. Remediating a recorded finding, changing approved behavior or architecture, and expanding scope require authorization. Commits, pushes, merges, tags, releases, deployments, and operations against real services or data have explicit approval gates. The kit provides written instructions. Tool permissions and repository protections govern what actions can run.

## Tool compatibility

| `--tools` value | What setup provides |
|---|---|
| `codex`, `opencode` | Uses `AGENTS.md` and `.agents/skills/` directly. |
| `claude` | Adds `CLAUDE.md` with `@AGENTS.md` and mirrors skills into `.claude/skills/`. |
| `cursor`, `copilot` | Mirrors skills into `.cursor/skills/` or `.github/skills/`. Check whether your editor needs project instructions enabled. |
| `gemini` | Configures Gemini CLI to load `AGENTS.md` through `.gemini/settings.json`. |
| `all` | Sets up all supported integrations. |

Pass a comma-separated list for multiple tools. Setup installs each skill's `SKILL.md` and `references/` in `.agents/skills/` and refreshes the selected tool mirrors. It reports manual steps when an existing integration file needs changes.

If an existing Claude or Gemini entry point is incompatible, setup reports what to change and stops before writing. Correct the existing file and retry. Setup preserves its other settings.

## Upgrading

```sh
npx @bryanlollers/agent-kit@latest --check
npx @bryanlollers/agent-kit@latest --update --dry-run
npx @bryanlollers/agent-kit@latest --update
```

- `--check` reports the installed version and returns a nonzero status when required files are missing, kit-managed instructions differ from their installed hashes, mirrors drift, or a selected tool bridge needs attention. It also flags unexpected instruction entry points in kit skill directories. Retired paths and unrelated custom skills are excluded from that check.
- Setup and `--update` replace manifest-managed instructions, including local edits. Before writing, setup validates the package inventory, the manifest, and the planned destinations. Setup refuses to downgrade a newer install. Use `--dry-run` to preview replacements and ownership conflicts.
- Setup preserves a differing, unmanaged `AGENTS.md` or other governing file and stops. Move the file aside or explicitly approve each replacement with `--replace-unmanaged PATH`, using the repository-relative path shown. Identical files can be recorded as managed without rewriting them, including on retry after an interrupted install.
- If the manifest is invalid, restore a known-good copy from Git or a backup and retry. The installer preserves the existing files and mirrors while ownership is uncertain.
- Setup archives an unversioned backlog as `BACKLOG.OLD.md` and creates a fresh `BACKLOG.md` with its schema and package versions. Use **Backlog Management** to log recoverable entries in **Recovered backlog entries for review**, then approve the entries you want to carry forward. If an existing archive contains different work, setup keeps both files and reports the collision.
- Setup preserves edits to a backlog with kit version metadata and to `VIOLATIONS.md` and `PROJECT.md`. Update older entries as you work on them, keeping their IDs, UUIDs, approvals and evidence. Use the installed AGENTS.md and TASK_LIFECYCLE.md if older backlog instructions conflict. Omitting `--tools` keeps the saved selection on reinstall or upgrade. An explicit selection controls which mirrors setup refreshes. Existing files for deselected tools remain on disk.
- Setup ignores `BACKLOG.md` by default. To share the backlog through Git, remove its ignore rule and stage the file. Setup and updates respect that choice once Git tracks the file.
- Setup refreshes recognized stock backlog guidance and entry examples while preserving task entries. If setup flags customized guidance or examples, merge the relevant changes from the [backlog template](templates/BACKLOG.template.md).
- For an existing backlog, add **Completed work** at the end and move completion summaries there. Setup preserves existing entries and reports when the section needs to be added.
- Existing Lite installations upgrade to the same workflow and harness as other installations. Remove `--lite` from setup commands.
- When upgrading an older install, review the retired paths and stale-reference warnings. Migrate any project-specific guidance and update references in preserved project records before removing `.agents/rules/WORKFLOW.md`, old `rules/BEST_PRACTICES.md` files, or other retired files. Setup reports replacement locations where available and preserves your edits.
- Keep `.agents/kit-manifest` in version control. Use a pinned package version for repeatable installs. See [CHANGELOG.md](CHANGELOG.md) for version changes.

## Reference

### What's in the kit

| Installed path | Purpose |
|---|---|
| `AGENTS.md` | Required reading, approval boundaries, scope, testing, reporting, and core behaviors |
| `PROJECT.md` | Stack, commands, conventions, ownership, and approved decisions |
| `BACKLOG.md`, `VIOLATIONS.md` | Outstanding tasks and findings, and the agent's confirmed rule breaches. Both stay local by default |
| `.agents/skills/skill-master/SKILL.md` | Core execution gates, routing table, orchestration procedure and checklist |
| `.agents/skills/skill-master/references/TASK_LIFECYCLE.md` | Shared lifecycle and definition of done |
| `.agents/skills/skill-master/references/EVIDENCE_AND_REPORTING.md` | Shared evidence, severity, security classification, status and reporting rules |
| `.agents/skills/<specialist>/` | Skill selection and reference navigation in `SKILL.md`, work procedure in `references/WORKFLOW.md`, and standards in `references/BEST_PRACTICES.md` |
| `.agents/harness/` | Checkpoints and [session recovery](harness/README.md) |

### Standards add-ons

| Project type | Rules |
|---|---|
| Libraries and SDKs | [Backend A1](skills/backend-engineering/references/BEST_PRACTICES.template.md#a1-libraries-and-sdks) |
| Command-line tools | [Backend A2](skills/backend-engineering/references/BEST_PRACTICES.template.md#a2-command-line-tools) |
| Data pipelines and batch jobs | [Backend A3](skills/backend-engineering/references/BEST_PRACTICES.template.md#a3-data-pipelines-and-batch-jobs) |
| Mobile apps | [Frontend A4](skills/frontend-ui-engineering/references/BEST_PRACTICES.template.md#a4-mobile-apps) and [Backend A4](skills/backend-engineering/references/BEST_PRACTICES.template.md#a4-backends-for-mobile-apps) |

Each matching add-on applies alongside the numbered rules. For other project types, start with the shared workflow and applicable skill standards.

Run `npx @bryanlollers/agent-kit@latest --help` for the full option list, including `--branch NAME` with `--init`. From a checkout of this repository, use `node bin/agent-kit.js [options] [target-repo]`.

[Glossary](GLOSSARY.md) | [Changelog](CHANGELOG.md) | [MIT License](LICENSE)
