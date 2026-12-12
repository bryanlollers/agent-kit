# Server layers

## 3. Server layers

**Responsibility boundaries.** Preserve the established project structure while satisfying the following ownership boundaries. The layer names describe responsibilities, not a requirement to introduce new classes or directories.

Illustrative request flow: entry point -> input validation -> handler -> use case -> domain rules + persistence -> response shaping. Background jobs and commands call the same use case as the request path.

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

Reject repositories that only wrap the ORM and generic "manager" classes without a cohesive responsibility; they add indirection without a demonstrated benefit. Non-trivial reads (filtering, pagination, joins across modules) go in a read use case named for its purpose; it never mutates state.

**Single write paths.** Data with invariants (balances, counters, notifications, timed completions) has one owning write path; every caller uses it.
