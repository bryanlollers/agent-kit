---
name: skill-master
description: Determines request relevance, establishes initial routing, resolves routing and lifecycle uncertainty, and assesses uncertain completion. Use at the start of every request or when routing or completion is unclear.
---

# Skill Master

## Overview

Guide project work through the applicable lifecycle phases. Establish the initial route, resolve routing uncertainty and determine whether the requested outcome is complete.

## Prerequisites

Read `references/BEST_PRACTICES.md` in full before proceeding.

## When to Use

- A request has arrived or resumed and requires routing.
- The next applicable skill or phase is unclear.
- A skill's outcome changes the established route.
- The request appears fulfilled, but completion is uncertain.
- The user names a skill or asks which skill fits.

### When Not to Use

- The action belongs to a specialist.
- The next applicable action and its prerequisites are already established.

## Ownership

- Request classification and initial routing.
- Skill discovery and responsibility mapping.
- Lifecycle phase applicability and exit gates.
- Phase transitions and routing uncertainty.
- Completion assessment.

## Constraints

- Do not perform specialist responsibilities.
- Gather only the context necessary to determine scope, applicability and routing.
- Do not prescribe specialist procedures or implementation decisions.
- Do not treat a requested skill as applicable without assessing its criteria.

## Process

1. Identify the requested outcome and determine whether the request concerns project work, a general question or a backlog operation.
2. For project work, assess the project profile and route required creation or refresh before dependent work.
3. Assess backlog applicability under AGENTS.md.
4. Identify the current phase, completed outcomes and outstanding requirements.
5. Assess the applicable phase exit gates and determine the next unresolved action.
6. Select and invoke the owning skill with the relevant scope, constraints and available evidence.
7. When invoked again, reassess the route using the actual outcomes of completed actions.
8. Assess completion when no applicable action remains.

## Skill Discovery

Use the following tree to identify candidate skills from the requested outcome or outstanding action.

```text
Task arrives
    │
    ▼
skill-master
    │
    ├── DEFINE
    │   ├── Questions or undecided requirements? ───────→ question-and-answer
    │   └── Establish requirements and criteria? ───────→ specifications-and-requirements
    │
    ├── PLAN
    │   └── Have requirements, need a plan? ────────────→ planning-and-task-breakdown
    │
    ├── BUILD
    │   ├── Project setup or configuration? ────────────→ devops-and-configuration
    │   ├── Backend work? ──────────────────────────────→ backend-engineering
    │   ├── Frontend or UI work? ───────────────────────→ frontend-ui-engineering
    │   └── API or third-party integration? ────────────→ api-and-integration
    │
    ├── VERIFY
    │   ├── Write tests and prove the change works? ────→ test-and-prove
    │   └── Find and fix why something fails? ───────────→ debugging-and-diagnostics
    │
    ├── REVIEW
    │   ├── Check code quality and overall stability? ──→ code-review-and-quality
    │   ├── Check how the project is structured? ───────→ architecture-review
    │   ├── Check for security weaknesses? ─────────────→ security-and-hardening
    │   └── Check and improve performance? ──────────────→ performance-and-optimization
    │
    ├── FINALIZE
    │   ├── Document changes or design decisions? ──────→ documentation-and-adrs
    │   └── Commit, release or deploy? ─────────────────→ repository-and-release
    │
    ▼
Completion
```

Confirm candidate skills against their **When to Use** and **When Not to Use** criteria.

The tree identifies responsibilities, not a fixed invocation sequence.

## Project Profile Routing

Read `.agent-docs/PROJECT.md` directly by its established path. Treat it as missing only when that read establishes its absence.

When the profile is missing or available evidence contradicts it, route its creation or refresh to **specifications-and-requirements**.

Do not investigate project source solely to validate the profile during routing.

## Backlog Routing

Apply AGENTS.md section 9 to determine when **backlog-management** must be invoked.

Backlog Management operates independently of the engineering lifecycle phases. Backlog operations do not change the current phase or replace its exit gates.

## Lifecycle Sequence

```text
DEFINE → PLAN → BUILD → VERIFY → REVIEW → FINALIZE
```

A phase is applicable when its required outcome has not been established or existing evidence is no longer sufficient.

Not every task requires work in every phase, and not every phase requires every assigned skill.

The lifecycle is iterative. Return to the appropriate phase when an outcome requires further work.

### Phase Exit Gates

| Phase | Required outcome |
|---|---|
| DEFINE | The requested outcome, scope, requirements, acceptance criteria and material decisions are established. |
| PLAN | The approach, dependencies, execution order and required checks are established. |
| BUILD | The scoped implementation and affected consumers are ready for verification. |
| VERIFY | Current evidence demonstrates that the implementation satisfies the applicable acceptance criteria. |
| REVIEW | Applicable reviews are concluded, required shared checks are resolved and no in-scope blocking findings remain. |
| FINALIZE | Applicable documentation, decision records and requested final operations are complete. |

For each phase, determine whether its outcome is already established, requires further work or is not applicable.

A completed phase remains satisfied while its supporting evidence remains valid.

## Quick Reference

Each specialist belongs to its assigned phase. Transition to that phase before invoking the skill. A skill's own criteria determine its applicability.

