---
name: frontend-ui-engineering
description: Implement, correct and refactor application code that runs only in the client or the interface it presents, including screens, components, forms, client state, routing, layout, styling, accessibility and interface states.
---

# Frontend UI Engineering

## Overview

Deliver correct, maintainable client code and a consistent, accessible interface that preserve the established feature architecture and visual language. The client presents authoritative server state; it does not define business rules.

## Prerequisites

Read the affected project and nested instructions.

## When to Use

- The action changes application code that runs only in the client or the interface it presents.
- The change affects screens, components, forms, client state or routing, layout, styling, accessibility, interface text or interface states.
- The client needs to consume an agreed service contract, or a failure has a supported cause in client application code.

## When Not to Use

- The action changes a shared API contract or implements or changes a third-party integration, including provider clients and webhook adapters.

- The action changes application code that runs outside the client. This includes code shared by the client and server.
- The action delivers a maintained test or fixture as a standalone result.

## Reference navigation

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when this skill is activated. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Client design and conventions for frontend work. Add affected structure, state, routing, security, UI and test sections and matching project-type add-ons from Navigation. |
| [API and Routing](references/BEST_PRACTICES.md#api-and-routing) | Changing client transport, endpoint use, sessions, CSRF or navigation. |
| [Browser Verification](references/WORKFLOW.md#browser-verification) | Verifying a changed browser flow. |
| [Diagnostic Signals](references/BEST_PRACTICES.md#diagnostic-signals) | Source or observations suggest a defect pattern in this skill's area. |
| [Practical guidance](references/BEST_PRACTICES.md#practical-guidance) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [Refactor Mode](references/WORKFLOW.md#refactor-mode) | Performing an authorized refactor. |
| [Reporting](references/WORKFLOW.md#reporting) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [Technology-Specific Guidance](references/BEST_PRACTICES.md#technology-specific-guidance) | Working in a framework or stack covered by this reference. |
| [The Five Principles](references/BEST_PRACTICES.md#the-five-principles) | Designing, implementing, modifying, troubleshooting or reviewing client behavior covered by these principles. |
