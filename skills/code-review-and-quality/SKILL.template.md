---
name: code-review-and-quality
description: Review code, designs and verification evidence for correctness, maintainability and conformance. Use for separate review passes, read-only quality audits, follow-up findings and authorized shared verification.
---

# Code Review and Quality

## Overview

Evaluate engineering decisions, changes and verification evidence against approved requirements and project standards. Trace effects across boundaries, identify material quality problems and record actionable findings with evidence.

## Prerequisites

Read acceptance criteria, governing requirements, engineering constraints and affected project instructions.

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
| [FULL_SUITE_DECISIONS.md](references/FULL_SUITE_DECISIONS.md) | Deciding whether task or release-candidate verification requires a suite. |
| [GUIDANCE.md](references/GUIDANCE.md) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [REPORTING.md](references/REPORTING.md) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [REVIEW_LENSES.md](references/REVIEW_LENSES.md) | Reviewing a diff in any listed engineering area. |
| [REVIEW_VERDICT.md](references/REVIEW_VERDICT.md) | Recording an engineering verdict. |
| [SHARED_FULL_SUITE_RUNS.md](references/SHARED_FULL_SUITE_RUNS.md) | Running a shared prerequisite or closure suite. |
| [THE_FIVE_PRINCIPLES.md](references/THE_FIVE_PRINCIPLES.md) | Preparing or performing an engineering review. |
| [VERIFICATION_MODE.md](references/VERIFICATION_MODE.md) | Running checks requested by the user or assigned by the lifecycle. |
