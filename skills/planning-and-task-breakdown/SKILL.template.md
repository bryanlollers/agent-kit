---
name: planning-and-task-breakdown
description: Choose a source-grounded approach and applicable checks for a defined outcome. Use for requested plans, multi-step work and replanning when evidence changes the approach.
---

# Planning and Task Breakdown

## Overview

Make the next action clear. Size the plan to the task and connect each step to the approved outcome and evidence needed to verify it.

## Prerequisites

Read the applicable requirements in `AGENTS.md`, the PLAN stage in `WORKFLOW.md`, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Consult the split rules in `WORKFLOW.md` section 2 if parts may need separate entries. Use the requested outcome, approved scope and applicable evidence, acceptance criteria and blockers.

## When to Use

- The action chooses an approach and applicable checks for an established outcome, including a brief plan for a direct request.
- The user requests a plan, breakdown or comparison of implementation approaches with dependencies and verification.
- New evidence invalidates part of the current plan and the affected steps need reordering or replacement.

### When Not to Use

- The action establishes requirements, identifies required tools or creates or refreshes the project profile.
- The current plan still covers the approved outcome, prerequisites and checks.

## Work Procedure

1. Establish the approach and applicable checks. For work with dependent steps, specify their order and prerequisites. Record the plan when a task record applies.
2. Replan when new evidence invalidates the plan.

## Plan Shape

For a direct request, capture the approach and applicable check. For implementation with dependent steps, name each result, affected files, covering check and prerequisites.

| Avoid | Prefer |
|---|---|
| "Build the backend" | Add list, create, update and delete routes for contacts with request validation. Check that the feature tests pass. |
| "Add auth" | Add sign-in, sign-out and current-user endpoints. Check that protected routes return `401` without a session. |
| Steps without checks | Each step ends with an observable check |
| Layer-by-layer order | Define the contract first, then deliver working paths end to end. |

For a new application, the plan inventories everything the request implies, such as accounts, each resource and the screens that use them, before ordering any step.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The task is simple, no plan needed | Size the plan to the dependencies, risks and checks |
| We'll figure out the details while building | Undecided contracts surface as rework across both sides |
| The user didn't mention it, so it's out | Record what the request implies and mark assumptions for confirmation |
| The plan is written, so it stays | Replan when evidence invalidates a step |

## Red Flags

- Steps with no observable result or check.
- A dependency order with cycles, or steps that need work scheduled later.
- A new application plan that omits accounts, contracts or a resource the request implies.
- Assumptions that affect scope recorded nowhere.

## Completion Checklist

- [ ] The plan fits the authorized outcome and follows current source and contracts.
- [ ] Steps have observable results and a dependency order without cycles.
- [ ] Verification covers acceptance criteria and affected consumers.
- [ ] The next action, blockers and required approvals are clear.

## Reporting

Record the chosen approach, ordered work, checks and next action. Include proposed splits and material assumptions when they affect execution.
