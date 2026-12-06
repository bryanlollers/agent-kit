---
name: performance-and-optimization
description: Measure and improve performance against a recorded baseline and target, such as latency, throughput, memory, bundle size, query cost, build and CI time, and resource use. Use when the goal of the work is a performance target, a performance regression or slowness to measure.
---

# Performance and Optimization

## Overview

Make the system measurably faster or lighter without changing what it does. Every claim starts from a recorded baseline, targets a recorded goal and ends with a measurement taken the same way.

## Prerequisites

Use the symptom or target, affected entry points, benchmarks, budgets and profiles. Read applicable lifecycle duties and EVIDENCE_AND_REPORTING.md terms.

## When to Use

- The task's primary goal is to measure or improve a performance target.
- The work needs a baseline for reported slowness, a regression investigation, an optimization or a benchmark or budget to guard a metric.
- The optimization can be evaluated against the same workload and existing behavior.

## When Not to Use

- The task calls for a behavior change and performance is only a routine acceptance check.
- The task needs to diagnose a functional failure independent of performance.

## Reference navigation

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when this skill is activated. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Measurement for baselines and comparisons, profiling for bottlenecks, optimization for changes and regression guards when planned. |
| [Practical guidance](references/BEST_PRACTICES.md#practical-guidance) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [Reporting](references/WORKFLOW.md#reporting) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [The Four Principles](references/BEST_PRACTICES.md#the-four-principles) | Selecting a baseline, profiling or evaluating an optimization. |
