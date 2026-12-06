# Backend Engineering: WORKFLOW

## Work Procedure

1. Trace the affected entry point, owning rules and consumers. For a new or changed API handler, check the agreed contract before implementation.
2. Write any tests needed to cover the change, then implement the change.
3. Run the covering checks. For a changed API, check the response and relevant validation, authentication and authorization cases through the normal entry point. Resolve failures under TASK_LIFECYCLE.md section 1.
4. Before handing off to an affected consumer, record the authoritative contract location, what changed, and the checks and results that support it. Record any outstanding check with its status under TASK_LIFECYCLE.md section 1.

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Owning layers, authoritative rules and affected consumers identified.
- [ ] In a new project, the planned API resources, routes and authentication endpoints exist.
- [ ] Validation, authentication and, where records have owners, owner-scoped authorization remain enforced.
- [ ] Transactions, constraints, locking and retries preserve invariants.
- [ ] Approved rules and historical record semantics preserved.
- [ ] Migrations reviewed for every database driver and rollback; none executed without authorization.
- [ ] Superseded code within scope removed, and affected consumers have the current contract and its covering evidence.
- [ ] Covering checks run and reported accurately; checks not run (and why) identified.

## API Handlers

| Avoid | Prefer |
|---|---|
| `return Contact::all();` | A paginated query, scoped to the owner where records have one, shaped by a response resource |
| Routes registered outside the authentication middleware | Only sign-in and public routes outside it |

## Refactor Mode

Use when the task is classified as a refactor: change structure, not approved behavior. If a correction changes behavior, classify and authorize it separately; never hide it inside a refactor.

- Establish the behavioral contract first: inputs, outputs, errors, side effects, ordering, state transitions and persistence.
- Understand before removing (Chesterton's Fence). An apparently unused method is a candidate for investigation, not proof of dead code; check dynamic and indirect consumers.
- Consolidate responsibilities, not similar syntax. No generic helpers, managers or repositories for superficial duplication.
- Prefer clarity over cleverness; do not compress readable code to reduce line count.

| Area | Refactoring standard |
|---|---|
| Controllers | Delegate existing workflows to owning use cases without changing HTTP contracts |
| Validation | Reuse equivalent validation and normalization while preserving error behavior |
| Use cases | Preserve transaction boundaries, lock order and workflow sequencing |
| Models | Keep relationships, casts, scopes and model-owned behavior coherent |
| Queries | Preserve filters, joins, null semantics, ordering, pagination and result cardinality |
| Serializers | Preserve response fields, types and conditional serialization |
| Jobs | Preserve retry, idempotency, after-commit and failure semantics |

Moving queries can alter eager loading, lock timing or transaction visibility; inspect those effects before declaring equivalence. Do not move side-effecting checks or change exception precedence when applying guard clauses.

## Reporting

For the final report, record changes, affected rules and contracts, material decisions, breaking changes, blockers and verification status.
