# Mobile backends

## A4. Backends for mobile apps

- **Old app versions stay in use.** Keep APIs compatible with every supported app version unless an approved breaking change accounts for those versions. Provide a minimum-supported-version check so the app can force an update.
- **Unreliable clients:** expect retries, duplicates and out-of-order requests from apps on poor networks; mutating endpoints accept idempotency keys.
- **No trust in the binary:** never rely on secrets embedded in the app; the binary can be inspected.
