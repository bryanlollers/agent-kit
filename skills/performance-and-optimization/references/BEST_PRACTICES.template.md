# Performance and Optimization Best Practices

Standards for measuring and improving performance without changing behavior.

## Navigation

| Read when | Sections |
|---|---|
| Recording a baseline or comparing results | [1. Measurement](#1-measurement) |
| Finding where the cost goes | [2. Profiling](#2-profiling) |
| Choosing and making an optimization | [3. Optimization](#3-optimization) |
| Guarding a gain after it ships | [4. Regression guards](#4-regression-guards) |

## 1. Measurement

- Record the metric, unit, inputs, environment, warm-up and run count with every result. Report the median and the spread, not a single run.
- Measure in an isolated environment with synthetic or test-generated data sized like the real case. Never measure against live systems without authorization.
- Keep the environment stable between runs. Note anything that changed, such as machine load, versions or cache state.
- Treat a difference smaller than the run-to-run spread as no difference.
- Keep an optimization only when it beats the target or the spread with task checks unchanged. Revert neutral or worse results.
- Log every attempt with its result, including reverted ones, in the task record, so a failed idea isn't retried.
- For web pages without project budgets, use Core Web Vitals at the 75th percentile: Largest Contentful Paint at most 2.5 s, Interaction to Next Paint at most 200 ms, Cumulative Layout Shift at most 0.1.

## 2. Profiling

- Use the platform's profiler or query planner before reading code for causes. Record the profile that supports each conclusion.
- Look for repeated work: queries inside loops, repeated parsing or serialization, unbounded fetches and work done on every render or request that could happen once.
- Check data size and growth. A path that is fast on small inputs may be quadratic.

## 3. Optimization

- Prefer removing work over speeding it up: fetch less, compute once, batch, paginate or index.
- Add caching only with a recorded invalidation rule and owner. A cache without invalidation is a correctness risk.
- Put every input that changes the response in the cache key, including the user or tenant. Never cache data that must be fresh. Guard expensive entries against many requests rebuilding them at once.
- Size connection pools so that instances times pool size stays below the database's connection limit.
- Keep the change local to the bottleneck. Preserve public contracts, outputs and error handling.
- Record trade-offs in memory, consistency, readability or cost next to the change.

## 4. Regression guards

- Add a benchmark, size budget or load check that fails when the gain is lost. Set its threshold from the measured result with a recorded margin.
- Keep guards deterministic enough to run in the project's normal checks, or record where and how often they run.

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| This is obviously the slow part | Profiles routinely contradict intuition; measure |
| One run is enough | Variance hides or invents gains; repeat the runs |
| A small behavior change is fine for the speedup | Behavior changes need their own approval |
| Cache it and move on | A cache without an invalidation rule serves stale data |

### Red Flags

- An optimization with no recorded baseline.
- Before and after measured differently.
- Changes to code the profile doesn't implicate.
- Task checks changed to make an optimization pass.
- A gain with no benchmark or budget guarding it.

## The Four Principles

### 1. Measure Before Changing

No optimization starts without a baseline measured on the current source. A change justified only by reasoning is a hypothesis.

### 2. One Method, Both Sides

Measure before and after with the same inputs, environment, warm-up and run count. Results from different methods are not comparable.

### 3. Behavior Stays the Same

An optimization preserves outputs, contracts and error handling. Existing task checks must pass unchanged.

### 4. Optimize the Measured Bottleneck

Change the path the profile shows is costly. Leave code the measurement doesn't implicate.
