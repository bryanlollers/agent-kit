---
name: security-and-hardening
description: Find and reduce security risks in code, configuration and dependencies, such as injection, broken authentication or authorization, exposed data, unsafe defaults and vulnerable packages. Use when the goal of the work is finding or reducing a security risk.
---

# Security and Hardening

## Overview

Find security risks, close them, and prove they are closed. Each finding names the asset at risk, the entry point and the evidence. Each fix comes with a test or check that would fail if the risk returned.

## Prerequisites

Read the applicable authorization and verification rules in `AGENTS.md`, the lifecycle, tiers, evidence and severity terms in `WORKFLOW.md`, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the reported risk or audit scope, the affected entry points and the project's existing security controls.

## When to Use

- Finding or reducing a security risk.
- Security audits, threat reviews and vulnerability assessments.
- Confirming and fixing reported or published vulnerabilities.
- Hardening code, configuration or defaults.

## Load Conditions

This skill can load in these stages when its When to Use conditions are met:

**DEFINE**

- Identifies the assets, entry points and threats in scope.
- Records each finding with its evidence and severity.

**BUILD**

- Closes the risk.
- Adds the test or check that proves it is closed.

**VERIFY**

- Confirms the risk is closed with that test or check.
- Runs the task checks.

**REVIEW**

- Reviews its own diff when the tier doesn't call for a separate verdict.
- Records findings for an audit.

## The Four Principles

### 1. Evidence Over Suspicion

A finding names the entry point, the input that reaches the weakness and the asset at risk. Patterns without a reachable path are recorded as potential risks, not vulnerabilities.

### 2. Fix the Class, Not the Instance

When one entry point is vulnerable, check every path that shares the weakness, and fix it at the layer that protects them all.

### 3. Prove It Stays Closed

Every fix has a test or check that fails against the vulnerable version and passes against the fix.

### 4. Never Touch Live Secrets or Systems

Secret values, live accounts and production data stay outside the work. Report what needs rotating or checking and leave it to the user.

## Completion Checklist

- [ ] Scope, assets and entry points recorded.
- [ ] Each finding has evidence, an affected asset and a severity.
- [ ] Each fix closes the weakness for every affected path.
- [ ] A test or check proves each fix and failed before it.
- [ ] No secret values, live systems or real data were touched.
- [ ] Actions needed outside the repository are reported.

## Reporting

Report the scope, each finding with its severity and status, the fixes and their proving checks, and anything the user must act on outside the repository.
