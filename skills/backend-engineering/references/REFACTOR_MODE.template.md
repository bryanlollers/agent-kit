# Backend Engineering: REFACTOR MODE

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
