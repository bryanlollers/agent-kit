---
name: backend-engineering
description: Implement, correct and refactor server-side and other non-client application code, such as first-party API handlers, middleware, validation, authorization, sessions, caching, persistence, migrations, transactions, jobs, queues, business rules, libraries, command-line tools and scripts. Use for first-party handlers, business rules and other non-client application code.
---

# Backend Engineering

## Overview

Deliver correct server-side implementations using the framework's native facilities and the approved architecture. Preserve transaction integrity, persistence semantics and API contracts, and keep each business rule in one authoritative place.

## Prerequisites

Read the affected project and nested instructions.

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

## Reference navigation

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when this skill is activated. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Server design and conventions for backend work. Add the affected layer, verification and matching project-type sections from Navigation. |
| [API_HANDLERS.md](references/API_HANDLERS.md) | Implementing or changing first-party handlers. |
| [DIAGNOSTIC_SIGNALS.md](references/DIAGNOSTIC_SIGNALS.md) | Source or observations suggest a defect pattern in this skill's area. |
| [GUIDANCE.md](references/GUIDANCE.md) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [PERSISTENCE_AND_MIGRATIONS.md](references/PERSISTENCE_AND_MIGRATIONS.md) | Changing stored state, transactions or migrations. |
| [QUEUES_AND_COMPLETION.md](references/QUEUES_AND_COMPLETION.md) | Changing workers, job dispatch or completion semantics. |
| [REFACTOR_MODE.md](references/REFACTOR_MODE.md) | Performing an authorized refactor. |
| [REPORTING.md](references/REPORTING.md) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [TECHNOLOGY_SPECIFIC_GUIDANCE.md](references/TECHNOLOGY_SPECIFIC_GUIDANCE.md) | Working in a framework or stack covered by this reference. |
| [THE_FIVE_PRINCIPLES.md](references/THE_FIVE_PRINCIPLES.md) | Designing, implementing, modifying, troubleshooting or reviewing server behavior covered by these principles. |
