---
name: api-and-integration
description: Defines shared API contracts and implements third-party integrations. Use when changing request or response schemas, wire formats or API versions shared by producers and consumers, or when building or changing an external provider client or webhook adapter.
---

# API and Integration

## Goal and Why

| Goal | Why |
|---|---|
| Keep shared API contracts compatible across producers, consumers and supported versions. Handle provider-specific payloads, credentials and failures at the integration boundary. | Producers and consumers can deploy on different schedules. A response change can break a client even when server checks pass. Keeping provider behavior in the adapter limits the impact of provider changes. |

## Prerequisites

- Read `references/best-practices.md` in full.
- Before dependent implementation, establish the affected contract, supported versions and compatibility requirements. Resolve blocking contract decisions and confirm applicable provider assumptions against official documentation for the version in use.

## When to Use

- Creating or changing shared API contracts.
- Implementing or changing third-party integrations.
- Implementing or changing provider clients or webhook adapters.

### When Not to Use

- The action implements a first-party handler against an agreed contract or changes its business rules, authorization or persistence.
- The action consumes an agreed contract in a client feature or changes its user-facing states.

## Ownership

Own shared request and response schemas, wire formats, version compatibility, provider clients, and inbound webhook adapters. Business decisions belong to the owning application feature.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| Consumers will adapt to the new field | Producers, consumers and supported versions must agree before the contract changes |
| Webhooks arrive once and in order | Providers retry and reorder deliveries; handle duplicates and invalid signatures |
| The business decision is simpler inside the adapter | Business rules stay with the owning feature |

## Red Flags

- A contract changed without tracing producers, consumers and supported versions.
- Provider payloads or credentials leaking past the integration boundary.
- A breaking change made without approval or a version strategy.

## Verification

- [ ] For changed project files, obtain an explicit engineering verdict on the final diff and any separately applicable review evidence before reporting overall completion. Include the verdict in the final report separately from check results. Report outstanding evidence.

- [ ] Confirm the delivered contract or integration satisfies the requested behavior and agrees with the authoritative artifacts and affected producers and consumers, including applicable version requirements and approved breaking changes.
- [ ] Use current checks through affected boundaries, adding tests where coverage is missing. Cover applicable success, failure, retry, duplicate delivery and invalid-signature cases. Resolve confirmed in-scope defects and refresh affected evidence after corrections.
- [ ] Report the authoritative contract or adapter, affected producers and consumers, and compatibility implications for supported versions. Tie actual results to the affected boundaries, including the tested environment, applicable provider sources, any substitutes, and outstanding consumer checks or blockers.
