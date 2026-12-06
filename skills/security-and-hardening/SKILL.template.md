---
name: security-and-hardening
description: Assess security risks in code, configuration and dependencies. Use for security audits, required reviews of completed security-sensitive changes, and verification evidence for security fixes.
---

# Security and Hardening

## Overview

Identify security risks and review the evidence that fixes close them. Each finding names the asset at risk, the entry point and the evidence.

## Prerequisites

Read the applicable authorization and verification rules in `AGENTS.md`, the lifecycle, tiers, evidence and severity terms in `WORKFLOW.md`, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the reported risk or audit scope, the affected entry points and the project's existing security controls.

## When to Use

- The action assesses a security risk or reviews a completed security-sensitive change under WORKFLOW.md section 4.
- The action performs a security audit, threat review or vulnerability assessment.
- The action reviews a completed security fix and the checks that support it.

## When Not to Use

- The action implements a change or applies routine baseline security practices during implementation.
- The action gives a general engineering review verdict or runs shared verification.

## Work Procedure

1. Identify the assets, entry points and threats in scope.
2. Assess the audit scope or review the finished diff against its threat model for injection, access control, input validation, sensitive data exposure and least privilege.
3. For an implemented fix, review the affected paths and the current check evidence against Best Practices section 5. Record any remaining verification gap.
4. Record findings with evidence, severity and reachability. For a finding with an authorized correction, apply Backtracking in WORKFLOW.md section 1. Carry the affected paths and the proof needed for review into the return stage. Apply AGENTS.md section 2 when a correction needs authorization.

## The Four Principles

### 1. Evidence Over Suspicion

A finding names the entry point, the input that reaches the weakness and the asset at risk. Patterns without a reachable path are recorded as potential risks, not vulnerabilities.

### 2. Fix the Class, Not the Instance

When one entry point is vulnerable, check every path that shares the weakness. Review whether the fix protects all affected paths at their shared layer.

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
