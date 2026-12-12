# Persistence

## 5. Persistence

**Data integrity.** Migrations only, with correct types, nullability, foreign keys, unique constraints, and indexes for real queries. Protect the data invariants at the database level where possible.

**Data conversion.** When a rename or retirement leaves old values in stored data, convert them once in a migration, then delete every runtime translation. Such a migration:

- uses the query builder or SQL (not models), so it stays valid as models change;
- runs in a transaction and chunks large tables;
- states what it converts and whether it can be undone;
- records any user-visible loss;
- needs explicit authorization before it runs against a real database.

**Query efficiency.** Avoid N+1 queries, select needed columns, paginate with stable ordering, and use database-specific features only when they clearly help.

**Transactions and locking.** Preserve atomicity and prevent concurrent mutations from violating invariants.

- The coordinating use case owns the transaction, with retries on deadlock.
- Lock in one consistent order: the aggregate root first, then child rows.
- Recheck mutable conditions after locking; change balances only under the root lock.
- Keep transactions short, with no network calls; publish queue work **after commit**.
- Idempotent requests use a client key plus request hash; the same key with a different payload returns a conflict.
- Side effects inside a transaction must be database writes that roll back with it, or be deferred until after commit.
