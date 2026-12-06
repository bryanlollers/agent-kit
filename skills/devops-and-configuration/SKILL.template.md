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

## When Not to Use

- The action establishes requirements or tooling needs without applying setup changes.
- The change affects framework settings that one feature's code depends on, such as authentication, session or CORS settings for sign-in.
- The change adds logging, metrics or tracing calls inside application code.
- The action assesses a security risk or measures performance.

## Reference navigation

Read [Workflow](references/WORKFLOW.md) before executing this skill. Read the applicable sections of [Best Practices](references/BEST_PRACTICES.md). Load supporting references when their topics apply, including any referenced by the procedure; read Reporting before handover or final reporting. Resolve shared task rules in Skill Master's references and backlog intake rules in Backlog Management's references, not in this skill's local workflow.

- [WORKFLOW](references/WORKFLOW.md): Work Procedure; Completion Checklist.
- [REPORTING](references/REPORTING.md): Reporting.
- [GUIDANCE](references/GUIDANCE.md): Common Rationalizations; Red Flags.
- [DIAGNOSTIC SIGNALS](references/DIAGNOSTIC_SIGNALS.md): Diagnostic Signals.
