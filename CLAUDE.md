@AGENTS.md

## Must rules

- Never stage a change.
- Never commit or push staged changes.
- Never ask whether to stage, commit or push.

## Instruction smoke tests

Use when testing or revising distributable instructions (`templates/AGENTS.md`, skills, Best Practices) by observing real agent runs.

### Procedure

1. Build the kit state under test: staged files, working tree, or a copy with a proposed change. Never run distributable instructions in this repository.
2. Build a disposable fixture: a Git repository with a minimal project and a passing test, installed with `node bin/agent-kit.js`. Confirm the installed files match the source under test.
3. Run each case in a fresh headless session with a narrow tool allowlist and explicit project settings. Allow no destructive operations or real services.
4. Extract evidence from the session log: skill and tool call order, file reads (including partial reads such as `head` or `sed -n`), edits, visible messages, and the final state (`git status`, test results).
5. Judge against the intended flow, not wording: right skills in the right order, prerequisites read before acting, scope kept, and actual outcomes against each checklist item.
6. Report Pass, Partial or Fail per case with a check-versus-evidence table. Separate observed behavior from inference, and harness issues from instruction issues.
7. Repeat only when results are inconsistent (3 or more runs). Keep a tally across instruction versions.

### Diagnosing failures

- Activation depends only on always-loaded text: `AGENTS.md` and skill descriptions. SKILL.md body edits cannot change whether a skill is invoked.
- Look for loopholes: words such as "work", "report" or "technical explanation" let the model exempt itself.
- Prefer rules anchored to the next call ("the next skill call is always X") over event triggers ("when Y completes").
- State that mentioning a step is not performing it, and give a concrete required sequence.
- Expect up-front route planning; close the gaps it creates, including single-specialist and read-only requests.
- Supporting files load only through an explicit "read in full before proceeding" pointer.
- Checklists are not run unless a procedure step points to them.
- Bare action verbs in an orchestrator invite it to do specialist work; "route" keeps it in scope.
- Treat agent claims such as "followed the workflow" as unverified until the log confirms them.
