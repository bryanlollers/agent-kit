---
name: devops-and-configuration
description: Change project setup or shared configuration used to build, run, test or operate the project, including CI, containers, environments, infrastructure as code, toolchains, dependencies and feature flags.
---

# DevOps and Configuration

## Overview

Keep the project buildable, testable, configurable and deployable. Cover the setup and configuration every other skill relies on: the pipeline, environments, the shared test setup, dependency versions and the configuration the application reads. Change it with the same care as application code: it is code, it has consumers, and a broken pipeline blocks everyone.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [references/BEST_PRACTICES.md](references/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The project's own documentation for the area, and applicable nested instructions.

## When to Use

- The action changes project setup or shared configuration used to build, run, test or operate the project.
- The change affects toolchains, dependencies, package scripts, lockfiles, containers, CI, infrastructure as code, shared test setup or environment configuration.
- The change affects shared observability setup, feature flags or secret references.
- A failure has a supported cause in project setup or CI.

### When Not to Use

- The action establishes requirements or tooling needs without applying setup changes.
- The change affects framework settings that one feature's code depends on, such as authentication, session or CORS settings for sign-in.
- The change adds logging, metrics or tracing calls inside application code.
- The action assesses a security risk or measures performance.

## Work Procedure

1. Change setup, configuration, toolchains or dependencies.
2. Run the affected pipeline steps and checks.
3. Correct failures once recorded evidence localizes them to setup, configuration or CI.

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
