# Backend Engineering Best Practices

Apply these standards to server code, application-owned server settings and tests that cover the backend change. Use agreed API contracts and existing integration interfaces. Shared operational setup, standalone test deliverables and standalone security or performance assessments have separate owners.

## 1. Server design

- Keep server responsibilities separate. Use focused functions, descriptive names and guard clauses so the code explains itself without comments. Extract shared behavior when it has one responsibility. Keep independent domains separate even when their code looks alike.
- Give data definitions, rules and contracts one authoritative source. Shape API responses from that source. Resolve defects at their cause and preserve validation and error reporting.

## 2. Server conventions

For unspecified or uncertain server behavior, check the framework, runtime or data store's official reference for the version in use. Use it to verify details such as middleware ordering, transaction semantics and queue delivery.

Prefer the framework's native validation, ORM, transactions, exceptions and dependency injection over hand-built equivalents; preserve established alternatives when they satisfy the same requirements. Reads never write: no hidden side effects in getters, queries or serializers.

Follow the project's formatter and linter. Use named constants and closed types for fixed values and sets. Avoid behavior-switching flags, unsafe casts, needless inheritance and deprecated APIs. Add packages only for a demonstrated need and preserve lockfile integrity without unrelated upgrades.
