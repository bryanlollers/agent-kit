---
name: api-and-integration
description: Implement shared API contracts and third-party integrations, including versioned schemas, provider clients and webhook adapters. Use for changes at these boundaries.
---

# API and Integration

## Overview

Keep service contracts consistent across producers and consumers. Keep provider-specific payloads, credentials and failure handling at the integration boundary.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Read the applicable sections of this skill's [references/BEST_PRACTICES.md](references/BEST_PRACTICES.md), including **Official provider sources** for third-party work. Read the applicable project instructions and agreed contracts. Apply the framework and library evidence rules in TASK_LIFECYCLE.md section 1.

## When to Use

- The action changes a shared API contract or implements or changes a third-party integration, including provider clients and webhook adapters.

## When Not to Use

- The action implements a first-party handler against an agreed contract or changes its business rules, authorization or persistence.
- The action consumes an agreed contract in a client feature or changes its user-facing states.

## Ownership

Own shared request and response schemas, wire formats, version compatibility, provider clients, and inbound webhook adapters. Keep business decisions with the owning application feature.

## Reference navigation

Read [Workflow](references/WORKFLOW.md) before executing this skill. Read the applicable sections of [Best Practices](references/BEST_PRACTICES.md). Load supporting references when their topics apply, including any referenced by the procedure; read Reporting before handover or final reporting. Resolve shared task rules in Skill Master's references and backlog intake rules in Backlog Management's references, not in this skill's local workflow.

- [WORKFLOW](references/WORKFLOW.md): Work Procedure; Completion Checklist.
- [REPORTING](references/REPORTING.md): Reporting.