| Phase | Skill | Responsibility |
|---|---|---|
| DEFINE | **question-and-answer** | Answers project questions and interviews the user to resolve open decisions |
| DEFINE | **specifications-and-requirements** | Establishes requirements, acceptance criteria, tooling needs and the project profile |
| PLAN | **planning-and-task-breakdown** | Chooses and orders the approach and its checks |
| BUILD | **devops-and-configuration** | Changes project setup and shared configuration |
| BUILD | **backend-engineering** | Implements server-side handlers, domain logic and non-client code |
| BUILD | **frontend-ui-engineering** | Implements client behavior and the interface |
| BUILD | **api-and-integration** | Changes shared API contracts and external integrations |
| VERIFY | **test-and-prove** | Writes maintained tests and proves that the requested change works |
| VERIFY | **debugging-and-diagnostics** | Finds and fixes the root cause of test, build and runtime failures |
| REVIEW | **code-review-and-quality** | Reviews code quality and checks that the rest of the project still works |
| REVIEW | **architecture-review** | Reviews architectural coherence, boundaries and dependency direction |
| REVIEW | **security-and-hardening** | Assesses reachable security risks and reviews security-sensitive changes |
| REVIEW | **performance-and-optimization** | Measures and improves performance against a target |
| FINALIZE | **documentation-and-adrs** | Writes and verifies documentation and architecture decision records |
| FINALIZE | **repository-and-release** | Verifies release candidates and runs authorized repository, release and live operations |

### Independent Responsibilities

| Skill | Responsibility |
|---|---|
| **skill-master** | Routing, lifecycle guidance and completion assessment |
| **backlog-management** | Backlog registration, recovery, reconciliation and closure |

## Phase Transitions

When a problem is discovered, transition to the phase that owns its resolution.

| Problem found | Return to | Invoke |
|---|---|---|
| Incorrect requirement, criterion or assumption | DEFINE | **specifications-and-requirements** |
| Blocking choice, ambiguous intent or unresolved decision | DEFINE | **question-and-answer** |
| Flawed approach, dependency order or plan step | PLAN | **planning-and-task-breakdown** |
| Confirmed implementation defect requiring correction | BUILD | The implementing skill |
| Missing or inadequate test coverage | VERIFY | **test-and-prove** |
| Missing or stale behavioral verification | VERIFY | **test-and-prove** |
| Test, build or runtime failure with an unconfirmed cause | VERIFY | **debugging-and-diagnostics** |
| Missing or stale shared checks | REVIEW | **code-review-and-quality** |
| Missing or invalidated review evidence | REVIEW | The applicable reviewing skill |
| Unresolved performance issue | REVIEW | **performance-and-optimization** |
| Missing documentation or required decision record | FINALIZE | **documentation-and-adrs** |
| Incomplete repository, release or deployment operation | FINALIZE | **repository-and-release** |

After resolving the problem, reassess affected phase outcomes. Resume from the earliest phase whose outcome is no longer established.

Preserve unaffected outcomes and reuse evidence that remains applicable.

### When User Clarification Is Required

Return to DEFINE and invoke **question-and-answer** to resolve the outstanding decision.

Reassess affected requirements through **specifications-and-requirements** and revise the approach through **planning-and-task-breakdown** when necessary.

### When Verification or Review Exposes a Problem

Determine whether the problem concerns requirements, the approach, implementation, test coverage or an unexplained failure. Transition according to the cause rather than the phase in which it was discovered.

### Review Order

Obtain the engineering verdict before an applicable architecture review.

Use each reviewing skill's applicability criteria to determine which additional reviews are required.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The user named a skill, so it must apply | Confirm its responsibility and applicability criteria |
| The request arrived during BUILD | Assess the required outcome, not the phase suggested by the request |
| The initial route is already established | Actual skill outcomes may change the next applicable action |
| The phase has already been completed | Changes may invalidate its supporting evidence |
| A failure was found during REVIEW, so REVIEW should resolve it | Route the problem according to its cause and owning phase |
| Clarification is only a minor question | Unresolved material decisions belong to DEFINE |
| Verification found a defect, so repeat the test | Resolve the cause before repeating the affected verification |
| Returning to an earlier phase means restarting the task | Reassess affected outcomes and preserve unaffected evidence |
| Every specialist in the phase must be invoked | Applicability determines which responsibilities are required |
| The requested output exists, so the task is fulfilled | Assess the outcome against its acceptance criteria and applicable phase gates |

## Red Flags

- Routing based solely on keywords or a named skill.
- Selecting a specialist without assessing its applicability criteria.
- Invoking a specialist in a phase other than its assigned phase.
- Treating the discovery tree as a fixed invocation sequence.
- Routing a problem according to where it was discovered instead of who owns its resolution.
- Continuing an established route after a skill's outcome invalidates it.
- Repeating completed actions without a change in scope, evidence or prerequisites.
- Returning to an earlier phase without identifying the outcome that requires reassessment.
- Routing an architecture review before the engineering verdict.
- Treating backlog operations as engineering lifecycle phases.

## Completion

Determine whether the requested outcome and all applicable phase exit gates are satisfied.

- [ ] The requested outcome satisfies the established acceptance criteria.
- [ ] Every applicable phase outcome is established.
- [ ] Supporting evidence remains valid for the current implementation.
- [ ] No unresolved action requires further routing.

If completion cannot be established, identify the outstanding outcome and its owning phase.
