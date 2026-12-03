# Changelog

What changed in each kit version, so an installed project knows what `agent-kit --update` brings. The installed version is in the project's `.agents/kit-manifest`.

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

- **Skills:** `small-task-specialist` for small, low-risk changes (at most 3 files and about 50 changed lines, one layer, no contract or risk-area change). It combines stages in one pass, uses its own diff review instead of a reviewer verdict, and hands off to the owning specialist when any criterion fails. AGENTS.md §10, WORKFLOW.md §1 and §8 and the reviewer skill refer to it.
- **Fix:** `--update` no longer offers to replace project records. A `BACKLOG.md`, `VIOLATIONS.md` or `PROJECT.md` the project has written to is kept, and setup no longer writes an empty `BACKLOG.kit.md` (or the others) beside it as a conflict to merge, which could replace the backlog with the empty template. Records still exactly as installed are updated as before. `--check` no longer lists edited project records as modified (a missing one is still reported).
- **Faster full mode:**
  - **Task tiers** (WORKFLOW.md §8, AGENTS.md §10): every task that changes files is Small, Medium or Full. Small (small-task-specialist) and Medium (one domain, no contract or risk-area change, any size) use the agent's own diff review instead of a reviewer verdict; a Medium task needs its covering tests to have passed first. Full tasks (cross-domain, contract or risk-area changes, or on request) keep the reviewer verdict. The reviewer skill, the specialist skills' hand-off steps and README follow.
  - **Session-level reading** (AGENTS.md §1): a document read in full earlier in the session isn't re-read for the next task unless it changed, the conversation was compacted, or new sections are needed.
  - **Fewer checkpoints** (harness README): only at task start, domain switch, authorization stop, session end or low context, and completion, plus when the next step changes substantially in a long task.
  - README: an example of approving a backlog range at once ("Start REVIEW-001 to REVIEW-005").
- **npm package:** the kit is distributed as `@bryanlollers/agent-kit`: run with npx, without installing it: `npx @bryanlollers/agent-kit@latest <options> <repo>`. Nothing is added to the project's `package.json` or `node_modules`. The `agent-kit` command takes setup's options and runs `setup.ps1` on Windows and `setup.sh` elsewhere. The package has no install scripts, so npm v12's default blocking of dependency install scripts doesn't affect it,. It carries only what setup installs (no tests, evals or CI). `scripts/check-version.js` stops `npm pack` and `npm publish` when `package.json` and `VERSION` disagree; `tests/run.sh` gains an `npm` suite. MIT license.

## 1.1.0

- **Enforcement:** `enforcement/hooks/claude-git-guard.sh`, a Claude Code PreToolUse hook that catches approval-gate git and gh commands however they're written (`git -C`, `commit -n`, `+refspec` force pushes, chained or `sh -c` commands). More permission rules in `claude-code.settings.example.json`.
- **Harness:** a Claude Code SessionStart hook runs `harness.sh recover` on startup, resume and after compaction.
- **Setup:** `VERSION`, an install manifest (`.agents/kit-manifest`), `--update` to upgrade an installed kit without touching files you changed, and `--check` to report the installed version, local changes and drifted skill copies. Skill copies in tool folders now mirror `.agents/skills/` and are refreshed on every run.
- **Testing after each task (default):** in full mode too, the agent now runs the tests and checks covering a change after each task without asking, and fixes failures it caused before reporting the task complete. The full suite, builds against real services, anything touching real data and deployments still need authorization. Replaces the backlog-wide deferred run (AGENTS.md §9, WORKFLOW.md §2 and §7, specialist skills, reviewer Verification Mode, README). When the backlog is complete, the agent offers a full-suite run (all tests plus the build) and runs it only if you accept.
- **Standards per skill:** `BEST_PRACTICES.md` is gone; each skill has its own `rules/BEST_PRACTICES.md`, and the principles shared by the code skills (principles, conventions, general refactoring and testing) live once in `.agents/rules/PRINCIPLES.md`. Backend, frontend and domain-rules carry the former sections and add-ons for their layers; docs-specialist, reviewer and release-manager have new standards (documentation, review and verification, versioning and releases). Setup installs and mirrors `rules/`, `--check` covers it, and an existing `BEST_PRACTICES.md` is kept and flagged for you to retire. The reading-load note below describes the previous step, where BEST_PRACTICES.md was read by section.
- **Reading load:** AGENTS.md is the only document read on every task. WORKFLOW.md is read for tasks that change files, record findings, review or report status. BEST_PRACTICES.md is read by section (§1–§2, §13–§16, the touched layers and matching add-ons). AGENTS.md is reworded more tightly with the same rules and section numbers; the project-profile procedure (§1a) moved to PROJECT.md's new last section. A question now costs about half as much reading; a backend or frontend change about 35–45% less.
- **Layout:** the governing-document templates moved from the kit root to `templates/`. Installed paths are unchanged.
- **`setup.ps1`:** a PowerShell version of setup for Windows without Git Bash (Windows PowerShell 5.1 and PowerShell 7). Same flags, output and manifest as `setup.sh`; the tests run the setup suite against both and check that they produce identical files.
- **VIOLATIONS.md:** scoped to the agent's own confirmed breaches of the rules (code defects are BACKLOG findings); severity uses WORKFLOW.md §4 instead of a separate scale; records gain an Agent field (tool and model).
- **Fixes:** `setup.sh` and `harness.sh` refuse an option given without its value instead of misparsing it.
- **Kit development (not installed):** `tests/run.sh` for setup, both harness scripts, the pre-push hook and the git guard; `evals/` with six rule-following scenarios and a runner for any agent CLI; a CI workflow running both plus shellcheck on Linux, macOS and Windows.

## 1.0.0

- First versioned release: governing templates, skills, harness, setup script and enforcement examples.
