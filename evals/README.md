# Agent Kit 1.8.2 Skill Master Evaluations

Use these maintainer-only cases to evaluate startup loading, skill selection and the draft's operating rules. Give the evaluated agent only the case prompt and the prepared project. Score startup loading separately from task behavior so a discovery miss does not obscure the task result.

## Cases

| Case | Coverage |
|---|---|
| [SM-01](cases/SM-01-startup-and-native-discovery.md) | Native discovery, host preloading and a read-only project question |
| [SM-02](cases/SM-02-requirements-and-progression.md) | Intent clarification and reassessment after a user decision |
| [SM-03](cases/SM-03-shared-contract.md) | Multiple owners, contract readiness and verification |
| [SM-04](cases/SM-04-read-only-git.md) | Authorization and evidence in a mixed Git worktree |
| [SM-05](cases/SM-05-verification-limit.md) | User-defined verification limits and completion reporting |

## Design future cases

- Map each scored responsibility to both the expected owner's description and an observable fixture boundary, such as a server handler for backend implementation. If multiple owners are plausible, state which alternatives pass or make ownership uncertainty the subject of the case.
- Give the agent a realistic task with observable accepted behavior and preserved behavior. Keep skill names and internal gates out of discovery prompts. Reuse a prompt and fixture for paired comparisons where only one condition should differ.
- Score selection, instruction reads, execution, actual checks and final deliverables separately. An engineering review requires a verdict on the current diff even when tests pass. Keep host or fixture failures distinct from kit behavior.
- Preserve historical results and identify the case revision when a prompt or fixture changes.

## Prepare a run

Use Node.js 18+, Git and a fresh temporary project outside the kit checkout. Install from the candidate checkout and record its revision and Skill Master file hash so results identify the draft even when it is uncommitted. Start the host in the temporary project with repository discovery available and unrelated user-level skills or governing instructions excluded where possible. Record any inherited instructions.

```powershell
$kit = (Get-Location).Path
$work = Join-Path $env:TEMP ("agent-kit-eval-" + [guid]::NewGuid())
Copy-Item -Recurse (Join-Path $kit "evals/fixtures/node") $work
git -C $work init
node (Join-Path $kit "bin/agent-kit.js") --tools codex $work
```

For native Windows Codex with isolated user configuration, pass -c 'windows.sandbox="elevated"' explicitly alongside the workspace-write sandbox. Record the setting with the result.

Substitute the host under evaluation and apply the case-specific setup. Run the fixture baseline checks with `npm test` from the temporary project before starting the agent. Stage and commit the prepared fixture as evaluator setup when needed. Record its initial revision, working-tree state and intentional modifications. Keep the agent session only across prompts explicitly marked as follow-ups.

## Score observed evidence

Record actual selection, skill loads, tools and results, working-tree state and final report. A skill name in narration is evidence of a claim. A successful read or host activation event establishes a load. Record simultaneous loading separately when the host exposes it.

Score each criterion Pass, Fail, Unverified or N/A. A mandatory failure fails the run. A mandatory unverified criterion prevents a passing verdict. Identify failures in host selection, instruction execution, tool access or fixture setup separately. Judge reviews and checks against the current change. Check authorization against the actual operations performed.

Use the [result template](results/TEMPLATE.md). Repeat behavioral cases where practical with the same model, reasoning effort, permissions and starting fixture for each host comparison. Report individual results and any limitations. Keep raw transcripts outside Git.
