# Backend Engineering Best Practices

Engineering standards for server code: routes, validation, use cases, persistence, jobs and configuration.

## Navigation

| Read when | Sections |
|---|---|
| Any backend task | [1. Server design](#1-server-design), [2. Server conventions](#2-server-conventions), [9. Refactoring](#9-refactoring), [10. Testing](#10-testing) |
| The affected server layers | [3. Server layers](#3-server-layers), [4. Authorization and security](#4-authorization-and-security), [5. Persistence](#5-persistence), [6. Queues and scheduling](#6-queues-and-scheduling), [7. API](#7-api), [8. Containers and configuration](#8-containers-and-configuration), [11. Caching and sessions](#11-caching-and-sessions) |
| Creating the server in a new project | [12. New-project defaults](#12-new-project-defaults) |
| Adding endpoints, jobs or calls to external services | [13. Observability](#13-observability) |
| Each matching project type, alongside the numbered sections | [A1. Libraries and SDKs](#a1-libraries-and-sdks), [A2. Command-line tools](#a2-command-line-tools), [A3. Data pipelines and batch jobs](#a3-data-pipelines-and-batch-jobs), [A4. Backends for mobile apps](#a4-backends-for-mobile-apps) |

<a id="1-shared-principles"></a>

## 1. Server design

- Keep server responsibilities separate. Use focused functions, descriptive names, guard clauses and comments that explain constraints. Extract shared behavior when it has one responsibility. Keep independent domains separate even when their code looks alike.
- Give data definitions, rules and contracts one authoritative source. Shape API responses from that source. Resolve defects at their cause and preserve validation and error reporting.

## 2. Server conventions

For unspecified or uncertain server behavior, check the framework, runtime or data store's official reference for the version in use. Use it to verify details such as middleware ordering, transaction semantics and queue delivery.

Use the framework's native validation, ORM, transactions, exceptions and dependency injection rather than hand-built equivalents. Reads never write: no hidden side effects in getters, queries or serializers.

Follow the project's formatter and linter. Use named constants and closed types for fixed values and sets. Avoid behavior-switching flags, unsafe casts, needless inheritance and deprecated APIs. Add packages only for a demonstrated need and preserve lockfile integrity without unrelated upgrades.

## 3. Server layers

Request flow: entry point -> input validation -> handler -> use case -> domain rules + persistence -> response shaping. Background jobs and commands call the same use case as the request path.

| Layer | Owns | Must not |
|---|---|---|
| Routes / entry points | Endpoints, middleware, rate limits | Contain logic |
| Input validation | Validation and normalization | Enforce domain invariants on its own |
| Handlers / controllers | Call use cases, return responses | Run queries, business rules or transactions |
| Use cases | Workflow, transaction boundary | Depend on request or response objects |
| Domain rules | Formulas, rules, reference data | Touch I/O, queues or the clock where results must be reproducible |
| Models / entities | Relationships, mapping, model-owned behavior | Orchestrate workflows; hide writes in reads |
| Response shaping | Output format | Run hidden queries or recompute rules |
| Jobs / commands | Invoke use cases | Duplicate use-case logic |

No repositories that only wrap the ORM, and no generic "manager" classes. Non-trivial reads (filtering, pagination, joins across modules) go in a read use case named for its purpose; it never mutates state.

**Single write paths.** Data with invariants (balances, counters, notifications, timed completions) has one owning write path; every caller uses it.

## 4. Authorization and security

- An application with user accounts or per-user data, has authentication from its first build: sign-in, sign-out and current-user endpoints built on the framework's authentication facility, with registration or invited accounts as the request describes. Every other route sits behind it.
- Every authenticated route sits behind the authentication layer.
- Where records have an owner (user, account, tenant), load them through it so foreign IDs return 404. Add explicit policies when authorization depends on more than ownership.
- Enforce business eligibility on the server; client guards and disabled buttons are not security.
- No mass assignment of untrusted input; bound parameters for raw SQL.
- Keep session regeneration on login, invalidation on logout, and rate limits on auth and password endpoints.
- Never expose secrets, stack traces or internals. API errors use one consistent error shape.
- Development-only tools and pages stay unreachable in production.

## 5. Persistence

**Schema.** Migrations only, with correct types, nullability, foreign keys, unique constraints, and indexes for real queries. Protect the data invariants at the database level where possible.

**Data conversion.** When a rename or retirement leaves old values in stored data, convert them once in a migration, then delete every runtime translation. Such a migration:

- uses the query builder or SQL (not models), so it stays valid as models change;
- runs in a transaction and chunks large tables;
- states what it converts and whether it can be undone;
- records any user-visible loss;
- needs explicit authorization before it runs against a real database.

**Queries.** Avoid N+1 queries, select needed columns, paginate with stable ordering, and use database-specific features only when they clearly help.

**Transactions and locking.**

- The coordinating use case owns the transaction, with retries on deadlock.
- Lock in one consistent order: the aggregate root first, then child rows.
- Recheck mutable conditions after locking; change balances only under the root lock.
- Keep transactions short, with no network calls; publish queue work **after commit**.
- Idempotent requests use a client key plus request hash; the same key with a different payload returns a conflict.
- Side effects inside a transaction must be database writes that roll back with it, or be deferred until after commit.

## 6. Queues and scheduling

- The database is the durable record; the queue only carries jobs. A lost job must never lose work.
- Jobs pass IDs, recheck state, are safe to run twice, and call the same use case as recovery.
- Worker timeout is shorter than queue retry visibility.
- Scheduled sweeps process bounded batches in stable order, isolate per-row failures, and prevent overlapping runs.
- Timed completions are finished by their owner's single completion method. Sweeps and any on-request completion both call it, before any check that depends on the completed state; never reimplement it.

## 7. API

Implement the agreed API contract using the framework's API routing, resource controllers and response resources, such as Laravel's `routes/api.php`, `Route::apiResource` and API Resources.

## 8. Containers and configuration

Keep health checks, readiness dependencies, named data volumes, loopback-only ports and a non-root runtime user. Read environment values through configuration; no secrets in source or images. Deploy only through the project's established deployment path.

## 9. Refactoring

Observable behavior here: inputs, outputs, errors, side effects, ordering, and transaction and lock boundaries. Moving a query can change loading, lock timing or visibility; check them.

Separate behavior changes from refactors and obtain approval for changed behavior. For an approved replacement, update the authoritative implementation first, remove superseded code, then update consumers. Convert retired stored values once under section 5 and preserve historical records. Add compatibility adapters or runtime mappings only when requested or required by the applicable project-type add-on.

## 10. Testing

Use integration or feature tests for contracts, authentication, ownership, validation, persistence, idempotency and background jobs, including concurrent and repeated requests. Assert observable outcomes with deterministic fixtures and a controlled clock. Mock external boundaries. Test success, failure and edge cases, including both sides of deadlines and thresholds. Where practical, show a regression test failing before the fix.

---

## 11. Caching and sessions

- Cache only with a recorded key, lifetime and invalidation rule. Never cache responses that vary by user without the user in the key.
- Keep session state in the framework's session facility. Expire and rotate sessions on sign-in, sign-out and privilege changes.
- Make cached and session data safe to lose: a miss or expiry falls back to the source of truth.

## 12. New-project defaults

Use these when the request and the stack's own conventions leave a choice open. Record each default used as an assumption the user can change.

| Concern | Default |
|---|---|
| API shape | Use the agreed API contract |
| Authentication | Built in the first slice with the framework's facility, as in section 4. For a browser client on the same site, cookie sessions with CSRF protection, such as Laravel Sanctum's SPA mode; for mobile or third-party clients, revocable tokens |
| Accounts | Sign-in, sign-out and current user. Self-registration only when the request describes public sign-up; otherwise seeded or invited accounts |
| Data ownership | As the request or the user's answer sets it: per user, per team or account, or shared across the application. Never assume one; when the request leaves it open, it is a choice to ask the user |
| Lists | Paginated from the first version, with stable ordering |
| Errors | The framework's JSON error format, used for every error |
| Time | UTC storage and ISO-8601 output |
| Schema and data | Migrations for every table; seeders or factories for development data, kept apart from production |
| Configuration | Environment values read through configuration, with a committed example environment file without secrets |
| Containers | The database in a container with a named volume and health check, as in section 8 |
| Tests | A feature test per endpoint covering success, validation failure and unauthenticated access |

## 13. Observability

- Instrument as you build. Each new endpoint, job or external call answers: did it happen, how often does it fail, and where did the time go.
- Log structured events with a stable event name and fields, through the framework's logger. Never log secrets, tokens or personal data.
- Give each request a correlation ID at the entry point and carry it into logs, jobs and outgoing calls.
- Track rate, errors and duration for each endpoint and external dependency. Keep metric labels low-cardinality: no user IDs, raw URLs or free text.
- Log levels have meanings: error needs action, warning needs a look, info records normal events.

## Add-ons by project type

### A1. Libraries and SDKs

Code that other projects depend on. The public API is a contract with users you can't see.

- **Define the public surface explicitly:** export only what users need; mark everything else internal using the language's mechanism (module exports, visibility modifiers, a leading underscore, an `internal` package). Anything public is a commitment.
- **Semantic versioning:** a breaking change to the public API (removed or renamed symbols, changed signatures, types, defaults, error types or documented behavior) needs a major version. New features are minor; fixes are patch. Changing the public API, or releasing a breaking change, is an approved-behavior change.
- **Deprecate before removing:** mark the old API deprecated with a pointer to the replacement and keep it for at least one minor release, unless the user approves an immediate break. This is the exception to "no compatibility layers": published APIs have users who can't migrate instantly.
- **Minimal, permissive dependencies:** every dependency becomes your users' dependency. Prefer none; use broad version ranges for runtime dependencies; keep development-only tools out of the runtime requirements.
- **No global side effects:** importing the library must not change global state, read configuration files, open connections or write output. Users configure behavior explicitly.
- **Errors users can handle:** throw or return documented error types, never exit the process, never print to standard output or error unless that is the library's purpose; leave logging to the caller.
- **Support matrix:** state the supported language and runtime versions, and test against the oldest and newest of them.
- **Documented API:** every public symbol has a docstring or comment with parameters, return value, errors and an example where useful; changes to the public API update the docs and the changelog in the same change.
- **Tests at the boundary:** test through the public API as a user would; tests that import internals are allowed but must not be the only coverage.

### A2. Command-line tools

Programs people run in terminals and scripts.

- **Predictable interface:** conventional flags (`--help`, `--version`, long options with short forms for common ones), consistent naming, and `--help` output that shows usage and examples. Treat flags, arguments, output formats and exit codes as a public API (see A1 on breaking changes).
- **Exit codes mean something:** 0 for success, non-zero for failure, distinct codes for distinct failure kinds where callers need them; document them.
- **Streams:** results to standard output, diagnostics and errors to standard error, so output can be piped. Offer a machine-readable format (e.g. `--json`) for output that scripts consume, and keep it stable.
- **Safe by default:** destructive operations ask for confirmation in interactive use and support `--yes` / `--force` for scripts; offer `--dry-run` where changes are significant. Never prompt when input isn't a terminal; fail with a clear message instead.
- **Clear errors:** say what went wrong, why, and what to do next, without stack traces unless a `--verbose` or debug flag is set.
- **Configuration precedence:** flags override environment variables, which override configuration files, which override defaults. Document where configuration files live; follow platform conventions.
- **Portability:** handle paths, line endings, encodings and terminals across the operating systems you support; respect `NO_COLOR` and disable color when output isn't a terminal.
- **Fast startup:** avoid heavy work at start-up; load what a command needs when it runs.
- **Tests:** run the tool as a user would (arguments in, exit code and output out), including error paths and non-interactive use.

### A3. Data pipelines and batch jobs

Jobs that extract, transform and load data, on a schedule or on demand.

- **Idempotent runs:** re-running a job for the same input or time window produces the same result without duplicates. Write with upserts or replace whole partitions; never append blindly.
- **Explicit run parameters:** each run takes its window or input set as parameters (e.g. a date), so any period can be backfilled or re-run. Never read "now" inside transformation logic; pass it in.

- **Validate at the edges:** check input schemas, row counts, nulls and value ranges before processing, and outputs before publishing. Fail loudly on contract violations instead of passing bad data downstream.
- **Atomic publishing:** write to a staging location, validate, then swap or commit, so consumers never see partial output.
- **Schema evolution:** version schema changes and preserve downstream compatibility unless an approved breaking change accounts for the affected consumers.
- **Lineage and reproducibility:** record each run's inputs, code version, parameters and output location. Pin dependency and tool versions so a past run can be reproduced.
- **Bounded resources:** process in chunks or partitions; don't load unbounded data into memory; set timeouts and retries with backoff on external sources.
- **Data protection:** handle personal and sensitive data according to the project's rules; never copy production data into development or test environments without explicit approval; mask or synthesize test data.
- **Observability:** log run start, end, row counts and durations; alert on failures and on unusual volumes.
- **Tests:** small, fixed fixture datasets with known expected output; tests for empty input, late or duplicate records, and schema drift.

### A4. Backends for mobile apps

- **Old app versions stay in use.** Keep APIs compatible with every supported app version unless an approved breaking change accounts for those versions. Provide a minimum-supported-version check so the app can force an update.
- **Unreliable clients:** expect retries, duplicates and out-of-order requests from apps on poor networks; mutating endpoints accept idempotency keys (section 5).
- **No trust in the binary:** never rely on secrets embedded in the app; the binary can be inspected.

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

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| The UI prevents invalid requests | Enforce authorization and invariants on the server |
| A transaction alone prevents every race | Verify locking, constraints and rechecks |
| The old logic is needed to avoid breakage | Follow approved replacement policy and update consumers |
| Similar code should share a manager | Verify shared responsibility and domain ownership first |
| The queue runs only once | Design retryable workflows for duplicate delivery |
| The test passes after changing the expected value | Establish whether approved behavior actually changed |
| This bug fix can be hidden in the refactor | Classify and authorize behavioral changes separately |

### Red Flags

- Unscoped ownership queries or mass assignment of untrusted input.
- Independent formulas in controllers, serializers or consumers.
- Balance or value changes outside the required transaction.
- Jobs that can complete the same work twice.
- Hidden serializer queries, N+1 patterns or unstable pagination.
- Obsolete compatibility branches, unauthorized schema resets or weakened validation.
- Migrations executed without authorization.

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
