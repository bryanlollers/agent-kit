# Performance and Optimization: GUIDANCE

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
