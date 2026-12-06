# Backend Engineering: GUIDANCE

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The UI prevents invalid requests | Enforce authorization and invariants on the server |
| A transaction alone prevents every race | Verify locking, constraints and rechecks |
| The old logic is needed to avoid breakage | Follow approved replacement policy and update consumers |
| Similar code should share a manager | Verify shared responsibility and domain ownership first |
| The queue runs only once | Design retryable workflows for duplicate delivery |
| The test passes after changing the expected value | Establish whether approved behavior actually changed |
| This bug fix can be hidden in the refactor | Classify and authorize behavioral changes separately |

## Red Flags

- Unscoped ownership queries or mass assignment of untrusted input.
- Independent formulas in controllers, serializers or consumers.
- Balance or value changes outside the required transaction.
- Jobs that can complete the same work twice.
- Hidden serializer queries, N+1 patterns or unstable pagination.
- Obsolete compatibility branches, unauthorized schema resets or weakened validation.
- Migrations executed without authorization.
