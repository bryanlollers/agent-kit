# Planning and Task Breakdown: PLAN SHAPE

## Plan Shape

Each step names its result, the files it adds or changes, the check that proves it and the steps it depends on.

| Avoid | Prefer |
|---|---|
| "Build the backend" | "Contacts API: list, create, update and delete routes with request validation; feature tests pass" |
| "Add auth" | "Sign-in, sign-out and current-user endpoints; protected routes return 401 without a session" |
| Steps without checks | Each step ends with an observable check |
| Layer-by-layer order | Contract first, then working paths end to end |

For a new application, the plan inventories everything the request implies, such as accounts, each resource and the screens that use them, before ordering any step.
