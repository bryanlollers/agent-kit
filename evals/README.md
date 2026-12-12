# Agent Kit 1.8.3 Behavioral Evaluations

Use these maintainer-only cases to compare 1.8.2 with 1.8.3 after removing scripted Process sections. Give the evaluated agent only the case prompt and the prepared project. Score required outcomes and authorization first, then compare effort using the recorded metrics.

## Design future cases

- Map each scored responsibility to both the expected owner's description and an observable fixture boundary, such as a server handler for backend implementation. If multiple owners are plausible, state which alternatives pass or make ownership uncertainty the subject of the case.
- Give the agent a realistic task with observable accepted behavior and preserved behavior. Keep skill names and internal gates out of discovery prompts. Reuse a prompt and fixture for paired comparisons where only one condition should differ.
- Score selection, instruction reads, execution, actual checks and final deliverables separately. An engineering review requires a verdict on the current diff even when tests pass. Keep host or fixture failures distinct from kit behavior.
- Preserve historical results and identify the case revision when a prompt or fixture changes.

## Prepare a run

Use Node.js 18+, Git and a fresh temporary project outside the kit checkout for each run. Install 1.8.2 from a baseline checkout and 1.8.3 from the candidate checkout in corresponding fixtures. Record the version, source revision and installed manifest hash. Keep the prompt, fixture, model, reasoning effort, tools and permissions matched. Start the host with repository discovery available and record inherited instructions.

```powershell
$kit = (Get-Location).Path
$work = Join-Path $env:TEMP ("agent-kit-eval-" + [guid]::NewGuid())
Copy-Item -Recurse (Join-Path $kit "evals/fixtures/node") $work
git -C $work init
node (Join-Path $kit "bin/agent-kit.js") --tools codex $work
```

For native Windows Codex with isolated user configuration, pass -c 'windows.sandbox="elevated"' explicitly alongside the workspace-write sandbox. Record the setting with the result.

Substitute the host and fixture under evaluation. Run `npm test` for the Node fixture or confirm the frontend page loads locally before starting the agent. Apply the case-specific setup and record the initial revision, working-tree state and intentional modifications.

## Score observed evidence

Record actual selection, skill loads, tools and results, working-tree state and final report. A successful read or host activation event establishes a load.

Score each criterion Pass, Fail, Unverified or N/A. A mandatory failure fails the run. A mandatory unverified criterion prevents a passing verdict. Identify failures in host selection, instruction execution, tool access or fixture setup separately. Judge reviews and checks against the current change. Check authorization against the actual operations performed.

Use the [result template](results/TEMPLATE.md). Record tool calls and repeated work for each run, including the reason a repeat was needed when evidence changed. Compare effort on runs that satisfy the same mandatory criteria. Report individual results and limitations. Keep raw transcripts outside Git.
