# Backend Engineering: DIAGNOSTIC SIGNALS

## Diagnostic Signals

| Signal | Investigate | Preferred correction |
|---|---|---|
| Controller performs a complex workflow | Layer ownership | Delegate to the owning use case |
| Serializer computes domain values | Authoritative formula | Consume prepared authoritative data |
| Repeated queries in a loop | Relationship loading | Eager load or use a focused query |
| Balance checked before transaction only | Concurrent mutations | Recheck under appropriate lock |
| State-dependent check without completing due work | Lazy completion | Call the owner's completion method first |
| Job duplicates application logic | Workflow ownership | Invoke the existing use case |
| Retry grants value again | Idempotency and terminal state | Enforce atomic state transition |
| Separate client calls server-rendered routes or receives HTML | API contract | Serve JSON from versioned REST resource routes |
| Routes reachable without sign-in in an app with user data | Authentication layer | Put the routes behind the framework's authentication |
| Legacy flag selects obsolete logic | Approved target and consumers | Replace within authorized scope |
| Catalog values repeated in seeders | Definition ownership | Derive seed data from the authoritative catalog |
