---
name: planning-and-task-breakdown
description: Turns a defined outcome into an implementation approach with ordered work and verification checks. Use when asked for a plan, task breakdown or comparison of approaches, when dependency order needs establishing, or when new evidence invalidates the current plan.
---

# Planning and Task Breakdown

## Goal and Why

| Goal | Why |
|---|---|
| Produce a plan proportional to the task, grounded in current sources, with observable implementation outcomes, dependencies and verification criteria. | Explicit dependencies and checks help implementers spot blockers early and verify the result without repeating discovery. |

## Prerequisites

- Read `references/best-practices.md` in full.

## When to Use

- Establishing an implementation approach and applicable checks for a defined outcome.
- Preparing a requested plan, task breakdown or comparison of implementation approaches.
- Revising a plan invalidated by new evidence.

### When Not to Use

- The action establishes requirements, identifies required tools or creates or refreshes the project profile.
- The current plan still covers the approved outcome, prerequisites and checks.
- The applicable actions, approach and dependency order are already established and no plan is requested.

## Plan Shape

Keep the plan proportional to the work.

### Direct Request

- Approach.
- Affected files or responsibilities.
- Acceptance criteria and covering checks.

### Dependent Implementation

- Ordered implementation steps.
- Expected result and acceptance criteria per step.
- Affected files and consumers.
- Dependencies and prerequisites.
- Covering checks and required evidence.

Include applicable assumptions, blockers, approval boundaries and out-of-scope work.

Choose the simplest supported approach. Compare alternatives when they materially affect the outcome or implementation risk. Reassess affected steps and dependencies when new evidence invalidates the plan, preserving unaffected steps and evidence.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The task is simple, no plan needed | Size the plan to the work |
| We'll figure out the details while building | Resolve material dependencies and contract decisions first |
| The user didn't mention it, so it's out | Account for implied requirements and record assumptions |
| The plan is written, so it stays | Revise affected steps when evidence invalidates them |
| More detail makes a better plan | Include only detail needed for execution and verification |
| The existing implementation probably works this way | Ground the approach in current source and contracts |
| The plan authorizes the action | Restricted actions still require authorization |

## Red Flags

- Plans based on assumptions rather than inspected evidence.
- Cyclic dependencies or unmet prerequisites.
- Missing features, contracts or resources implied by the request.
- Unrecorded assumptions or deferred work.
- Speculative abstractions or unnecessary implementation steps.
- Restricted actions treated as authorized by the plan.

## Verification

- [ ] Check that the plan covers the defined outcome within authorized scope and reflects current sources, affected features and consumers.
- [ ] Give each step an observable result and a valid dependency order. Map each applicable acceptance criterion to a planned check at the affected boundary and state what result would satisfy it.
- [ ] Identify the first authorized action. Put each blocking decision or approval beside the work it governs and state what allows that work to start or resume. Record applicable assumptions and exclusions.
- [ ] For a planning-only request, state what can proceed within the current scope. Label the first implementation action as contingent on authorization to proceed, even if its technical prerequisites are met.
