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
| [API Handlers](references/WORKFLOW.md#api-handlers) | Implementing or changing first-party handlers. |
| [Diagnostic Signals](references/BEST_PRACTICES.md#diagnostic-signals) | Source or observations suggest a defect pattern in this skill's area. |
| [Practical guidance](references/BEST_PRACTICES.md#practical-guidance) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [Persistence and Migrations](references/BEST_PRACTICES.md#persistence-and-migrations) | Changing stored state, transactions or migrations. |
| [Queues and Completion](references/BEST_PRACTICES.md#queues-and-completion) | Changing workers, job dispatch or completion semantics. |
| [Refactor Mode](references/WORKFLOW.md#refactor-mode) | Performing an authorized refactor. |
| [Reporting](references/WORKFLOW.md#reporting) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [Technology-Specific Guidance](references/BEST_PRACTICES.md#technology-specific-guidance) | Working in a framework or stack covered by this reference. |
| [The Five Principles](references/BEST_PRACTICES.md#the-five-principles) | Designing, implementing, modifying, troubleshooting or reviewing server behavior covered by these principles. |
