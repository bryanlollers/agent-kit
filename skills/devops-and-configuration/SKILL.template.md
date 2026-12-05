---
name: devops-and-configuration
description: Build and maintain the project setup and configuration, such as CI pipelines, containers, environments, infrastructure as code, toolchains, dependencies, application configuration, feature flags and the PROJECT.md profile. Use when the change is to setup or configuration rather than application behavior.
---

# DevOps and Configuration

## Overview

Keep the project buildable, testable, configurable and deployable. Cover the setup and configuration every other skill relies on: the pipeline, environments, the shared test setup, dependency versions and the configuration the application reads. Change it with the same care as application code: it is code, it has consumers, and a broken pipeline blocks everyone.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The project's own documentation for the area, and applicable nested instructions.

## When to Use

- Setup and configuration that the project or its application reads.
- CI, build scripts, shared test setup, containers, environments and infrastructure as code.
- Toolchains, dependencies, package scripts and lockfiles.
- Config files, ignore and attribute files, environment variable definitions, feature flags, and build, lint and format settings.
- Logging, metrics, tracing and alerting setup.
- Secret names and references, never secret values.
- Adding, upgrading or correcting that setup or configuration.
- A failed or flaky check with a recorded cause in setup, configuration or CI.
- PROJECT.md unprofiled or out of date with the repository.

**When NOT to use:**

- Log, metric or trace calls inside application code.
- Finding or reducing a security risk.
- A performance target, regression or slowness to measure.

## Load Conditions

This skill can load in these stages when its When to Use conditions are met:

**DEFINE**

- Profiles PROJECT.md after intake.
- Re-detects changed PROJECT.md entries.

**BUILD**

- Changes setup, configuration, toolchains or dependencies.

**VERIFY**

- Runs the affected pipeline steps and checks.
- Corrects failures once recorded evidence localizes them to setup, configuration or CI.

**REVIEW**

- Reviews its own diff when the tier doesn't call for a separate verdict.

## Diagnostic Signals

| Signal | Investigate | Preferred correction |
|---|---|---|
| Test passes locally, fails in CI | Environment, ordering, time, network, shared state | Make the test or setup deterministic |
| Flaky test | Shared state, timing, randomness, external calls | Fix the cause; never retry-until-green or skip silently |
| Slow pipeline | Caching, parallelism, redundant steps | Cache or split without dropping checks |
| Secret in a file or log | Where it is read and printed | Move to the secret store; flag the exposure as a finding |
| Pinned version blocks an upgrade | Changelogs, breaking changes, consumers | Identify the required compatibility changes |
| Duplicated fixtures across domains | Who uses them | Move to the shared setup only if genuinely shared |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| Add a retry and the flaky test passes | Find and fix the nondeterminism |
| Skip this check to unblock the pipeline | Weakening a check stops for the user |
| The upgrade is minor, no need to read the notes | Minor versions break things; read them |
| It's only config | Config has consumers; trace them |
| Add a flag and decide its removal later | Record each flag's owner and removal condition when adding it |

## Red Flags

- Secret values in files, logs or pipeline output.
- Checks removed, skipped or made non-blocking.
- `latest` or unpinned versions in builds.
- Deploy or infrastructure changes applied to a real environment without authorization.
- Test setup that depends on test order or on a developer's machine.
- Configuration keys read by code but missing from every environment, or defined but never read.

## Completion Checklist

- [ ] This skill's rules followed.
- [ ] Consumers of changed configuration, setup or dependencies identified and checked.
- [ ] No check weakened; no secret exposed.
- [ ] Affected builds, pipeline steps and tests run; anything not run reported with the reason.

## Reporting

For the final report, record changes, affected environments and consumers, blockers and verification status.
