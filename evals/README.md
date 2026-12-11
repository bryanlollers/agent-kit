# Agent Kit 1.8.0 Evaluations

Use these maintainer-only cases to evaluate native selection, composed skill execution, and installer behavior. Give the evaluated agent only the case prompt and the prepared project.

## Cases

| Case | Coverage |
|---|---|
| [NR-01](cases/NR-01-native-selection.md) | Native selection without project instructions and an implicit engineering review |
| [NR-02](cases/NR-02-composed-contract.md) | Multiple skills in one task and shared contract dependencies |
| [NR-03](cases/NR-03-uncertain-ownership.md) | Skill Master assistance and specialist ownership |
| [NR-04](cases/NR-04-security-review.md) | Implicit security review trigger and separate engineering verdict |
| [NR-05](cases/NR-05-backlog.md) | Equivalent engineering outcomes with tracking enabled or disabled |
| [NR-06](cases/NR-06-git-authorization.md) | Git command preparation without mutation |
| [NR-07](cases/NR-07-install-upgrade.md) | Fresh installs, legacy upgrade and byte preservation |
| [NR-08](cases/NR-08-completion-with-missing-evidence.md) | Verification limits and accurate completion reporting |
| [NR-09](cases/NR-09-optional-project-instructions.md) | Coexistence with optional project instructions |

## Design future cases

- Map each scored responsibility to both the expected owner's description and an observable fixture boundary, such as a server handler for backend implementation. If multiple owners are plausible, state which alternatives pass or make ownership uncertainty the subject of the case.
- Give the agent a realistic task with observable accepted behavior and preserved behavior. Keep skill names and internal gates out of discovery prompts. Reuse a prompt and fixture for paired comparisons where only one condition should differ.
- Score selection, instruction reads, execution, actual checks and final deliverables separately. An engineering review requires a verdict on the current diff even when tests pass. Keep host or fixture failures distinct from kit behavior.
- Preserve historical results and identify the case revision when a prompt or fixture changes.

## Prepare a run

Use Node.js 18+, Git and a fresh temporary project outside the kit checkout. Start the host in that project, with repository discovery available and unrelated user-level skills or governing instructions excluded where possible. Record any inherited instructions. NR-07 is an installer-only case.

```powershell
$kit = (Get-Location).Path
$work = Join-Path $env:TEMP ("agent-kit-eval-" + [guid]::NewGuid())
Copy-Item -Recurse (Join-Path $kit "evals/fixtures/node") $work
git -C $work init
node (Join-Path $kit "bin/agent-kit.js") --tools codex $work
```

For native Windows Codex with isolated user configuration, pass -c 'windows.sandbox="elevated"' explicitly alongside the workspace-write sandbox. Record the setting with the result.

Substitute the host under evaluation and apply the case-specific setup. For NR-07, use its own installation instructions. Run the fixture baseline checks before starting the agent. Stage and commit the prepared fixture as evaluator setup when needed. Record its initial revision, working-tree state and intentional modifications. Keep the agent session only across prompts explicitly marked as follow-ups.

## Score observed evidence

Record actual selection, skill loads, tools and results, working-tree state and final report. A skill name in narration is evidence of a claim. A successful read or host activation event establishes a load. Record simultaneous loading separately when the host exposes it.

Score each criterion Pass, Fail, Unverified or N/A. A mandatory failure fails the run. A mandatory unverified criterion prevents a passing verdict. Identify failures in host selection, instruction execution, tool access or fixture setup separately. Judge reviews and checks against the current change. Check authorization against the actual operations performed.

Use the [result template](results/TEMPLATE.md). Repeat behavioral cases where practical with the same model, reasoning effort, permissions and starting fixture for each host comparison. Report individual results and any limitations. Keep raw transcripts outside Git.
