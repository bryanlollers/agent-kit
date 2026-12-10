# Backend Engineering — project type add ons

## Add-ons by project type

### A1. Libraries and SDKs

Code that other projects depend on. The public API is a contract with users you can't see.

- **Define the public surface explicitly:** export only what users need; mark everything else internal using the language's mechanism (module exports, visibility modifiers, a leading underscore, an `internal` package). Anything public is a commitment.
- **Semantic versioning:** a breaking change to the public API (removed or renamed symbols, changed signatures, types, defaults, error types or documented behavior) needs a major version. New features are minor; fixes are patch. Changing the public API, or releasing a breaking change, is an approved-behavior change.
- **Deprecate before removing:** mark the old API deprecated with a pointer to the replacement and keep it for at least one minor release, unless the user approves an immediate break. This is the exception to "no compatibility layers": published APIs have users who can't migrate instantly.
- **Minimal, permissive dependencies:** every dependency becomes your users' dependency. Prefer none; use broad version ranges for runtime dependencies; keep development-only tools out of the runtime requirements.
- **No global side effects:** importing the library must not change global state, read configuration files, open connections or write output. Users configure behavior explicitly.
- **Errors users can handle:** throw or return documented error types, never exit the process, never print to standard output or error unless that is the library's purpose; leave logging to the caller.
- **Support matrix:** state the supported language and runtime versions, and test against the oldest and newest of them.
- **Documented API:** every public symbol is covered in the reference documentation with parameters, return value, errors and an example where useful; changes to the public API update the docs and the changelog in the same change.
- **Tests at the boundary:** test through the public API as a user would; tests that import internals are allowed but must not be the only coverage.

### A2. Command-line tools

Programs people run in terminals and scripts.

- **Predictable interface:** conventional flags (`--help`, `--version`, long options with short forms for common ones), consistent naming, and `--help` output that shows usage and examples. Treat flags, arguments, output formats and exit codes as a public API (see A1 on breaking changes).
- **Exit codes mean something:** 0 for success, non-zero for failure, distinct codes for distinct failure kinds where callers need them; document them.
- **Streams:** results to standard output, diagnostics and errors to standard error, so output can be piped. Offer a machine-readable format (e.g. `--json`) for output that scripts consume, and keep it stable.
- **Safe by default:** destructive operations ask for confirmation in interactive use and support `--yes` / `--force` for scripts; offer `--dry-run` where changes are significant. Never prompt when input isn't a terminal; fail with a clear message instead.
- **Clear errors:** say what went wrong, why, and what to do next, without stack traces unless a `--verbose` or debug flag is set.
- **Configuration precedence:** flags override environment variables, which override configuration files, which override defaults. Document where configuration files live; follow platform conventions.
- **Portability:** handle paths, line endings, encodings and terminals across the operating systems you support; respect `NO_COLOR` and disable color when output isn't a terminal.
- **Fast startup:** avoid heavy work at start-up; load what a command needs when it runs.
- **Tests:** run the tool as a user would (arguments in, exit code and output out), including error paths and non-interactive use.

### A3. Data pipelines and batch jobs

Jobs that extract, transform and load data, on a schedule or on demand.

- **Idempotent runs:** re-running a job for the same input or time window produces the same result without duplicates. Write with upserts or replace whole partitions; never append blindly.
- **Explicit run parameters:** each run takes its window or input set as parameters (e.g. a date), so any period can be backfilled or re-run. Never read "now" inside transformation logic; pass it in.

- **Validate at the edges:** check input schemas, row counts, nulls and value ranges before processing, and outputs before publishing. Fail loudly on contract violations instead of passing bad data downstream.
- **Atomic publishing:** write to a staging location, validate, then swap or commit, so consumers never see partial output.
- **Schema evolution:** version schema changes and preserve downstream compatibility unless an approved breaking change accounts for the affected consumers.
- **Lineage and reproducibility:** record each run's inputs, code version, parameters and output location. Pin dependency and tool versions so a past run can be reproduced.
- **Bounded resources:** process in chunks or partitions; don't load unbounded data into memory; set timeouts and retries with backoff on external sources.
- **Data protection:** handle personal and sensitive data according to the project's rules; never copy production data into development or test environments without explicit approval; mask or synthesize test data.
- **Observability:** log run start, end, row counts and durations; alert on failures and on unusual volumes.
- **Tests:** small, fixed fixture datasets with known expected output; tests for empty input, late or duplicate records, and schema drift.

### A4. Backends for mobile apps

- **Old app versions stay in use.** Keep APIs compatible with every supported app version unless an approved breaking change accounts for those versions. Provide a minimum-supported-version check so the app can force an update.
- **Unreliable clients:** expect retries, duplicates and out-of-order requests from apps on poor networks; mutating endpoints accept idempotency keys (section 5).
- **No trust in the binary:** never rely on secrets embedded in the app; the binary can be inspected.
