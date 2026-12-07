---
name: api-and-integration
description: Implement shared API contracts and third-party integrations, including versioned schemas, provider clients and webhook adapters. Use for changes at these boundaries.
---

# API and Integration

## Overview

Keep service contracts consistent across producers and consumers. Keep provider-specific payloads, credentials and failure handling at the integration boundary.

## Prerequisites

Use the requested contract or integration change, current schemas and adapters, affected producers and consumers, and the applicable [Best Practices](references/BEST_PRACTICES.md). For third-party work, read **Official provider sources**. For uncertain framework or library behavior, cite official documentation for the installed version and flag what remains unverified.

## When to Use

- The action changes a shared API contract or implements or changes a third-party integration, including provider clients and webhook adapters.

### When Not to Use

- The action implements a first-party handler against an agreed contract or changes its business rules, authorization or persistence.
- The action consumes an agreed contract in a client feature or changes its user-facing states.

## Ownership

Own shared request and response schemas, wire formats, version compatibility, provider clients, and inbound webhook adapters. Keep business decisions with the owning application feature.

## Work Procedure

1. Compare the agreed interface requirements with current implementation and check evidence. Trace affected producers, consumers and supported versions. Surface discrepancies and resolve blocking contract decisions before changing dependent behavior.
2. Update the authoritative contract artifacts and third-party adapters in scope. Apply the relevant Best Practices to the contract and adapters.
3. Check the contract and adapters at the affected boundary. Exercise applicable success and failure cases through the normal entry point, including invalid signatures and duplicate webhook deliveries. Identify the environment or substitute used and any consumer checks still needed.
4. Report the authoritative contract and adapter locations, compatibility implications, actual results and unresolved prerequisites.

## Completion Checklist

- [ ] The shared contract and affected producers and consumers agree.
- [ ] Supported versions and any approved breaking changes are accounted for.
- [ ] Applicable provider failure and webhook delivery cases have covering evidence.

## Reporting

Report changed contracts and integrations, affected consumers, compatibility implications and verification status.
