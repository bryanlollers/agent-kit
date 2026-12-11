# API and Integration Best Practices

Use these standards for shared API contracts and third-party integration boundaries.

## Navigation

| Read when | Sections |
|---|---|
| Defining or changing a shared API | [1. API contracts](#1-api-contracts) |
| Calling an external provider or receiving its events | [2. Official provider sources](#2-official-provider-sources) |
| Implementing outbound provider calls | [3. Provider clients](#3-provider-clients) |
| Receiving provider events | [4. Webhooks](#4-webhooks) |

## 1. API contracts

Before dependent implementation, establish the applicable methods, paths, request and response shapes, error responses, authentication and access requirements. Resolve conflicting contract expectations before dependent work proceeds.

When a separate client, such as a single-page app or mobile app, consumes the server, the server is a REST API: JSON requests and responses, including errors, under a versioned prefix such as `/api/v1`, with no server-rendered pages.

Use resource-oriented, versioned paths with correct verbs and status codes (`409` for state conflicts, `422` for validation). Use UTC ISO-8601 timestamps and expose server time where the client shows countdowns. Keep maintained API documentation aligned with the verified contract.

Account for supported client versions when changing the wire format. Follow the project's approved versioning and deprecation policy.

Illustrative contract for a new application with accounts and one resource:

```text
POST   /api/v1/auth/login       200 current user | 422 invalid | 429 throttled
POST   /api/v1/auth/logout      204
GET    /api/v1/auth/user        200 current user | 401
GET    /api/v1/contacts         200 page of contacts with pagination metadata
POST   /api/v1/contacts         201 contact | 422
GET    /api/v1/contacts/{id}    200 contact | 404
PATCH  /api/v1/contacts/{id}    200 contact | 404 | 422
DELETE /api/v1/contacts/{id}    204 | 404
```

| Avoid | Prefer |
|---|---|
| `POST /api/createContact` | `POST /api/v1/contacts` |
| A route returns an HTML view to a separate client | The route returns a JSON response resource |
| `200` with `{"success": false}` | The matching error status with the project's error shape |

## 2. Official provider sources

Support version-dependent integration behavior with the provider's official API reference, integration guides or changelog for the version in use. Evidence covers the assumptions the change depends on, such as authentication, payloads, rate limits, retry rules or webhook signatures.

Record the API version, direct links to the relevant official pages, and what each source confirms.

## 3. Provider clients

Map provider data and failures at the integration boundary. Use configured credentials, bounded timeouts and retries safe for the operation.

## 4. Webhooks

Verify webhook authenticity before dispatch. Handle duplicate deliveries without repeating side effects.
