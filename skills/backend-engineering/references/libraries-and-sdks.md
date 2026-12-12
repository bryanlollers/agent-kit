# Libraries and SDKs

## A1. Libraries and SDKs

Code that other projects depend on. The public API is a contract with users you can't see.

- **Define the public surface explicitly:** export only what users need; mark everything else internal using the language's mechanism (module exports, visibility modifiers, a leading underscore, an `internal` package). Anything public is a commitment.
- **Semantic versioning:** a breaking change to the public API (removed or renamed symbols, changed signatures, types, defaults, error types or documented behavior) needs a major version. New features are minor; fixes are patch. Changing the public API, or releasing a breaking change, is an approved-behavior change.
- **Deprecate before removing:** mark the old API deprecated with a pointer to the replacement and keep it for at least one minor release, unless the user approves an immediate break. This is the exception to "no compatibility layers": published APIs have users who can't migrate instantly.
- **Minimal, permissive dependencies:** every dependency becomes your users' dependency. Prefer no unnecessary dependencies; use compatible runtime version ranges supported by evidence; keep development-only tools out of the runtime requirements.
- **No global side effects:** importing the library must not change global state, read configuration files, open connections or write output. Users configure behavior explicitly.
- **Errors users can handle:** throw or return documented error types, never exit the process, never print to standard output or error unless that is the library's purpose; leave logging to the caller.
- **Support matrix:** state the supported language and runtime versions, and test against the oldest and newest of them.
- **Documented API.** Every public symbol has reference documentation covering parameters, return values, errors and useful examples. A public API change requires matching documentation and changelog coverage.
- **Tests at the boundary:** test through the public API as a user would; tests that import internals are allowed but must not be the only coverage.
