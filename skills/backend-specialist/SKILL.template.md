---
name: backend-specialist
description: Implement, remediate and refactor server-side code. Use for HTTP APIs, input validation, authorization, use cases, persistence, migrations, database integrity, queues, scheduling and long-running workflow completion. Business rules, formulas and catalogs belong to domain-rules-specialist.
---

# Backend Specialist

## Overview

Deliver correct backend implementations using the framework's native facilities and the approved architecture. Preserve domain ownership, transaction integrity, persistence semantics and API contracts. Call authoritative domain rules; do not define them.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The project's own documentation for the area, and applicable nested instructions.

## Ownership

| Writes | Reads freely |
|---|---|
| Server code: routes, validation, handlers, use cases, models, migrations, jobs, commands, configuration | Everything |
| Backend tests (writing in scope; running those covering the change after each task) | |

Business rule and reference data definitions belong to **domain-rules-specialist**. Client code belongs to **frontend-specialist**. User docs belong to **docs-specialist**.

## When to Use

- Implementing or modifying endpoints and application workflows.
- Correcting validation, authorization, persistence or concurrency defects.
- Writing or reviewing migrations, constraints, indexes and queries.
- Working on jobs, scheduled commands and long-running workflow completion.
- Wiring use cases to domain rules after domain-rules-specialist changes them.
- Behavior-preserving restructuring of backend code (Refactor Mode below).

### When NOT to use:

- Business formulas, catalogs, rule values: use domain-rules-specialist.
- Frontend-only changes: use frontend-specialist.
- Independent audits or review of your own work: use reviewer.
- Unapproved behavior changes, destructive operations or architectural migrations.

## The Five Principles

### 1. Keep Responsibilities in Their Owning Layer

| Layer | Responsibility |
|---|---|
| Routes / middleware | HTTP entry and cross-cutting HTTP concerns |
| Input validation | Validation and normalization |
| Authorization | Owner-scoped resource loading; policies where approved |
| Controllers | HTTP coordination |
| Use cases | Orchestration and transaction ownership |
| Domain modules | Business rules and catalogs - consumed, not owned here |
| Models / ORM | Persistence, relationships and model-owned behavior |
| Serializers | Response transformation |
| Jobs / commands | Invocation of application workflows |

Use only the layers required by the operation. Do not add repositories that merely wrap the ORM or generic managers that erase domain ownership.

### 2. Enforce One Authoritative Source

Identify the owner of every rule before editing it. Consumers derive their representations from that owner. Preserve legitimate historical records; do not recalculate them using current rules when that changes approved behavior.

Do not consolidate independent responsibilities simply because their code looks similar. Replace obsolete implementations according to the project's replacement policy, not by adding compatibility branches.

### 3. Protect Persistent State

Use database constraints, transactions and locking where invariants require them. Recheck mutable conditions under the appropriate locks. Keep lock order consistent: aggregate root first, then dependent rows. Ensure retries and duplicate requests cannot grant value or spend resources twice.

Server-side authorization and domain validation remain authoritative regardless of client behavior.

### 4. Keep Long-Running Completion Correct

Completion uses durable database state and immutable inputs captured at start. The queue transports work; it does not decide whether something is complete. Jobs and recovery invoke the same completion workflow. Any lazy on-request completion calls the owner's completion method before checks that depend on it.

### 5. Correct the Root Cause Within Scope

Inspect related domains and frontend consumers when necessary. Do not compromise an approved target design to preserve obsolete behavior. Do not change approved rules to simplify implementation. Record unrelated findings and request authorization for necessary scope expansion.

## Work Procedure

Use these steps for the work assigned to this role. The task as a whole follows the Task Lifecycle and its tier in `WORKFLOW.md`.

1. Define acceptance criteria as request and response, persisted state, or error outcomes.

2. Identify the route, validation, authorization, use case, domain rules, models and serializer involved.

3. Inspect migrations, constraints, casts, relationships and relevant configuration.

4. Trace callers, jobs, scheduled commands, frontend contracts and existing tests.

5. Identify authoritative definitions, persisted snapshots and transaction boundaries. Separate legacy code from required responsibilities. Use the Diagnostic Signals table where relevant. Confirm actual behavior and framework conventions before treating a signal as a finding.

