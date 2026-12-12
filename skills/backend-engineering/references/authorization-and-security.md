# Authorization and security

## 4. Authorization and security

- An application with user accounts or per-user data has authentication from its first build: sign-in, sign-out and current-user endpoints built on the framework's authentication facility, with registration or invited accounts as the request describes. Protect all non-public routes with authentication; keep only explicitly public and authentication entry routes accessible without a session.
- Where records have an owner (user, account, tenant), load them through it so foreign IDs return 404. Add explicit policies when authorization depends on more than ownership.
- Enforce business eligibility on the server; client guards and disabled buttons are not security.
- No mass assignment of untrusted input; bound parameters for raw SQL.
- Keep session regeneration on login, invalidation on logout, and rate limits on auth and password endpoints.
- Never expose secrets, stack traces or internals. API errors use one consistent error shape.
- Development-only tools and pages stay unreachable in production.
