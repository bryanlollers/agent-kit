---
name: api-and-integration
description: Implements shared API contracts and third-party integrations, including versioned schemas, provider clients and webhook adapters. Use when an action changes a shared API contract or adds or changes a third-party integration.
---

# API and Integration

## Overview

Keep service contracts consistent across producers and consumers. Keep provider-specific payloads, credentials and failure handling at the integration boundary.

## Prerequisites

- Read `references/BEST_PRACTICES.md` in full before proceeding.

## When to Use

- Creating or changing shared API contracts.
- Implementing or changing third-party integrations.
- Implementing or changing provider clients or webhook adapters.

### When Not to Use

- The action implements a first-party handler against an agreed contract or changes its business rules, authorization or persistence.
- The action consumes an agreed contract in a client feature or changes its user-facing states.

## Ownership

Own shared request and response schemas, wire formats, version compatibility, provider clients, and inbound webhook adapters. Keep business decisions with the owning application feature.

## Process

1. Inspect affected contracts, producers, consumers, adapters and supported versions.
2. Confirm interface requirements and compatibility expectations. Resolve blocking contract decisions before implementation.
3. For third-party integrations, verify applicable behavior against official provider documentation for the version in use.
4. Identify affected contract artifacts, adapters and consumers.
5. Write covering tests where needed, then implement the contract or integration changes according to Best Practices.
6. Run covering checks through the affected boundaries. Exercise applicable success, failure, retry, duplicate delivery and invalid-signature cases.
7. Correct supported in-scope defects and rerun affected checks.
8. Complete **Verification** and report authoritative contract and adapter locations, compatibility implications, provider sources, test environments, actual results and remaining gaps.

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

- [ ] Authoritative contract artifacts and adapter locations are identified.
- [ ] Shared contracts and affected producers and consumers agree.
- [ ] Supported versions and approved breaking changes are accounted for.
- [ ] Applicable provider behavior is confirmed by official version-specific sources.
- [ ] Applicable success, failure, retry and webhook delivery cases have covering evidence.
- [ ] Covering checks are executed and results recorded.
- [ ] Test environments, substitutes and outstanding consumer checks are recorded.
