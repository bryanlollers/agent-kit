---
name: skill-master
description: Determines request relevance, establishes initial routing, resolves routing and lifecycle uncertainty, and assesses uncertain completion. Use at the start of every request or when routing or completion is unclear.
---

# Skill Master

## Overview

Guide project work through the applicable lifecycle phases. Establish the initial route, resolve routing uncertainty and determine whether the requested outcome is complete.

## Prerequisites

- Read `references/BEST_PRACTICES.md` in full before proceeding.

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

1. Identify the requested outcome, scope and available evidence. Determine whether the request concerns project work, a general question or a backlog operation.
2. For general questions requiring no project-specific work, conclude routing without applying the engineering lifecycle.
3. Assess applicable project profile requirements and backlog operations under **Project Profile Routing** and **Backlog Routing**.
4. Establish or reassess applicable phase outcomes using **Lifecycle Sequence** and **Phase Transitions**. Preserve outcomes supported by current evidence.
5. Identify the next unresolved action and its prerequisites. Apply the routing standards in Best Practices.
6. If no applicable action remains, assess **Completion**. If completion cannot be established, identify the outstanding outcome.
7. Select the owning skill using **Skill Discovery** and confirm its applicability.
8. Complete applicable **Verification** and invoke the selected skill with the relevant scope, constraints, prerequisites and available evidence, or report the completion assessment.

## Skill Discovery

Use the requested outcome or outstanding action to identify the owning skill.

| Phase | Skill | Responsibility |
|---|---|---|
| DEFINE | **question-and-answer** | Answers project questions and interviews the user to resolve open decisions |
| DEFINE | **specifications-and-requirements** | Establishes requirements, acceptance criteria, tooling needs and the project profile |
| PLAN | **planning-and-task-breakdown** | Chooses and orders the approach and its checks |
| BUILD | **devops-and-configuration** | Changes project setup and shared configuration |
| BUILD | **backend-engineering** | Implements server-side handlers, domain logic and non-client code |
| BUILD | **frontend-ui-engineering** | Implements client behavior and the interface |
| BUILD | **api-and-integration** | Changes shared API contracts and external integrations |
| VERIFY | **test-and-prove** | Writes maintained tests and establishes behavioral verification evidence |
| VERIFY | **debugging-and-diagnostics** | Finds and fixes the root cause of test, build and runtime failures |
| REVIEW | **code-review-and-quality** | Assesses engineering quality and verification evidence, and performs shared checks |
| REVIEW | **architecture-review** | Reviews architectural coherence, boundaries and dependency direction |
| REVIEW | **security-and-hardening** | Assesses security risks and verifies evidence for implemented security fixes |
| REVIEW | **performance-and-optimization** | Measures and improves performance against a target |
| FINALIZE | **documentation-and-adrs** | Writes and verifies documentation and architecture decision records |
| FINALIZE | **repository-and-release** | Manages authorized repository, release and live operations |

### Independent Responsibilities

| Skill | Responsibility |
|---|---|
| **skill-master** | Routing, lifecycle guidance and completion assessment |
| **backlog-management** | Backlog registration, maintenance, recovery, reconciliation and closure |

Confirm candidate skills against their **When to Use** and **When Not to Use** criteria.

Transition to the owning skill's assigned phase before invoking it.

The mapping identifies responsibilities, not a fixed invocation sequence.

## Project Profile Routing

Apply the project profile requirements in `AGENTS.md` section 1.

Route required profile creation or refresh to `specifications-and-requirements` before dependent work.

Do not investigate project source solely to validate the profile during routing.

## Backlog Routing

Apply `AGENTS.md` section 9 to determine when `backlog-management` must be invoked.

`backlog-management` operates independently of the engineering lifecycle phases. Backlog operations do not change the current phase or replace its exit gates.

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

When a skill modifies source within its authorized responsibilities, reassess affected phase outcomes and supporting evidence. Do not repeat implementation work solely because the modification occurred outside BUILD.

### When User Clarification Is Required

Resolve the outstanding decision in DEFINE.

Reassess affected requirements and the approach before continuing dependent work.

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
- Treating the skill mapping as a fixed invocation sequence.
- Routing a problem according to where it was discovered instead of who owns its resolution.
- Continuing an established route after a skill's outcome invalidates it.
- Repeating completed actions without a change in scope, evidence or prerequisites.
- Returning to an earlier phase without identifying the outcome that requires reassessment.
- Routing an architecture review before the engineering verdict.
- Treating backlog operations as engineering lifecycle phases.
- Applying the engineering lifecycle to unrelated general questions.
- Repeating implementation work already completed within another skill's authorized responsibilities.

## Completion

Determine whether the requested outcome and all applicable phase exit gates are satisfied.

- [ ] The requested outcome satisfies the established acceptance criteria.
- [ ] Every applicable phase outcome is established.
- [ ] Supporting evidence remains valid for the current implementation.
- [ ] No unresolved action requires further routing.

If completion cannot be established, identify the outstanding outcome and its owning phase.

## Verification

- [ ] The request and applicable responsibilities are correctly classified.
- [ ] Applicable project profile and backlog requirements are assessed.
- [ ] Applicable phase outcomes and outstanding requirements are identified.
- [ ] The next unresolved action and its prerequisites are established.
- [ ] The selected skill owns the action and satisfies its applicability criteria.
- [ ] Routing decisions are supported by available evidence.
- [ ] Unaffected outcomes and valid evidence are preserved.
- [ ] Applicable blockers and unresolved decisions are identified.
- [ ] Completion is established only when its applicable requirements are satisfied.
- [ ] No specialist responsibilities were performed.
