---
name: backend-engineering
description: Implement, correct and refactor server-side and other non-client application code, such as first-party API handlers, middleware, validation, authorization, sessions, caching, persistence, migrations, transactions, jobs, queues, business rules, libraries, command-line tools and scripts. Use for first-party handlers, business rules and other non-client application code.
---

# Backend Engineering

## Overview

Deliver correct server-side implementations using the framework's native facilities and the approved architecture. Preserve transaction integrity, persistence semantics and API contracts, and keep each business rule in one authoritative place.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [references/BEST_PRACTICES.md](references/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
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

## Reference navigation

Read [Workflow](references/WORKFLOW.md) before executing this skill. Read the applicable sections of [Best Practices](references/BEST_PRACTICES.md). Load supporting references when their topics apply, including any referenced by the procedure; read Reporting before handover or final reporting. Resolve shared task rules in Skill Master's references and backlog intake rules in Backlog Management's references, not in this skill's local workflow.

- [WORKFLOW](references/WORKFLOW.md): Work Procedure; Completion Checklist.
- [REPORTING](references/REPORTING.md): Reporting.
- [GUIDANCE](references/GUIDANCE.md): Common Rationalizations; Red Flags.
- [THE FIVE PRINCIPLES](references/THE_FIVE_PRINCIPLES.md): The Five Principles.
- [DIAGNOSTIC SIGNALS](references/DIAGNOSTIC_SIGNALS.md): Diagnostic Signals.
- [API HANDLERS](references/API_HANDLERS.md): API Handlers.
- [PERSISTENCE AND MIGRATIONS](references/PERSISTENCE_AND_MIGRATIONS.md): Persistence and Migrations.
- [QUEUES AND COMPLETION](references/QUEUES_AND_COMPLETION.md): Queues and Completion.
- [TECHNOLOGY SPECIFIC GUIDANCE](references/TECHNOLOGY_SPECIFIC_GUIDANCE.md): Technology-Specific Guidance.
- [REFACTOR MODE](references/REFACTOR_MODE.md): Refactor Mode.
