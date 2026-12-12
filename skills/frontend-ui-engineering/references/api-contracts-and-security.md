# API contracts and security

## 6. API contracts and security

- Use strict types for API contracts and domain shapes. Keep them aligned with verified server responses. No guessed fields, `any`-style escapes, unsafe assertions or suppressions to silence errors.
- **Authoritative business rules:** Never copy server formulas, eligibility or pricing into the client; display the values the API returns. Presentation-only calculations are fine.
- **Security boundary:** Client guards and disabled controls are for usability, not security; the server stays authoritative.
- Keep the project's session and CSRF handling; never store secrets or tokens where scripts or other sites can read them unless the project's auth design says so.
