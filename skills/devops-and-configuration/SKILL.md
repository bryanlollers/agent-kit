---
name: devops-and-configuration
description: Changes shared project setup, build and test infrastructure, and operational configuration. Use when updating toolchains, dependencies, lockfiles, package scripts, containers, CI, infrastructure as code, shared test setup, observability or environment settings, including fixes with a known setup or CI cause.
---

# DevOps and Configuration

## Goal and Why

| Goal | Why |
|---|---|
| Maintain reproducible builds, reliable checks and consistent project environments through maintainable setup and configuration. | Environment drift can make a change pass locally and fail in CI or deployment. Reproducible setup makes failures easier to diagnose and results easier to trust. |

## Prerequisites

- Read `references/best-practices.md` in full.

Establish affected environments, configuration consumers, supported versions and compatibility requirements before dependent changes. Report missing or conflicting evidence.

## When to Use

- Creating or changing project setup and shared configuration.
- Changing toolchains, dependencies, package scripts or lockfiles.
- Changing containers, CI, infrastructure as code or environments.
- Changing shared test setup, observability configuration, feature flags or secret references.
- Correcting failures with a supported cause in project setup or CI.

### When Not to Use

- The action establishes requirements or tooling needs without applying setup changes.
- The change affects framework settings that one feature's code depends on, such as authentication, session or CORS settings for sign-in.
- The change adds logging, metrics or tracing calls inside application code.
- The action assesses a security risk or measures performance.

## Diagnostic Signals

| Signal | Investigate |
|---|---|
| Tests pass locally but fail in CI | Environment differences and shared state |
| Flaky tests | Ordering, timing, randomness and external calls |
| Slow pipeline | Caching, parallelism and redundant steps |
| Secret exposure | Credential references and output boundaries |
| Dependency upgrade blocked | Version constraints and affected consumers |
| Duplicated test fixtures | Shared and domain-specific ownership |
| Configuration differs between environments | Defaults, overrides and missing keys |
| Build works only on one machine | Undeclared dependencies and local assumptions |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| A retry fixes the flaky test | Correct the nondeterminism |
| Skip a check to unblock the pipeline | Weakening checks requires approval |
| Minor upgrades are safe | Verify release notes and compatibility |
| It is only configuration | Trace affected consumers |
| Flag removal can be decided later | Establish ownership and removal conditions when adding it |
| It works on my machine | Verify reproducibility |

## Red Flags

- Secret values in files, logs or pipeline output.
- Checks removed, skipped or made non-blocking without approval.
- Unpinned tool, runtime or dependency versions.
- Unauthorized deployment or infrastructure operations.
- Test setup dependent on execution order or a developer's machine.
- Missing, duplicated or unused configuration keys.
- Unrelated dependency upgrades or configuration changes.

## Operational authorization

Obtain explicit authorization before running builds or checks against real services, operating live environments, accessing secret values or modifying agent configuration. For an authorized edit to governing instructions or agent configuration, read the affected instructions in full, preserve unrelated rules, check conflicts and show the diff.

## Verification

- [ ] For changed project files, obtain an explicit engineering verdict on the final diff and any separately applicable review evidence before reporting overall completion. Include the verdict in the final report separately from check results. Report outstanding evidence.

- [ ] Verify the requested setup or configuration outcome in the affected environments. Check affected consumers, compatibility, configuration alignment and build and test reproducibility.
- [ ] Run affected build, pipeline and verification steps in an isolated environment. Verify applicable infrastructure plans and rollback paths, and check that authorized controls and secret handling are preserved. Refresh affected results after corrections.
- [ ] Report the final configuration or source revision tested, the environment actually exercised, and each command or pipeline step with its observed result. Identify affected environments and steps that remain unverified and any concrete blocker. Describe local pipeline checks as local evidence.
