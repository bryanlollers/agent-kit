# Code Review and Quality: REVIEW LENSES

## Review Lenses

| Domain rules | Backend | Frontend | DevOps | Docs |
|---|---|---|---|---|
| Single authoritative rule source | Layer and domain ownership | Feature boundaries and dependency direction | Reproducible builds, pinned versions | Statements traceable to source |
| Determinism and evaluation order | Validation and owner-scoped authorization | State ownership and derived values | Checks no weaker than before | Terminology consistent across docs |
| Approved values unchanged unless authorized | Transactions, constraints and lock order | Effect dependencies and cleanup | No secret values in files or logs | Links and anchors |
| Rule versioning and snapshot integrity | Queue retries and completion idempotency | Stale requests and invalidation | Deterministic shared test setup | Governing files untouched without approval |
| Catalog-derived seeders | Migrations (every driver, rollback) | Type safety, API contracts, routing, accessibility | Real environments untouched without approval | Changelog history preserved |
