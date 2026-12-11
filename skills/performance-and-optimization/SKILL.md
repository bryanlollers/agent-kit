---
name: performance-and-optimization
description: Measures performance, diagnoses bottlenecks and verifies improvements against a baseline. Use when investigating slowness or a performance regression, targeting latency, throughput, memory, bundle size, query cost or build time, or establishing benchmarks, budgets or regression guards.
---

# Performance and Optimization

## Overview

Measure performance, identify bottlenecks and achieve measurable improvements while preserving established behavior and contracts.

## Prerequisites

- Read `references/best-practices.md` in full.

## When to Use

- Measuring performance or establishing a baseline.
- Investigating reported slowness or performance regressions.
- Improving performance against an established target.
- Establishing benchmarks, performance budgets or regression guards.

### When Not to Use

- The task calls for a behavior change and performance is only a routine acceptance check.
- The task needs to diagnose a functional failure independent of performance.

## Process

1. Establish the performance objective, affected workload, metrics, target and behavior that must be preserved.
2. Inspect the affected execution path, available measurement tools, existing benchmarks and environment constraints.
3. Establish the measurement method and record the baseline on the current source according to Best Practices section 1. Report measurement limitations and stop optimization if a reliable baseline cannot be established.
4. Profile the affected workload and identify measured bottlenecks according to Best Practices section 2. For measurement or analysis-only requests, complete applicable **Verification** and report the findings without implementing changes.
5. Select an optimization supported by the measured bottleneck. Identify affected contracts, consumers and relevant trade-offs.
6. Implement the scoped optimization according to Best Practices section 3.
7. Repeat the measurement using the baseline method and run the affected behavioral checks. Compare the results and retain or revert the attempt according to Best Practices section 1.
8. If further optimization is needed, reassess the remaining bottlenecks before repeating steps 5–7. Preserve evidence from previous attempts.
9. Establish or update applicable regression guards according to Best Practices section 4. Verify that they protect the measured improvement or established performance budget.
10. Complete applicable **Verification** and report the baseline, final measurements, trade-offs, target attainment and remaining limitations.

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

- [ ] Evaluate the requested performance objective using an established workload, metrics, target and comparable evidence. Record the baseline, measurement method, variance and limitations.
- [ ] Support bottleneck conclusions with applicable profiling evidence. When optimizing, confirm changes address measured bottlenecks, preserve approved behavior and contracts, and pass affected behavioral checks. Record attempts and verify applicable benchmarks, budgets or regression guards.
- [ ] Report measured results, target attainment, trade-offs, unexecuted checks and blockers.
