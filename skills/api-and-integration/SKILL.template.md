---
name: api-and-integration
description: Implement shared API contracts and third-party integrations, including versioned schemas, provider clients and webhook adapters. Use for changes at these boundaries.
---

# API and Integration

## Overview

Keep service contracts consistent across producers and consumers. Keep provider-specific payloads, credentials and failure handling at the integration boundary.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Read the applicable sections of this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md), including **Official provider sources** for third-party work. Read the applicable project instructions and agreed contracts. Apply the framework and library evidence rules in WORKFLOW.md section 1.

## When to Use

- The action changes a shared API contract or implements or changes a third-party integration, including provider clients and webhook adapters.

### When Not to Use

- The action implements a first-party handler against an agreed contract or changes its business rules, authorization or persistence.
- The action consumes an agreed contract in a client feature or changes its user-facing states.

## Ownership

Own shared request and response schemas, wire formats, version compatibility, provider clients, and inbound webhook adapters. Keep business decisions with the owning application feature.

## Work Procedure

1. Read the agreed contract and any evidence from earlier BUILD actions. Trace affected producers, consumers and supported versions. Use the backtracking rules in WORKFLOW.md section 1 to resolve discrepancies.
2. Update the authoritative contract artifacts and third-party adapters in scope. Apply the relevant Best Practices to the contract and adapters.
3. Check the contract and adapters at the current slice's boundary. Exercise applicable integration success and failure cases through the normal entry point, including invalid signatures and duplicate deliveries for webhooks. Record which checks used a sandbox or a local substitute and what dependent slices still need to verify.
4. Record contract and adapter locations, compatibility implications and checks at handover.

## Completion Checklist

- [ ] The shared contract and affected producers and consumers agree.
- [ ] Supported versions and any approved breaking changes are accounted for.
- [ ] Applicable provider failure and webhook delivery cases have covering evidence.

## Reporting

Report changed contracts and integrations, affected consumers, compatibility implications and verification status.
