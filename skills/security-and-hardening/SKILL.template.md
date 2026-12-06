---
name: security-and-hardening
description: Find and reduce security risks in code, configuration and dependencies. Use for security audits, authorized fixes to evidenced risks, and required security reviews of completed security-sensitive changes.
---

# Security and Hardening

## Overview

Find security risks, close them, and prove they are closed. Each finding names the asset at risk, the entry point and the evidence. Each fix comes with a test or check that would fail if the risk returned.

## Prerequisites

Read the applicable authorization and verification rules in `AGENTS.md`, the lifecycle, tiers, evidence and severity terms in `WORKFLOW.md`, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the reported risk or audit scope, the affected entry points and the project's existing security controls.

## When to Use

- The task's primary goal is to find or reduce a security risk, or the completed change requires security review under WORKFLOW.md section 4.
- The action performs a security audit, threat review or vulnerability assessment.
- The action addresses an evidenced security risk within authorized scope.

## When Not to Use

- The action applies routine baseline security practices during implementation and has no separate security objective.
- The action gives a general engineering review verdict or runs shared verification.

## Work Procedure

1. Identify the assets, entry points and threats in scope.
2. Record each finding with its evidence and severity.
3. Close the risk.
4. Add the test or check that proves it is closed.
5. Confirm the risk is closed with that test or check.
6. Run the task checks.
7. Review the finished diff of a security-sensitive task once, against its threat model, for injection, access control, input validation, sensitive data exposure and least privilege.
8. Record each security risk as a finding with severity and reachability. Fixes wait for authorization.
9. Record findings for an audit.

## The Four Principles

### 1. Evidence Over Suspicion

A finding names the entry point, the input that reaches the weakness and the asset at risk. Patterns without a reachable path are recorded as potential risks, not vulnerabilities.

### 2. Fix the Class, Not the Instance

When one entry point is vulnerable, check every path that shares the weakness, and fix it at the layer that protects them all.

### 3. Prove It Stays Closed

Every fix has a test or check that fails against the vulnerable version and passes against the fix.

### 4. Never Touch Live Secrets or Systems

Secret values, live accounts and production data stay outside the work. Report what needs rotating or checking and leave it to the user.

## Finding Format

```text
Entry point: PATCH /api/v1/contacts/{id}
Input: an id belonging to another account
Weakness: the contact is loaded by id without owner scoping
Asset: other accounts' contacts
Proof: a feature test as account B updating account A's contact returns 200
Fix: load through the signed-in account; the same test now returns 404
```

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| It's an internal endpoint | Internal endpoints are reachable once anything in front of them is |
| The frontend hides that button | The server is the only enforcement point |
| We'll add authentication later | Every route built before it ships unprotected and untested behind it |
| No one would guess that ID | Sequential and leaked IDs are routinely guessed |
| The framework handles it | Confirm the protection is enabled and covers this path |

## Red Flags

- Routes with user data reachable without authentication.
- Resources loaded by ID without the owner in the query.
- Custom password hashing, token signing or session handling.
- Secrets in source, logs, images or client bundles.
- A fix without a test that failed before it.

## Completion Checklist

- [ ] Scope, assets and entry points recorded.
- [ ] Each finding has evidence, an affected asset and a severity.
- [ ] Each fix closes the weakness for every affected path.
- [ ] A test or check proves each fix and failed before it.
- [ ] No secret values, live systems or real data were touched.
- [ ] Actions needed outside the repository are reported.

## Reporting

Report the scope, each finding with its severity and status, the fixes and their proving checks, and anything the user must act on outside the repository.
