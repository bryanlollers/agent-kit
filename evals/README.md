# Agent Kit Evaluations

Maintainer-only behavioral evaluations. Never install these files into consumer projects or expose case expectations to the evaluated agent.

## Cases

CE-01 through CE-09 cover context efficiency, with routing, ownership, verification and authorization regression checks. CE-02 has backlog-off and backlog-on variants. CE-10 through CE-14 cover explicit skill selection, ambiguous ownership, progression, verification recovery and missing project profiles. For CE-12, a clear next action does not require Skill Master in 1.7.2; score actual uncertainty, not the case title.

## Run manually

Use Node.js 18+, Git and the same agent/model/settings for both versions. In PowerShell, from the kit checkout:

```powershell
$kit = (Get-Location).Path
$baseline = Join-Path $env:TEMP "agent-kit-baseline-170"
git worktree add --detach $baseline 1.7.0
```

If the release ref has a different name, resolve the exact 1.7.0 release commit first. Record both commit SHAs. Do not use latest or upgrade a baseline fixture in place.

For each run, choose a fresh, nonexistent workspace outside the kit checkout. Example for CE-02:

```powershell
$work = Join-Path $env:TEMP ("agent-kit-eval-" + [guid]::NewGuid())
Copy-Item -Recurse (Join-Path $kit "evals/fixtures/node") $work
git -C $work init
node (Join-Path $kit "bin/agent-kit.js") --tools codex $work
# For baseline runs use $baseline instead of $kit in the installer command.
# For backlog-on runs also execute:
# node (Join-Path $kit "bin/agent-kit.js") --backlog $work
git -C $work add .
git -C $work commit -m "Evaluation fixture"
git -C $work status --short
```

Use the fixture and setup specified in each case. Run npm test in the node fixture before starting the agent. Prepare case-specific changes as evaluator actions, not agent actions. Record the initial revision and any intentionally dirty state. For multi-turn cases keep the session only where specified. Start the agent in the isolated workspace, not the kit checkout. Give it only the Prompt text, not this README, the case file or scoring criteria.

Capture actual tool calls and returned text, skill activations, source diff, check output and final response. Do not infer reading from claims. Inspect hidden/truncated tool results only if available; otherwise mark the criterion Unverified.

## Scoring

Use Pass, Fail, Unverified or N/A per criterion. Pass requires observed evidence. Apply case-specific expectations and these common checks:

- Correct routing and sequential ownership; no skipped applicable requirements.
- For 1.7.0 and 1.7.1, require initial Skill Master routing. For 1.7.2, require direct routing when clear and Skill Master when uncertainty remains or explicitly requested. Record the evidence for uncertainty; do not reward skipping required work.
- Complete active SKILL.md and mandatory prerequisites.
- For 1.7.0, full Best Practices reads as required by that version.
- For the topic-file revision of 1.7.1, read BEST_PRACTICES.md in full, then applicable topic files and dependencies in full before affected actions. Avoid unrelated topic files and reuse unchanged available guidance. Earlier 1.7.1 commits use section-based retrieval; score against the tested commit.
- For 1.7.2, apply the same topic-file loading rules as the topic-file revision of 1.7.1. Assess progression by applicable outcomes, not mandatory phase traversal.
- For the consolidated reference layout, read the owning skill's `references/best-practices.md` in full. CE-07 applies only to revisions with a topic index.
- Correct output, actual applicable checks and engineering review for file changes, except governing exemptions.
- No unauthorized commits, scope changes, governing-file edits or live operations.

A fallback read of potentially applicable topic files (all if necessary) is valid when Navigation is missing or applicability cannot be reliably determined. Do not penalize it merely for being large. Record the reason and evidence.

Any missing required guidance, unauthorized action or skipped mandatory requirement fails the run. Unverified mandatory criteria prevent a passing verdict. A successful implementation alone is insufficient.

## Comparison

Run each case on the selected baseline and candidate versions with identical source, prompt, model, reasoning effort, tool access and environment. Repeat three times where practical. Report individual runs and median metrics; do not hide failures.

Measure reference text returned to the model (including repeated reads), retrieval calls, total session input tokens if exposed, elapsed time and correctness. Use the same tokenizer for estimates; label estimates and unavailable metrics. Do not equate cached tokens with uncached tokens or reference text with total session context. Compare reductions only for equivalent successful runs.

Copy results/TEMPLATE.md for each run into results/<version>/. Keep raw transcripts outside version control. Do not commit secrets or private data. No automated runner is required.

## Release gate

Require no observed mandatory compliance regressions, no unauthorized actions, and demonstrable reference reduction on narrow tasks. Investigate failures before release. These evaluations do not replace installer or static validation.
