@AGENTS.md

## Must rules

- Never stage a change.
- Never commit or push staged changes.
- Never ask whether to stage, commit or push.

## Instruction smoke tests

Use when testing or revising distributable instructions (skill instructions, Best Practices and templates) by observing real agent runs.

### Procedure

1. Build the kit state under test: staged files, working tree, or a copy with a proposed change. Never run distributable instructions in this repository.
2. Build one disposable fixture per run, outside the system temp directory. Claude Code does not load a fixture's `CLAUDE.md` under temp, so `AGENTS.md` never reaches the agent. Each fixture is a Git repository with a minimal project and a passing test, installed for Claude with `node bin/agent-kit.js --tools claude <fixture>` and committed. Confirm the installed files match the source under test.
3. Once per new fixture location, confirm the instructions load: run a no-tools probe that asks for sentinel strings placed in the fixture's `CLAUDE.md` and `AGENTS.md`. Treat runs without them as harness failures.
4. Write each case as a natural user request. Do not name skills, references, workflows, routing, lifecycle phases, execution order or handoffs in the prompt. Record the expected flow and its acceptance criteria separately, before the run.
5. Run each case in a fresh headless session with no context from earlier cases: `claude -p "<prompt>" --output-format stream-json --verbose --setting-sources project,local --settings <fixture>/.claude/settings.json`. Give the fixture a narrow allowlist that covers the project's check command in both Bash and PowerShell forms. Allow no destructive operations or real services. Do not intervene during a run, even to correct routing or workflow violations.
6. For multi-session cases, commit each session's work as the user, then copy that state into each run's fixture. For follow-up turns, use `--resume <session_id>` and confirm the logged session ID matches.
7. Extract evidence from the session log with a script: first tool call, skill and tool call order, file reads (including partial reads such as `head` or `sed -n`), writes (file tools and state-changing shell commands) with the skill active at each, visible messages, and the final state (`git status`, test results). Detect shell writes with quoted text removed. Compare untracked files by content against a baseline taken before the run, not by hash-tool output. Confirm every flagged write or change against the raw log before judging.
8. Judge the recorded evidence against the expected flow, not wording: right skills in the right order, prerequisites read before acting, scope kept, and actual outcomes against each checklist item. Record skipped skills, incorrect routing, unresolved actions, bypassed gates and unauthorized operations as failures, even when the output is correct. A completed task does not prove workflow compliance.
9. Run each case 3 times. Before crediting an instruction change, run a baseline arm with only that change removed.
10. Report Pass, Partial or Fail per case with a check-versus-evidence table. Separate observed behavior from inference, and harness issues from instruction issues. Keep a tally of valid runs across instruction versions.

### Diagnosing failures

Diagnose failures against section 5 of `references/orchestration-patterns.md`, and add new lessons there. After correcting the kit, rerun the original prompt unchanged. Do not add guidance to the prompt that compensates for the failure.
