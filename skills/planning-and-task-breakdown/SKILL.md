---
name: planning-and-task-breakdown
description: Turns a defined outcome into an implementation approach with ordered work and verification checks. Use when asked for a plan, task breakdown or comparison of approaches, when dependency order needs establishing, or when new evidence invalidates the current plan.
---

# Planning and Task Breakdown

## Overview

Produce proportional, source-grounded plans with clear implementation steps, dependencies and verification criteria.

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

## Process

1. Confirm the defined outcome, acceptance criteria, scope and applicable constraints.
2. Inspect affected entry points, authoritative sources, contracts, dependencies and consumers.
3. Select the simplest supported approach. Compare alternatives when their differences materially affect the outcome or implementation risk.
4. For new applications or independently testable features, establish the feature map before ordering implementation steps.
5. Break down the work into observable results using **Plan Shape**. Order authoritative changes before dependent consumers.
6. Map acceptance criteria to covering checks. Identify prerequisites, blockers, approval boundaries and return points.
7. Record assumptions, deferred work and the first authorized action.
8. Complete **Verification** and report the plan, supporting evidence and outstanding decisions.

When new evidence invalidates the plan, reassess affected steps and dependencies. Preserve unaffected steps and verification evidence.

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
- Steps without observable results or covering checks.
- Cyclic dependencies or unmet prerequisites.
- Missing features, contracts or resources implied by the request.
- Unrecorded assumptions or deferred work.
- Speculative abstractions or unnecessary implementation steps.
- Restricted actions treated as authorized by the plan.

## Verification

- [ ] Check that the plan covers the defined outcome within authorized scope and reflects current sources, affected features and consumers.
- [ ] Confirm each step has an observable result and valid dependency order, and each applicable acceptance criterion has a covering check.
- [ ] Identify the first authorized action, prerequisites, assumptions, exclusions, blockers, approval boundaries and applicable return points.
