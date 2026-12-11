---
name: skill-master
description: Resolves uncertainty about applicable skills, ownership, action dependencies and completion evidence. Use when request relevance, applicability, ownership, prerequisites, progression or completion are unclear, or when asked which skill to use or to invoke Skill Master.
---

# Skill Master

## Overview

Resolve orchestration uncertainty and identify applicable responsibilities, dependencies or missing completion evidence.

## Prerequisites

- Read `references/best-practices.md` in full.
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
3. Identify applicable responsibilities and which actions can proceed independently. Identify the inputs or evidence each dependent action still needs.
4. Use Skill Discovery when ownership is uncertain. Confirm candidates against their applicability criteria.
5. When completion is uncertain, identify any outstanding applicable responsibilities or missing evidence.
6. Report applicable owners, dependencies, completion evidence or unresolved blockers as relevant to the uncertainty.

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

- [ ] Resolve the identified uncertainty using available evidence about applicability, ownership, prerequisites, progression or completion.
- [ ] Confirm which established outcomes remain supported and identify evidence that needs reassessment.
- [ ] Report the resolved owners, dependencies or completion assessment. Identify remaining uncertainty, outstanding requirements and blockers.
