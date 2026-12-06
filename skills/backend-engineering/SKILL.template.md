---
name: backend-engineering
description: Implement, correct and refactor server-side and other non-client application code, such as first-party API handlers, middleware, validation, authorization, sessions, caching, persistence, migrations, transactions, jobs, queues, business rules, libraries, command-line tools and scripts. Use for first-party handlers, business rules and other non-client application code.
---

# Backend Engineering

## Overview

Deliver correct server-side implementations using the framework's native facilities and the approved architecture. Preserve transaction integrity, persistence semantics and API contracts, and keep each business rule in one authoritative place.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The project's own documentation for the area, and applicable nested instructions.

## When to Use

- The action changes application code that runs outside the client. This includes code shared by the client and server.
- The change affects first-party API handlers, middleware, business rules, persistence, database policies or migrations, background jobs, libraries, application scripts or data pipelines.
- The change affects framework settings that one feature's code depends on, such as authentication, session or CORS settings for sign-in.
- A failure has a supported cause in non-client application code.

## When Not to Use

- The action changes a shared API contract or implements or changes a third-party integration, including provider clients and webhook adapters.

- The action changes application code that runs only in the client or the interface it presents.
- The action changes project setup or shared configuration used to build, run, test or operate the project.
- The action delivers a maintained test or fixture as a standalone result.
- The action assesses a security risk or measures performance.

## Work Procedure

1. Trace the affected entry point, owning rules and consumers. For a new or changed API handler, check the agreed contract before implementation.
2. Write any tests needed to cover the change, then implement the change.
3. Run the covering checks. For a changed API, check the response and relevant validation, authentication and authorization cases through the normal entry point. Resolve failures under WORKFLOW.md section 1.
4. Before handing off to an affected consumer, record the authoritative contract location, what changed, and the checks and results that support it. Record any outstanding check with its status under WORKFLOW.md section 1.

## The Five Principles

### 1. Keep Responsibilities in Their Owning Layer

| Layer | Responsibility |
|---|---|
| Routes / middleware | HTTP entry and cross-cutting HTTP concerns |
| Input validation | Validation and normalization |
| Authorization | Owner-scoped resource loading; policies where approved |
| Controllers | HTTP coordination |
| Use cases | Orchestration and transaction ownership |
| Domain modules | Business rules, catalogs and rule versions |
| Models / ORM | Persistence, relationships and model-owned behavior |
| Serializers | Response transformation |
| Jobs / commands | Invocation of application workflows |

Before creating server files in a new project, list the API resources the request implies, their routes and the feature directory each one owns, and the authentication endpoints the application needs. Compare the list with the planned layout and add anything missing before writing code. A request described as simple or small still gets this list.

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
| Separate client calls server-rendered routes or receives HTML | API contract | Serve JSON from versioned REST resource routes |
| Routes reachable without sign-in in an app with user data | Authentication layer | Put the routes behind the framework's authentication |
| Legacy flag selects obsolete logic | Approved target and consumers | Replace within authorized scope |
| Catalog values repeated in seeders | Definition ownership | Derive seed data from the authoritative catalog |

## API Handlers

| Avoid | Prefer |
|---|---|
| `return Contact::all();` | A paginated query, scoped to the owner where records have one, shaped by a response resource |
| Routes registered outside the authentication middleware | Only sign-in and public routes outside it |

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

## Technology-Specific Guidance

- Follow the project's existing layout first. Map each layer in the table above to the framework's own facility, such as its request validation, policy or guard, serializer or response DTO, and queue workers. Don't carry names over from another framework.
- Where the framework leaves structure open, give each feature its own directory or package for its handlers, validation, service, response shapes, jobs and tests.
- Give each feature one service with one public method per workflow. Controllers, jobs and commands call it; a method that only forwards to the ORM doesn't belong in it.
- Validate input with a dedicated request or DTO type that rejects unknown fields, and pass only validated data to services.
- Build responses from explicit fields; never return raw ORM entities.
- Queue jobs after the transaction commits, pass IDs and give each job a stable identity so duplicate delivery is safe.
- When a hosted backend such as Supabase or Firebase is the server, its database carries the layers: row-level security policies or security rules are the authorization layer, constraints and checks validate, and database functions or edge functions run workflows. Every table or collection clients can reach has policies. Privileged keys, such as Supabase's `service_role` key, stay in server-side code and never reach the client.
- Treat the framework's migrate, reset, wipe, push and seed commands as running migrations, seeders or destructive statements under the authorization rule in Persistence and Migrations.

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
- [ ] In a new project, the planned API resources, routes and authentication endpoints exist.
- [ ] Validation, authentication and, where records have owners, owner-scoped authorization remain enforced.
- [ ] Transactions, constraints, locking and retries preserve invariants.
- [ ] Approved rules and historical record semantics preserved.
- [ ] Migrations reviewed for every database driver and rollback; none executed without authorization.
- [ ] Superseded code within scope removed, and affected consumers have the current contract and its covering evidence.
- [ ] Covering checks run and reported accurately; checks not run (and why) identified.

## Reporting

For the final report, record changes, affected rules and contracts, material decisions, breaking changes, blockers and verification status.
