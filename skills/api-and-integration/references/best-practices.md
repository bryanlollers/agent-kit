# API and Integration Best Practices

Set standards for shared wire contracts, compatibility and provider adapters. First-party handlers and client features implement the agreed contract within their own responsibilities. Keep business rules and eligibility decisions out of adapters.

## 1. API contracts

An agreed contract defines methods, paths, request and response shapes, errors, authentication and access requirements. Resolve conflicts in those expectations before dependent implementation.

**API architecture default.** When a separate client consumes a new server and no API architecture is established, prefer a REST API with JSON requests, responses and errors under a versioned prefix such as `/api/v1`. Preserve approved alternative contracts and rendering boundaries.

For REST contracts, use resource-oriented, versioned paths with correct verbs and status codes (`409` for state conflicts, `422` for validation). Use UTC ISO-8601 timestamps and expose server time where the client shows countdowns. Keep maintained API documentation aligned with the verified contract.

Account for supported client versions when changing the wire format. Follow the project's approved versioning and deprecation policy.

## 2. Official provider sources

Support version-dependent integration behavior with the provider's official API reference, integration guides or changelog for the version in use. Evidence covers the assumptions the change depends on, such as authentication, payloads, rate limits, retry rules or webhook signatures.

Record the API version, direct links to the relevant official pages, and what each source confirms.

## 3. Provider clients

Map provider data and failures at the integration boundary. Use configured credentials, bounded timeouts and retries safe for the operation.

## 4. Webhooks

Verify webhook authenticity before dispatch. Handle duplicate deliveries without repeating side effects.
