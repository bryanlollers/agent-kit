# Backend Engineering — new project defaults

## 12. New-project defaults

Use these when the request and the stack's own conventions leave a choice open. Record each default used as an assumption the user can change.

| Concern | Default |
|---|---|
| API shape | Use the agreed API contract |
| Authentication | Built in the first slice with the framework's facility, as in section 4. For a browser client on the same site, cookie sessions with CSRF protection; for mobile or third-party clients, revocable tokens |
| Accounts | Sign-in, sign-out and current user. Self-registration only when the request describes public sign-up; otherwise seeded or invited accounts |
| Data ownership | As the request or the user's answer sets it: per user, per team or account, or shared across the application. Never assume one; when the request leaves it open, it is a choice to ask the user |
| Lists | Paginated from the first version, with stable ordering |
| Errors | The framework's JSON error format, used for every error |
| Time | UTC storage and ISO-8601 output |
| Schema and data | Migrations for every table; seeders or factories for development data, kept apart from production |
| Configuration | Environment values read through configuration, with a committed example environment file without secrets |
| Containers | The database in a container with a named volume and health check, as in section 8 |
| Tests | A feature test per endpoint covering success, validation failure and unauthenticated access |