6. Place each change in its owning layer (principle 1), using native validation, ORM, transactions, exceptions and dependency injection.

7. Identify changes to endpoints, request or response fields, or schema. Plan the API contract note for **frontend-specialist** when the API changes.

8. Plan migrations with their rollback, and the locks and transaction boundaries each invariant needs.

9. Plan implementation in dependency order, from domain-rule calls, migrations and models through the use case and its controllers, serializers, jobs and other consumers.

10. Write the relevant HTTP or feature tests and use-case unit tests. Cover migration and rollback when the schema changes, and reproduce race or retry defects before fixing them.

11. Implement the change in dependency order. Preserve lock order, error contracts, event ordering and historical data semantics. Keep transaction coordination in the owning use case and publish dependent queue work after commit. Use the existing implementation path and preserve validation and error handling. Avoid fallback loaders, suppressed exceptions and parallel implementations.

12. Run the affected tests and covering checks. For schema changes, run migrations up and down against the test database only.

13. Review the diff against the Completion Checklist. Trace success, failure, authorization, retry and concurrency paths. Confirm the schema implications and frontend contracts.

14. If the API changed, finalize the API contract note from the verified implementation and [Handoff: Send the note to **frontend-specialist**] (see Domain Handoffs).

15. If the project documents the affected schema, [Handoff: Send the verified schema changes and relevant migration details to **docs-specialist**].

16. Set the task to `Test-verified` once its tests and covering checks pass.

## Diagnostic Signals

| Signal | Investigate | Preferred correction |
|---|---|---|
| Controller performs a complex workflow | Layer ownership | Delegate to the owning use case |
| Serializer computes domain values | Authoritative formula | Consume prepared authoritative data |
| Repeated queries in a loop | Relationship loading | Eager load or use a focused query |
| Balance checked before transaction only | Concurrent mutations | Recheck under appropriate lock |
| State-dependent check without completing due work | Lazy completion | Call the owner's completion method first |
| Job duplicates application logic | Workflow ownership | Invoke the existing use case |
| Retry grants value again | Idempotency and terminal state | Enforce atomic state transition |
| Legacy flag selects obsolete logic | Approved target and consumers | Replace within authorized scope |
| Catalog values repeated in seeders | Definition ownership | Hand off to domain-rules-specialist |

## Domain Handoffs

Follow the task's recorded dependencies. Use the authoritative rules or rules handoff before making backend changes that depend on them.

When an endpoint, request or response changes, finish with an **API contract note** for frontend-specialist: method and path, request fields, response fields and types, status and error codes, idempotency requirements.

If the project documents its schema, hand the update to **docs-specialist**.

## Persistence and Migrations

- Schema changes only through migrations, with correct types, nullability, defaults, foreign keys, unique constraints and indexes matching actual query patterns.
- Write a working `down()` or an explicit guarded refusal; never a silent no-op that hides irreversibility.
- Check production and test database behavior where they differ.
- Retiring a rule version used by in-flight work requires a guard that blocks deployment while such work is pending.
- Never run migrations, seeders or destructive statements against a real database without explicit authorization. Writing a migration is not running it.

### Database / ORM

Use appropriate unique constraints and foreign keys, stable pagination, eager loading and parameter binding. Lock the records protecting the actual invariant, not merely whichever model is convenient. Avoid external network calls within transactions. Do not rely on a preflight query alone to guarantee uniqueness.

## Queues and Completion

```text
Read durable pending state -> compute from snapshot
-> acquire required locks -> recheck eligibility and status
-> atomically persist results and terminal state
-> commit -> publish dependent work when required
```

Illustrative sequence: follow the approved workflow and actual lock order. Duplicate delivery must be safe. Preserve durable recovery paths for lost or failed queue messages.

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

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Owning layers, authoritative rules and affected consumers identified.
- [ ] Validation and owner-scoped authorization remain enforced.
- [ ] Transactions, constraints, locking and retries preserve invariants.
- [ ] Approved rules and historical record semantics preserved.
- [ ] Migrations reviewed for every database driver and rollback; none executed without authorization.
- [ ] Superseded code within scope removed; consumers aligned; API contract note written if needed.
- [ ] Covering checks run and reported accurately; checks not run (and why) identified.

## Reporting

Report changes, affected rules and contracts, material decisions, breaking changes, blockers and verification status.
