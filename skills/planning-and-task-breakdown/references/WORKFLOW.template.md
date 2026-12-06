# Planning and Task Breakdown: WORKFLOW

## Work Procedure

1. Record the approach, step order, prerequisites and checks.
2. Replan when new evidence invalidates the plan.

## Completion Checklist

- [ ] The plan fits the authorized outcome and follows current source and contracts.
- [ ] Steps have observable results and a dependency order without cycles.
- [ ] Verification covers acceptance criteria and affected consumers.
- [ ] The next action, blockers and required approvals are clear.

## Plan Shape

Each step names its result, the files it adds or changes, the check that proves it and the steps it depends on.

| Avoid | Prefer |
|---|---|
| "Build the backend" | "Contacts API: list, create, update and delete routes with request validation; feature tests pass" |
| "Add auth" | "Sign-in, sign-out and current-user endpoints; protected routes return 401 without a session" |
| Steps without checks | Each step ends with an observable check |
| Layer-by-layer order | Contract first, then working paths end to end |

For a new application, the plan inventories everything the request implies, such as accounts, each resource and the screens that use them, before ordering any step.

## Reporting

Record the chosen approach, ordered work, checks and next action. Include proposed splits and material assumptions when they affect execution.
