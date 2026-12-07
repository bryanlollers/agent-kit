---
name: performance-and-optimization
description: Measure and improve performance against a recorded baseline and target, such as latency, throughput, memory, bundle size, query cost, build and CI time, and resource use. Use when the goal of the work is a performance target, a performance regression or slowness to measure.
---

# Performance and Optimization

## Overview

Make the system measurably faster or lighter without changing what it does. Every claim starts from a recorded baseline, targets a recorded goal and ends with a measurement taken the same way.

## Prerequisites

Read the applicable authorization and verification rules in `AGENTS.md`, the lifecycle and evidence terms in `WORKFLOW.md`, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the reported symptom or target, the affected entry points and any existing benchmarks, budgets or profiles.

## When to Use

- The task's primary goal is to measure or improve a performance target.
- The work needs a baseline for reported slowness, a regression investigation, an optimization or a benchmark or budget to guard a metric.
- The optimization can be evaluated against the same workload and existing behavior.

### When Not to Use

- The task calls for a behavior change and performance is only a routine acceptance check.
- The task needs to diagnose a functional failure independent of performance.

## Work Procedure

1. Measure the baseline and record the target and measurement method.
2. Profile the affected path and record the measured bottleneck. For an analysis-only request, report the findings and stop here.
3. Make the in-scope optimization and add the benchmark or budget check that guards it.
4. Repeat the measurement with the same method and run the task checks.
5. Record the comparison and any remaining gap to the target.

## The Four Principles

### 1. Measure Before Changing

No optimization starts without a baseline measured on the current source. A change justified only by reasoning is a hypothesis.

### 2. One Method, Both Sides

Measure before and after with the same inputs, environment, warm-up and run count. Results from different methods are not comparable.

### 3. Behavior Stays the Same

An optimization preserves outputs, contracts and error handling. Existing task checks must pass unchanged.

### 4. Optimize the Measured Bottleneck

Change the path the profile shows is costly. Leave code the measurement doesn't implicate.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| This is obviously the slow part | Profiles routinely contradict intuition; measure |
| One run is enough | Variance hides or invents gains; repeat the runs |
| A small behavior change is fine for the speedup | Behavior changes need their own approval |
| Cache it and move on | A cache without an invalidation rule serves stale data |

## Red Flags

- An optimization with no recorded baseline.
- Before and after measured differently.
- Changes to code the profile doesn't implicate.
- Task checks changed to make an optimization pass.
- A gain with no benchmark or budget guarding it.

## Completion Checklist

- [ ] Baseline, target and measuring method recorded before any change.
- [ ] The change addresses a bottleneck shown by the profile.
- [ ] Behavior and contracts unchanged; task checks pass.
- [ ] Before and after measured with the same method.
- [ ] A benchmark, budget or load check guards the gain.

## Reporting

Report the target, the baseline and final measurements with their method, the bottleneck addressed, any trade-offs and anything left above target.
