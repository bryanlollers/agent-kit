---
name: security-and-hardening
description: Assess security risks in code, configuration and dependencies. Use for security audits, required reviews of completed security-sensitive changes, and verification evidence for security fixes.
---

# Security and Hardening

## Overview

Identify security risks and review the evidence that fixes close them. Each finding names the asset at risk, the entry point and the evidence.

## Prerequisites

Use the risk or audit scope, affected entry points and existing controls. Read applicable lifecycle duties and EVIDENCE_AND_REPORTING.md for evidence and severity.

## When to Use

- The action assesses a security risk or reviews a completed security-sensitive change under EVIDENCE_AND_REPORTING.md section 4.
- The action performs a security audit, threat review or vulnerability assessment.
- The action reviews a completed security fix and the checks that support it.

## When Not to Use

- The action implements a change or applies routine baseline security practices during implementation.
- The action gives a general engineering review verdict or runs shared verification.

## Reference navigation

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when this skill is activated. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Standards for the affected entry points and controls. Findings and proof for risk reports, threat model for a security audit or changed entry point. |
| [Finding Format](references/WORKFLOW.md#finding-format) | Recording a security finding. |
| [Practical guidance](references/BEST_PRACTICES.md#practical-guidance) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [Reporting](references/WORKFLOW.md#reporting) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [The Four Principles](references/BEST_PRACTICES.md#the-four-principles) | Assessing a security-sensitive change or security finding. |
