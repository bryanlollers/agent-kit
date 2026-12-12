# Performance and Optimization Best Practices

Use these standards for a defined performance objective and measurements of the affected workload. Preserve approved behavior and public contracts. Functional defects independent of that objective are separate diagnostic work.

## 1. Measurement

- Record the metric, unit, inputs, environment, warm-up and run count with every result. Report the median and the spread, not a single run.
- Measure in an isolated environment with synthetic or test-generated data sized like the real case. Never measure against live systems without authorization.
- Keep the environment stable between runs. Note anything that changed, such as machine load, versions or cache state.
- Treat a difference smaller than the run-to-run spread as no difference.
- Keep an optimization only when it beats the target or the spread with task checks unchanged. Revert neutral or worse results.
- Keep each attempt and result in the available evidence, including reverted attempts, so failed ideas are not retried without a relevant change.

**Default web performance targets.** For web pages without project budgets, use these Core Web Vitals targets at the 75th percentile.

| Metric | Maximum |
|---|---:|
| Largest Contentful Paint | 2.5 s |
| Interaction to Next Paint | 200 ms |
| Cumulative Layout Shift | 0.1 |

## 2. Profiling

- Ground bottleneck claims in a profile, query plan or comparable measurement from the affected workload.
- Look for repeated work: queries inside loops, repeated parsing or serialization, unbounded fetches and work done on every render or request that could happen once.
- Check data size and growth. A path that is fast on small inputs may be quadratic.

## 3. Optimization

- Prefer eliminating unnecessary work before adding optimization complexity. Fetching less, computing once, batching, pagination and indexing are candidate patterns; select them using workload evidence.
- Add caching only with a recorded invalidation rule and owner. A cache without invalidation is a correctness risk.
- Put every input that changes the response in the cache key, including the user or tenant. Never cache data that must be fresh. Guard expensive entries against many requests rebuilding them at once.
- Size connection pools so that instances times pool size stays below the database's connection limit.
- Keep the change local to the bottleneck. Preserve public contracts, outputs and error handling, even when limits or caches change internal execution.
- Record trade-offs in memory, consistency, readability or cost next to the change.

## 4. Regression guards

- A benchmark, size budget or load check detects loss of the measured gain. Base the threshold on the measured result and record the margin.
- Keep guards deterministic enough to run in the project's normal checks, or record where and how often they run.
