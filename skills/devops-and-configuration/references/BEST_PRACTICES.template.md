# DevOps and Configuration Best Practices

Standards for build, test and delivery infrastructure and the configuration the application reads.

## Navigation

| Read when | Sections |
|---|---|
| Any DevOps task | [1. Reproducibility](#1-reproducibility), [2. Checks](#2-checks), [3. Secrets and configuration](#3-secrets-and-configuration) |
| The affected infrastructure | [4. Shared test setup](#4-shared-test-setup), [5. Infrastructure and deployment](#5-infrastructure-and-deployment), [6. Dependency upgrades](#6-dependency-upgrades) |
| Changing application configuration or feature flags | [7. Application configuration](#7-application-configuration), [8. Feature flags](#8-feature-flags) |
| Setting up a new project | [9. New-project setup](#9-new-project-setup) |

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
- A found exposed secret is a Critical finding: report it; rotating it is the user's decision.

## 4. Shared test setup

- Tests are deterministic: no dependence on order, wall-clock time, randomness without a seed, or real external services.
- Shared fixtures and helpers hold only what more than one domain uses; domain-specific fixtures stay with their owner.
- Fix flaky tests at the cause; quarantine only with a backlog entry and user approval.
- Test environments are isolated and reset between runs.

## 5. Infrastructure and deployment

- Infrastructure is code, reviewed like code; preview the plan before applying.
- Applying to a real environment, destroying resources or changing access needs explicit authorization.
- Deployments are repeatable and have a known rollback path.

## 6. Dependency upgrades

- Read the release notes; upgrade one dependency or coupled group at a time.
- Security fixes first; major versions as their own tasks.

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

Set these up in the first slice of a new project, before feature code:

- A `.gitignore` covering dependency folders, build output, local environment files, logs and key files such as `*.pem`.
- A committed example environment file listing every key with a safe placeholder, and no real values.
- One documented command each to install, run, test and build, used the same way locally and in CI (section 1).
- A CI pipeline that runs, in order: format and lint, type checks, tests, then the production build. Each step blocks the next (section 2). Use the CI provider the user states; otherwise the repository host's own CI, and GitHub Actions when no host is known. Record the provider as an assumption.
- Containers for services the app needs locally, such as the database, with pinned image versions, named volumes and health checks.
- A separate test database for migrations and tests, holding only generated data: a second database that the test configuration creates and resets on the same server, or a database service in CI. Never point tests at the database the user named. Confirm the test connection settings before the first migration.
- When the request puts only some services in containers, such as "MySQL inside Docker", containerize exactly those and run the rest on the host. When it says the app runs in Docker, or names no split, containerize every service with one compose file, so one command starts the whole stack. Record the choice as an assumption.

## Diagnostic Signals

| Signal | Investigate | Preferred correction |
|---|---|---|
| Test passes locally, fails in CI | Environment, ordering, time, network, shared state | Make the test or setup deterministic |
| Flaky test | Shared state, timing, randomness, external calls | Fix the cause; never retry-until-green or skip silently |
| Slow pipeline | Caching, parallelism, redundant steps | Cache or split without dropping checks |
| Secret in a file or log | Where it is read and printed | Move to the secret store; flag the exposure as a finding |
| Pinned version blocks an upgrade | Changelogs, breaking changes, consumers | Identify the required compatibility changes |
| Duplicated fixtures across domains | Who uses them | Move to the shared setup only if genuinely shared |

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| Add a retry and the flaky test passes | Find and fix the nondeterminism |
| Skip this check to unblock the pipeline | Weakening a check stops for the user |
| The upgrade is minor, no need to read the notes | Minor versions break things; read them |
| It's only config | Config has consumers; trace them |
| Add a flag and decide its removal later | Record each flag's owner and removal condition when adding it |

### Red Flags

- Secret values in files, logs or pipeline output.
- Checks removed, skipped or made non-blocking.
- `latest` or unpinned versions in builds.
- Deploy or infrastructure changes applied to a real environment without authorization.
- Test setup that depends on test order or on a developer's machine.
- Configuration keys read by code but missing from every environment, or defined but never read.
