---
name: code-review-and-quality
description: Review code, designs and verification evidence for correctness, maintainability and conformance. Use for separate review passes, read-only quality audits, follow-up findings and authorized shared verification.
---

# Code Review and Quality

## Overview

Evaluate engineering decisions, changes and verification evidence against approved requirements and project standards. Trace effects across boundaries, identify material quality problems and record actionable findings with evidence.

## Prerequisites

Read acceptance criteria, governing requirements, engineering constraints, affected project instructions and the applicable review criteria supplied with the scope.

## When to Use

- The action needs an engineering review verdict or a shared whole-project verification run.
- The action decides whether a task or release candidate requires a full suite.
- The user requests a quality audit, proposal review, diff review or follow-up on prior findings.
- A file-changing task reaches REVIEW or the evidence for shared checks needs updating.

## When Not to Use

- The action assesses reachable security risks or gives a security-specific verdict.
- The action implements a fix.

## Reference navigation

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when this skill is activated. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Sections 1 through 3 for review, 4 for verification, 5 for tests in scope, and 6 through 10 for the findings, statuses or reports produced. |
| [Full-suite decisions](references/WORKFLOW.md#full-suite-decisions) | Deciding whether task or release-candidate verification requires a suite. |
| [Practical guidance](references/BEST_PRACTICES.md#practical-guidance) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [Reporting](references/WORKFLOW.md#reporting) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [Review Lenses](references/BEST_PRACTICES.md#review-lenses) | Reviewing a diff in any listed engineering area. |
| [Review Verdict](references/WORKFLOW.md#review-verdict) | Recording an engineering verdict. |
| [Shared full-suite runs](references/WORKFLOW.md#shared-full-suite-runs) | Running a shared prerequisite or closure suite. |
| [The Five Principles](references/BEST_PRACTICES.md#the-five-principles) | Preparing or performing an engineering review. |
| [Verification Mode](references/WORKFLOW.md#verification-mode) | Running checks requested by the user or assigned by the lifecycle. |
