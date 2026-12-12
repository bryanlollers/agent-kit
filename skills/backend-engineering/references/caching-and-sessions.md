# Caching and sessions

## 11. Caching and sessions

- Cache only with a recorded key, lifetime and invalidation rule. Never cache responses that vary by user without the user in the key.
- Use the project's established, vetted session facility to preserve consistent session lifecycle and security controls. Expire and rotate sessions on sign-in, sign-out and privilege changes.
- Make cached and session data safe to lose: a miss or expiry falls back to the source of truth.
