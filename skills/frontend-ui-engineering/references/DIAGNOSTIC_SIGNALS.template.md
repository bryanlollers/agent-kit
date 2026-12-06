# Frontend UI Engineering: DIAGNOSTIC SIGNALS

## Diagnostic Signals

| Signal | Investigate | Preferred correction |
|---|---|---|
| Effect copies props into state | Competing state ownership | Derive during render when appropriate |
| Mutation runs from an effect | Interaction lifecycle | Invoke from the corresponding event handler |
| Old response replaces new data | Request identity and lifetime | Use existing cancellation or stale-response protection |
| UI remains stale after mutation | Missing invalidation | Refresh affected authoritative data |
| Type assertion hides mismatch | Actual API contract | Correct the contract or consumer within scope |
| Shared code imports a feature | Dependency direction | Keep domain behavior in its owner |
| One file or directory owns several distinct features | Feature responsibilities and directory ownership | Give each feature's UI and logic its own directory |
| Overlapping text or clipped controls | Sizing, wrapping, grid and flex constraints | Correct layout while preserving structure |
| Countdown reaches zero | Server completion state | Refetch and show processing until confirmed |
