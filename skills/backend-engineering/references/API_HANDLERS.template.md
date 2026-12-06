# Backend Engineering: API HANDLERS

## API Handlers

| Avoid | Prefer |
|---|---|
| `return Contact::all();` | A paginated query, scoped to the owner where records have one, shaped by a response resource |
| Routes registered outside the authentication middleware | Only sign-in and public routes outside it |
