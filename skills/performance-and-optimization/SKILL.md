---
name: performance-and-optimization
description: Measures performance, diagnoses bottlenecks and verifies improvements against a baseline. Use when investigating slowness or a performance regression, targeting latency, throughput, memory, bundle size, query cost or build time, or establishing benchmarks, budgets or regression guards.
---

# Performance and Optimization

## Goal and Why

| Goal | Why |
|---|---|
| Measure performance, identify bottlenecks and achieve measurable improvements while preserving established behavior and contracts. | Normal variation can look like an improvement. Comparable measurements and behavioral checks show whether a change delivers a real gain. |

## Prerequisites

- Read `references/best-practices.md` in full.

Establish the objective, workload, metrics, target and behavior to preserve. Optimization requires a reliable baseline on the current source and evidence of the bottleneck.

## When to Use

- Measuring performance or establishing a baseline.
- Investigating reported slowness or performance regressions.
- Improving performance against an established target.
- Establishing benchmarks, performance budgets or regression guards.

### When Not to Use

- The task calls for a behavior change and performance is only a routine acceptance check.
- The task needs to diagnose a functional failure independent of performance.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| This is obviously the slow part | Establish the bottleneck through measurement |
| One run is enough | Account for measurement variance |
| The new benchmark shows an improvement | Before and after must use comparable methods |
| The improvement is too small to measure | An unmeasured improvement is a hypothesis |
| A small behavior change is fine for the speedup | Behavior changes require separate authorization |
| Cache it and move on | Caching requires correctness and invalidation guarantees |
| Optimize nearby code while we are here | Keep changes within measured bottlenecks and authorized scope |
| The optimization should work in production | Report only conclusions supported by the measured environment |
| The target is nearly reached | Report the actual result and remaining gap |

## Red Flags

- Optimization started without a recorded baseline.
- Performance targets or metrics left undefined.
- Before and after measured using different methods.
- Improvements smaller than measurement variance presented as gains.
- Changes unsupported by profiling evidence.
- Unapproved changes to behavior or contracts.
- Behavioral checks weakened to make an optimization pass.
- Neutral or worse optimization attempts retained.
- Caching introduced without an invalidation rule.
- Measured improvements left without applicable regression guards.
- Unauthorized measurements against live environments.

## Verification

- [ ] For changed project files, obtain an explicit engineering verdict on the final diff and any separately applicable review evidence before reporting overall completion. Include the verdict in the final report separately from check results. Report outstanding evidence.

- [ ] Report the measured source state, workload, environment, metric and method with the baseline result and spread. For optimization, report the final result and spread under comparable conditions, the measured change and whether it met the target. Disclose differences that limit the comparison.
- [ ] Support bottleneck conclusions with profiling evidence. For optimization, apply the retention criteria in Best Practices and report actual behavioral check results, trade-offs and applicable regression guards. Preserve prior attempt evidence and reassess remaining bottlenecks before additional optimization.
- [ ] Identify unexecuted checks, measurement limits and blockers.
