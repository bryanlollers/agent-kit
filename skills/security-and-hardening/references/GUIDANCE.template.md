# Security and Hardening: GUIDANCE

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| It's an internal endpoint | Internal endpoints are reachable once anything in front of them is |
| The frontend hides that button | The server is the only enforcement point |
| We'll add authentication later | Every route built before it ships unprotected and untested behind it |
| No one would guess that ID | Sequential and leaked IDs are routinely guessed |
| The framework handles it | Confirm the protection is enabled and covers this path |

## Red Flags

- Routes with user data reachable without authentication.
- Resources loaded by ID without the owner in the query.
- Custom password hashing, token signing or session handling.
- Secrets in source, logs, images or client bundles.
- A fix without a test that failed before it.
