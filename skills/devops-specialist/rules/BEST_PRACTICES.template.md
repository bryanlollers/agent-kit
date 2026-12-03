# DevOps Best Practices

Standards for build, test and delivery infrastructure.

## Navigation

| Read when | Sections |
|---|---|
| Any DevOps task | [1. Reproducibility](#1-reproducibility), [2. Checks](#2-checks), [3. Secrets and configuration](#3-secrets-and-configuration) |
| The affected infrastructure | [4. Shared test setup](#4-shared-test-setup), [5. Infrastructure and deployment](#5-infrastructure-and-deployment), [6. Dependency upgrades](#6-dependency-upgrades) |

## 1. Reproducibility

- Pin tool, runtime and dependency versions; commit lockfiles. Never build from `latest`.
- Declare every dependency the build needs; no reliance on a developer's machine, global installs or absolute paths.
- The same commands build and test locally and in CI.

## 2. Checks

- Pipeline checks are never removed, skipped or made non-blocking to get a green run; that needs user approval.
- Fail fast and clearly: one failing step stops the run with a readable error.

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
- Code changes an upgrade forces go to the owning specialists.
