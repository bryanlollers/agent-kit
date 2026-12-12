---
name: backend-engineering
description: Implements and refactors server-side and shared client-server application code. Use when changing first-party endpoints against agreed contracts, middleware, business rules, data pipelines, persistence, schema migrations, background jobs, application scripts or feature-specific framework settings.
---

# Backend Engineering

## Overview

Deliver maintainable backend code that preserves authoritative business rules, service contracts and data integrity.

## Prerequisites

Read [the foundational standards](references/best-practices.md) in full.

Read the applicable topics in full before the affected action. Reassess applicability when scope or evidence changes. Reuse any reference whose full, current contents are already in context.

- [When changing entry points, validation, handlers, domain logic or write paths](references/server-layers.md)
- [When handling untrusted input or changing access to routes, data or production tools, including authentication and authorization](references/authorization-and-security.md)
- [When changing database access, models, transactions or migrations](references/persistence.md)
- [When changing jobs, queues or scheduling, including retries and completion](references/queues-and-scheduling.md)
- [When changing API endpoints or contracts](references/api.md)
- [When changing containers or application-owned server configuration](references/containers-and-configuration.md)
- [When refactoring existing backend code](references/refactoring.md)
- [When writing or running backend checks](references/testing.md)
- [When working with caches or sessions](references/caching-and-sessions.md)
- [When creating a server in a new project](references/new-project-defaults.md)
- [When adding endpoints, jobs or external calls, or changing instrumentation](references/observability.md)
- [When building or changing a library or SDK](references/libraries-and-sdks.md)
- [When building or changing a command-line tool](references/command-line-tools.md)
- [When building or changing a data pipeline or batch job](references/data-pipelines-and-batch-jobs.md)
- [When building or changing a backend for a mobile app](references/mobile-backends.md)

## When to Use

- Implementing or changing non-client application code.
- Creating or correcting first-party API handlers, middleware, business rules, persistence, migrations or background jobs.
- Changing libraries, application scripts or data pipelines.
- Changing framework settings required by application behavior.
- Refactoring backend code.

### When Not to Use

- Changing shared API contracts or third-party integrations.
- Changing code that runs only in the client.
- Changing project setup or shared operational configuration.
- Delivering maintained tests or fixtures as a standalone result.
- Assessing security risks or measuring performance.

## Ownership

- Backend changes and their covering tests, including writing and running those tests and recording results or blockers.

## Process

1. Inspect affected entry points, owning layers, authoritative rules, dependencies and consumers.
2. Confirm applicable contracts, validation, authorization and persistence requirements. Apply **Data operations** before touching a database or live data. Report missing or conflicting evidence.
3. Identify affected files and consumers. For new projects, establish API resources, routes, feature directories and required authentication endpoints before writing code.
4. For refactoring, establish the behavioral baseline using **Refactor Mode**.
5. Write covering tests where needed, then implement the change according to Best Practices.
6. Run covering checks and apply **Backend Verification**.
7. Correct supported in-scope defects and rerun affected checks.
8. Complete **Verification** and report changes, authoritative rule and contract locations, affected consumers, actual results and remaining gaps.

## Diagnostic Signals

| Signal | Investigate |
|---|---|
| Controller performs a complex workflow | Layer ownership |
| Serializer computes domain values | Authoritative rule ownership |
| Repeated queries in a loop | Relationship loading |
| Mutable conditions checked before locking | Concurrent mutations |
| State-dependent check ignores due work | Completion sequencing |
| Job duplicates application logic | Workflow ownership |
| Retry grants value again | Idempotency and terminal state |
| API consumer receives HTML | Routing and response contract |
| Protected routes reachable without sign-in | Authentication layer |
| Legacy flag selects obsolete logic | Approved replacement scope |
| Catalog values repeated in seeders | Definition ownership |

## Implementation Patterns

- Give each feature one service with one public method per workflow.
- Use dedicated request or DTO types that reject unknown fields.
- Build responses from explicit fields, not raw ORM entities.
- Give queued jobs stable identities.
- For hosted backends, enforce authorization policies on every client-accessible table or collection. Keep privileged keys server-side.

## Persistence and Migrations

- Provide a working rollback or an explicit guarded refusal.
- Check differences between supported database drivers.
- Guard retirement of rule versions still used by in-flight work.
- Preserve historical records and captured rule inputs.

## Queues and Completion

Follow the approved workflow and lock order.

```text
Read durable pending state
-> Compute from captured inputs
-> Acquire required locks
-> Recheck eligibility and status
-> Persist results and terminal state atomically
-> Commit
-> Publish dependent work when required
```

Preserve durable recovery paths and verify duplicate delivery.

## Backend Verification

- Exercise changed APIs through their normal entry points.
- Check applicable response, validation, authentication and authorization cases.
- Exercise changed migrations on a confirmed disposable database, including applicable rollback behavior.
- Verify affected transaction, concurrency, retry and completion behavior.
- Check supported database drivers where behavior differs.
- Record actual results and outstanding checks.

## Refactor Mode

- Establish inputs, outputs, errors, side effects, ordering, state transitions and persistence behavior before editing.
- Trace direct, dynamic and indirect consumers before removing code.
- Preserve transaction boundaries, lock order, query semantics and exception precedence.
- Preserve response contracts, retry behavior and after-commit semantics.
- Compare the resulting behavior against the baseline.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The UI prevents invalid requests | Enforce invariants and authorization on the server |
| A transaction prevents every race | Verify locking, constraints and rechecks |
| Old logic prevents breakage | Follow the approved replacement policy |
| Similar code needs a shared manager | Verify shared responsibility first |
| The queue runs only once | Account for duplicate delivery |
| Changing the test makes it pass | Establish the approved behavior |
| A bug fix belongs in the refactor | Authorize behavioral changes separately |

## Red Flags

- Unscoped ownership queries or untrusted mass assignment.
- Business rules duplicated across layers.
- Persistent state changes outside required transactions.
- Completion workflows that can execute twice.
- Hidden serializer queries, N+1 queries or unstable pagination.
- Obsolete compatibility branches or weakened validation.
- Unauthorized migration or destructive database operations.

## Data operations

Obtain explicit authorization before migrations, seeding, resets or destructive changes involving real databases. Verify isolation, connection and synthetic data before treating a test database as disposable. If the user named or established it, confirm disposability before migration, seeding or reset. Obtain explicit authorization before correcting live data.

## Verification

- [ ] For changed project files, obtain an explicit engineering verdict on the final diff and any separately applicable review evidence before reporting overall completion. Include the verdict in the final report separately from check results. Report outstanding evidence.
- [ ] When the change triggers a security review, obtain its assessment of the final affected paths before reporting overall completion. Include the security assessment separately from the engineering verdict. Identify a blocked assessment as outstanding.

- [ ] Confirm the delivered behavior meets the applicable acceptance criteria through affected entry points and respects established layer and feature ownership. Check that planned endpoints exist and affected contracts, consumers and business rules agree.
- [ ] Verify affected validation, authentication, authorization and failure paths. Check that affected data operations preserve invariants and historical semantics, including migration and rollback where applicable.
- [ ] Confirm superseded implementations within scope are removed and affected callers use the intended implementation.
- [ ] Run the applicable covering checks and record their results, outstanding checks and blockers.
