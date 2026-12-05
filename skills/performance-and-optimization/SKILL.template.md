---
name: performance-and-optimization
description: Measure and improve performance against a recorded baseline and target, such as latency, throughput, memory, bundle size, query cost, build and CI time, and resource use. Use when the goal of the work is a performance target, a performance regression or slowness to measure.
---

# Performance and Optimization

## Overview

Make the system measurably faster or lighter without changing what it does. Every claim starts from a recorded baseline, targets a recorded goal and ends with a measurement taken the same way.

## Prerequisites

Read the applicable authorization and verification rules in `AGENTS.md`, the lifecycle, tiers and evidence terms in `WORKFLOW.md`, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the reported symptom or target, the affected entry points and any existing benchmarks, budgets or profiles.

## When to Use

- A performance target, regression or slowness to measure.
- Profiling, benchmarking, optimizing or adding performance budgets.
- Behavior and contracts stay the same.

## Load Conditions

This skill can load in these stages when its When to Use conditions are met:

**DEFINE**

- Measures the baseline.
- Records the target and the measuring method.

**BUILD**

- Makes the optimization.
- Adds the benchmark or budget check that guards it.

**VERIFY**

- Measures against the baseline with the same method.
- Runs the task checks.

**REVIEW**

- Reviews its own diff when the tier doesn't call for a separate verdict.
- Reports the baseline and bottleneck for an analysis.

## The Four Principles

### 1. Measure Before Changing

No optimization starts without a baseline measured on the current source. A change justified only by reasoning is a hypothesis.

### 2. One Method, Both Sides

Measure before and after with the same inputs, environment, warm-up and run count. Results from different methods are not comparable.

### 3. Behavior Stays the Same

An optimization preserves outputs, contracts and error handling. Existing task checks must pass unchanged.

### 4. Optimize the Measured Bottleneck

Change the path the profile shows is costly. Leave code the measurement doesn't implicate.

## Completion Checklist

- [ ] Baseline, target and measuring method recorded before any change.
- [ ] The change addresses a bottleneck shown by the profile.
- [ ] Behavior and contracts unchanged; task checks pass.
- [ ] Before and after measured with the same method.
- [ ] A benchmark, budget or load check guards the gain.

## Reporting

Report the target, the baseline and final measurements with their method, the bottleneck addressed, any trade-offs and anything left above target.
