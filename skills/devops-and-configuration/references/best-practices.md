# DevOps and Configuration Best Practices

Apply these standards to shared build, test, CI, infrastructure and environment configuration. Feature-specific framework settings, application instrumentation and individual test cases remain with their respective owners. Live repository release operations follow the project’s release process.

## 1. Reproducibility

- For unspecified or uncertain build, CI, container or deployment settings, check the tool or hosting platform's official configuration reference for the version in use.

- Pin tool, runtime and dependency versions; commit lockfiles. Never build from `latest`.
- Declare every dependency the build needs; no reliance on a developer's machine, global installs or absolute paths.
- The same commands build and test locally and in CI.
- Prefer the project's existing tooling and native configuration. Keep scripts focused, inputs explicit and names descriptive. Follow project formatting and lint conventions.

## 2. Checks

- Pipeline checks are never removed, skipped or made non-blocking to get a green run; that needs user approval.
- Fail fast and clearly: one failing step stops the run with a readable error.
- Diagnose the cause before changing infrastructure. Keep unrelated upgrades and behavior changes out of a tooling refactor.

## 3. Secrets and configuration

- Secret values never go in files, images, logs or pipeline output; reference them from the secret store.
- Configuration is named and documented per environment; defaults are safe.
- Report an exposed secret as a Critical infrastructure finding. Rotation requires the user's decision.

## 4. Shared test setup

- Tests are deterministic: no dependence on order, wall-clock time, randomness without a seed, or real external services.
- Shared fixtures and helpers hold only what more than one domain uses; domain-specific fixtures stay with their owner.
- Correct flakiness caused by shared setup. Record case-specific failures as evidence for the test owner. Quarantine requires user approval and records the affected coverage, reason and restoration condition.
- Test environments are isolated and reset between runs.

## 5. Infrastructure and deployment

- Infrastructure is code, reviewed like code; preview the plan before applying.
- Applying to a real environment, destroying resources or changing access needs explicit authorization.
- Deployments are repeatable and have a known rollback path.

## 6. Dependency upgrades

- Ground upgrades in applicable release notes and compatibility evidence. Keep each upgrade independently attributable where practical; coupled dependencies may be upgraded together.
- Prioritize security fixes according to exposure and urgency. Isolate major-version upgrades when their compatibility risks warrant separate work.

## 7. Application configuration

- Read configuration through the project's existing configuration layer. Validate required keys and types at startup and fail with a clear message.
- Define each key once with its type, default and the environments that set it. Safe defaults for development; no default for values that must be set in production.
- Keep configuration format changes backward compatible, or record the migration for every environment that reads it.
- Trace every reader of a changed key, including code, scripts, pipelines and deployment manifests.

## 8. Feature flags

- Give each flag an owner, a default and a removal condition when adding it.
- Default new flags to the current behavior. Keep both paths tested while the flag exists.
- Remove the flag and its dead path once the removal condition is met.

## 9. New-project setup

A new-project setup provides the following foundation before feature code:

- A `.gitignore` covering dependency folders, build output, local environment files, logs and key files such as `*.pem`.
- A committed example environment file listing every key with a safe placeholder, and no real values.
- One documented command each to install, run, test and build, used the same way locally and in CI.
- A CI pipeline covering applicable format and lint checks, type checks, tests and the production build. Required checks block acceptance; order or parallelize checks according to their actual dependencies. Use the CI provider the user states; otherwise the repository host's own CI, and GitHub Actions when no host is known. Record the provider as an assumption.
- Containers for services the app needs locally, such as the database, with pinned image versions, named volumes and health checks.
- A separate test database for migrations and tests, holding only generated data: a second database that the test configuration creates and resets on the same server, or a database service in CI. Never point tests at the database the user named. Confirm the test connection settings before the first migration.
- When the request puts only some services in containers, such as "MySQL inside Docker", containerize exactly those and run the rest on the host. When it says the app runs in Docker, or names no split, containerize every service with one compose file, so one command starts the whole stack. Record the choice as an assumption.
