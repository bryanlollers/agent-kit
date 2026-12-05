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

## 2. Profiling

- Use the platform's profiler or query planner before reading code for causes. Record the profile that supports each conclusion.
- Look for repeated work: queries inside loops, repeated parsing or serialization, unbounded fetches and work done on every render or request that could happen once.
- Check data size and growth. A path that is fast on small inputs may be quadratic.

## 3. Optimization

- Prefer removing work over speeding it up: fetch less, compute once, batch, paginate or index.
- Add caching only with a recorded invalidation rule and owner. A cache without invalidation is a correctness risk.
- Keep the change local to the bottleneck. Preserve public contracts, outputs and error handling.
- Record trade-offs in memory, consistency, readability or cost next to the change.

## 4. Regression guards

- Add a benchmark, size budget or load check that fails when the gain is lost. Set its threshold from the measured result with a recorded margin.
- Keep guards deterministic enough to run in the project's normal checks, or record where and how often they run.
