# Frontend UI Engineering Best Practices

Apply these standards to client code, user-facing states and covering client checks for the change. Treat shared API contracts and server behavior as inputs. Standalone maintained tests, server code and contract changes have separate owners.

## 1. Client design

- Keep feature responsibilities separate. Use descriptive names, focused components and hooks, and guard clauses so the code explains itself without comments. Extract reusable behavior when its purpose and consumers are clear.
- Use one authoritative source for each value or contract. Fix defects at the affected state, event or contract boundary. Preserve error handling instead of hiding mismatches with exceptions or fallback values.

## 2. Client conventions

Published UI component libraries define their public API explicitly, version it semantically and deprecate public APIs before removal.

For unspecified or uncertain client behavior, check official framework or web platform documentation. Verify compatibility across the project's supported browsers when behavior depends on a browser API or CSS feature.

No new state-management, styling or data-fetching libraries without approval, except the listed new-project defaults. Focused components; no behavior-switching boolean props; rendering has no side effects.

**Composition default.** Prefer composition over configuration when it keeps component responsibilities clear. Let callers pass content and parts as children or named slots, and build variants from small parts that work together. When a component grows props that only pass content, toggle sections or pick one of several layouts, split it into parts that callers combine.

**Dependency standard.** Prefer existing dependencies and framework APIs to avoid unnecessary maintenance burden. Explain the need for any new package and preserve the lockfile without unrelated upgrades. Follow project formatting and lint rules. Use named constants and closed types for component variants and states. Avoid needless casts, inheritance and deprecated APIs.
