---
name: api-and-integration
description: Implement shared API contracts and third-party integrations, including versioned schemas, provider clients and webhook adapters. Use for changes at these boundaries.
---

# API and Integration

## Overview

Keep service contracts consistent across producers and consumers. Keep provider-specific payloads, credentials and failure handling at the integration boundary.

## Prerequisites

Read project instructions and agreed contracts. Apply the framework and library evidence rules in TASK_LIFECYCLE.md.

## When to Use

- The action changes a shared API contract or implements or changes a third-party integration, including provider clients and webhook adapters.

## When Not to Use

- The action implements a first-party handler against an agreed contract or changes its business rules, authorization or persistence.
- The action consumes an agreed contract in a client feature or changes its user-facing states.

## Ownership

Own shared request and response schemas, wire formats, version compatibility, provider clients, and inbound webhook adapters. Keep business decisions with the owning application feature.

## Reference navigation

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when this skill is activated. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Contract, provider client or webhook changes. Always read Official provider sources for third-party work. |
| [Reporting](references/WORKFLOW.md#reporting) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
