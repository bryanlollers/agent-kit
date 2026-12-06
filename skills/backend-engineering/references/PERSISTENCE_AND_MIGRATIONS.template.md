# Backend Engineering: PERSISTENCE AND MIGRATIONS

## Persistence and Migrations

- Schema changes only through migrations, with correct types, nullability, defaults, foreign keys, unique constraints and indexes matching actual query patterns.
- Write a working `down()` or an explicit guarded refusal; never a silent no-op that hides irreversibility.
- Check production and test database behavior where they differ.
- Retiring a rule version used by in-flight work requires a guard that blocks deployment while such work is pending.
- Never run migrations, seeders or destructive statements against a real database without explicit authorization. Writing a migration is not running it.

### Database / ORM

Use appropriate unique constraints and foreign keys, stable pagination, eager loading and parameter binding. Lock the records protecting the actual invariant, not merely whichever model is convenient. Avoid external network calls within transactions. Do not rely on a preflight query alone to guarantee uniqueness.
