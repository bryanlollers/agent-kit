---
name: devops-and-configuration
description: Change project setup or shared configuration used to build, run, test or operate the project, including CI, containers, environments, infrastructure as code, toolchains, dependencies and feature flags.
---

# DevOps and Configuration

## Overview

Keep the project buildable, testable, configurable and deployable. Cover the setup and configuration every other skill relies on: the pipeline, environments, the shared test setup, dependency versions and the configuration the application reads. Change it with the same care as application code: it is code, it has consumers, and a broken pipeline blocks everyone.

## Prerequisites

Read the affected project and nested instructions.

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

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when this skill is activated. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Reproducibility, checks and secrets for DevOps work. Add sections for affected infrastructure, configuration, flags or new-project setup. |
| [Diagnostic Signals](references/BEST_PRACTICES.md#diagnostic-signals) | Source or observations suggest a defect pattern in this skill's area. |
| [Practical guidance](references/BEST_PRACTICES.md#practical-guidance) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [Reporting](references/WORKFLOW.md#reporting) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
