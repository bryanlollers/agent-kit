---
name: skill-master
description: Resolves uncertainty about skill applicability, ownership, prerequisites, progression and completion. Use when the next applicable action or the evidence needed to complete the request is unclear, or when the user explicitly asks which skill applies or requests Skill Master.
---

# Skill Master

## Overview

Resolve uncertainty about the applicable owner, prerequisite readiness or completion evidence. Use native discovery to select specialists directly when their applicability and prerequisites are clear.

## Prerequisites

- Read [Best Practices](references/best-practices.md) in full. Reuse it when the full, current reference is already in context.
- Use the current request, established outcomes, available evidence and unresolved requirements.

## Constraints

- Gather only the context needed to resolve the uncertainty.
- Do not perform specialist work or prescribe specialist procedures.
- Do not introduce dependencies without a required input, decision or evidence.

## Process

1. Identify the specific uncertainty. Inspect the relevant request, decisions, outcomes and evidence.
2. Identify candidate skills and confirm ownership against their applicability criteria. Use the discovery table when helpful.
3. Determine which actions can proceed and which inputs, decisions or evidence blocked actions still require. When completion is unclear, identify outstanding responsibilities and evidence that needs reassessment.
4. Report the applicable owner, unresolved prerequisite or missing completion evidence. Leave execution and verification to the owning specialist.

## Skill Discovery

Use the table to find candidate specialists by their primary responsibility. The groups do not prescribe an execution sequence.

| Phase | Skill | Description |
|---|---|---|
| DEFINE | `question-and-answer` | Answers project questions and clarifies user intent through interviews. |
| DEFINE | `specifications-and-requirements` | Defines requirements, acceptance criteria, tooling needs and project profiles. |
| PLAN | `planning-and-task-breakdown` | Develops implementation plans, task breakdowns, dependencies and verification checks. |
| BUILD | `devops-and-configuration` | Manages project setup, dependencies, toolchains, containers, CI and operational configuration. |
| BUILD | `backend-engineering` | Implements server-side application code, business logic, persistence and background jobs. |
| BUILD | `frontend-ui-engineering` | Implements client-side application code, user interfaces, interactions, state and accessibility. |
| BUILD | `api-and-integration` | Defines shared API contracts and implements third-party integrations. |
| VERIFY | `test-and-prove` | Develops standalone tests, regression coverage and reproducible behavioral evidence. |
| VERIFY | `debugging-and-diagnostics` | Diagnoses functional failures, identifies root causes and verifies minimal fixes. |
| REVIEW | `code-review-and-quality` | Reviews code and tests, runs shared checks and issues engineering verdicts. |
| REVIEW | `architecture-review` | Reviews module boundaries, dependencies, coupling and structural consistency. |
| REVIEW | `security-and-hardening` | Assesses security risks, vulnerabilities and security remediation evidence. |
| REVIEW | `performance-and-optimization` | Measures performance, identifies bottlenecks and verifies improvements against baselines. |
| FINALIZE | `documentation-and-adrs` | Creates and maintains project documentation and architecture decision records. |
| FINALIZE | `repository-and-release` | Handles Git operations, versioning, releases, deployments and rollbacks. |
| Independent | `backlog-management` | Manages backlog records, task progress, recovery checkpoints and closure. |

## Verification

- [ ] Support the routing or completion assessment with current evidence.
- [ ] Identify any remaining uncertainty, outstanding requirements and blockers.
