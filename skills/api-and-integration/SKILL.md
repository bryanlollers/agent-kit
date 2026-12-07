---
name: api-and-integration
description: Implements shared API contracts and third-party integrations, including versioned schemas, provider clients and webhook adapters. Use when an action changes a shared API contract or adds or changes a third-party integration.
---

# API and Integration

## Overview

Keep service contracts consistent across producers and consumers. Keep provider-specific payloads, credentials and failure handling at the integration boundary.

## Prerequisites

Read `references/BEST_PRACTICES.md` in full before proceeding.

## When to Use

- The action changes a shared API contract or implements or changes a third-party integration, including provider clients and webhook adapters.

### When Not to Use

- The action implements a first-party handler against an agreed contract or changes its business rules, authorization or persistence.
- The action consumes an agreed contract in a client feature or changes its user-facing states.

## Ownership

Own shared request and response schemas, wire formats, version compatibility, provider clients, and inbound webhook adapters. Keep business decisions with the owning application feature.

## Process

1. Compare the agreed interface requirements with current implementation and check evidence. Trace affected producers, consumers and supported versions. Surface discrepancies and resolve blocking contract decisions before changing dependent behavior.
2. Update the authoritative contract artifacts and third-party adapters in scope. Apply the relevant Best Practices to the contract and adapters.
3. Check the contract and adapters at the affected boundary. Exercise applicable success and failure cases through the normal entry point, including invalid signatures and duplicate webhook deliveries. Identify the environment or substitute used and any consumer checks still needed.
4. Report the authoritative contract and adapter locations, compatibility implications, actual results and unresolved prerequisites.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| Consumers will adapt to the new field | Producers, consumers and supported versions must agree before the contract changes |
| The provider works the way I remember | Use the provider's official reference for the version in use |
| Webhooks arrive once and in order | Providers retry and reorder deliveries; handle duplicates and invalid signatures |
| The business decision is simpler inside the adapter | Business rules stay with the owning feature |

## Red Flags

- A contract changed without tracing producers, consumers and supported versions.
- Provider payloads or credentials leaking past the integration boundary.
- No evidence for failure, retry, duplicate or invalid-signature cases.
- A breaking change made without approval or a version strategy.

## Verification

- [ ] The shared contract and affected producers and consumers agree.
- [ ] Supported versions and any approved breaking changes are accounted for.
- [ ] Applicable provider failure and webhook delivery cases have covering evidence.
