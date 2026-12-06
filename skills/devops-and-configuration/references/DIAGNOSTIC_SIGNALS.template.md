# DevOps and Configuration: DIAGNOSTIC SIGNALS

## Diagnostic Signals

| Signal | Investigate | Preferred correction |
|---|---|---|
| Test passes locally, fails in CI | Environment, ordering, time, network, shared state | Make the test or setup deterministic |
| Flaky test | Shared state, timing, randomness, external calls | Fix the cause; never retry-until-green or skip silently |
| Slow pipeline | Caching, parallelism, redundant steps | Cache or split without dropping checks |
| Secret in a file or log | Where it is read and printed | Move to the secret store; flag the exposure as a finding |
| Pinned version blocks an upgrade | Changelogs, breaking changes, consumers | Identify the required compatibility changes |
| Duplicated fixtures across domains | Who uses them | Move to the shared setup only if genuinely shared |
