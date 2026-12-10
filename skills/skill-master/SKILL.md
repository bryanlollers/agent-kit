---
name: skill-master
description: Resolves uncertainty in request relevance, skill applicability, ownership, progression, prerequisite readiness and completion. Use when the next applicable action cannot be reliably established or when explicitly requested.
---

# Skill Master

## Overview

Resolve orchestration uncertainty and establish the next applicable action or completion assessment.

## Prerequisites

- Read applicable guidance in `references/BEST_PRACTICES.md`.
- Use the current request, established outcomes, available evidence and unresolved requirements.

## When to Use

- Request relevance or skill applicability is uncertain.
- Ownership of an applicable action is unclear.
- Prerequisite readiness or execution order is uncertain.
- New evidence or outcomes create routing uncertainty.
- Overall completion cannot be reliably established.
- The user explicitly requests Skill Master or asks which skill applies.

### When Not to Use

- No skill applies and the request can be answered directly.
- The next applicable action, ownership and prerequisites are established.
- A specialist action needs to be performed.
- Overall completion is already established.

## Ownership

- Resolving request relevance and skill applicability.
- Resolving ownership and progression uncertainty.
- Assessing uncertain prerequisite readiness.
- Assessing uncertain completion.
- Maintaining skill discovery guidance.

## Constraints

- Do not perform specialist responsibilities.
- Do not prescribe specialist procedures or implementation details.
- Gather only the context necessary to resolve the uncertainty.
- Do not introduce unnecessary actions, dependencies or execution stages.
- Do not treat a named specialist as applicable without confirming its criteria.

## Process

1. Identify the specific uncertainty requiring resolution.
2. Examine the request, established outcomes, available evidence and unresolved requirements.
3. Determine the applicable action and its prerequisite readiness.
4. Use Skill Discovery when ownership is uncertain. Confirm the candidate against its applicability criteria.
5. When completion is uncertain, identify any outstanding applicable responsibilities or missing evidence.
6. Establish the next applicable action, completion assessment or unresolved blocker.
7. Report the resolution and conclude the turn.

## Skill Discovery

The following groups organize skills by their primary engineering responsibilities. They do not prescribe an execution sequence.

| Responsibility | Skills |
|---|---|
| DEFINE | `question-and-answer` `specifications-and-requirements` |
| PLAN | `planning-and-task-breakdown` |
| BUILD | `devops-and-configuration` `backend-engineering` `frontend-ui-engineering` `api-and-integration` |
| VERIFY | `test-and-prove` `debugging-and-diagnostics` |
| REVIEW | `code-review-and-quality` `architecture-review` `security-and-hardening` `performance-and-optimization` |
| FINALIZE | `documentation-and-adrs` `repository-and-release` |
| Independent | `skill-master` `backlog-management` |

- Select skills by their applicability criteria, not their grouping.
- Use the requested outcome and unresolved responsibility to narrow candidate selection.
- Resolve overlapping applicability by identifying the specific action and its owning skill.

## Verification

- The specific uncertainty has been identified.
- The resolution is supported by available evidence.
- Applicable ownership and prerequisite readiness are established.
- Outstanding requirements and blockers are identified.
- Established outcomes remain valid or affected evidence is identified for reassessment.
- The next applicable action or completion assessment is clear.
- Any remaining uncertainty is reported.