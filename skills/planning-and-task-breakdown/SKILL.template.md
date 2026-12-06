---
name: planning-and-task-breakdown
description: Turn a defined outcome into a source-grounded implementation plan with ordered steps, prerequisites and verification. Use for requested plans, multi-step work and replanning when evidence changes the approach.
---

# Planning and Task Breakdown

## Overview

Make the next implementation step clear. Size the plan to the task and connect each step to the approved outcome and evidence needed to verify it.

## Prerequisites

Read the applicable requirements in `AGENTS.md`, the PLAN stage in `WORKFLOW.md`, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Consult the split rules in `WORKFLOW.md` section 2 if parts may need separate entries. Use the task's acceptance criteria, approved scope, known blockers and current source.

## When to Use

- The action orders implementation steps and checks for an established outcome.
- The user requests a plan, breakdown or comparison of implementation approaches with dependencies and verification.
- New evidence invalidates part of the current plan and the affected steps need reordering or replacement.

## When Not to Use

- The action establishes requirements, identifies required tools or creates or refreshes the project profile.
- The current plan still covers the approved outcome, prerequisites and checks.

## Work Procedure

1. Record the approach, step order, prerequisites and checks.
2. Replan when new evidence invalidates the plan.

## Plan Shape

Each step names its result, the files it adds or changes, the check that proves it and the steps it depends on.

| Avoid | Prefer |
|---|---|
| "Build the backend" | "Contacts API: list, create, update and delete routes with request validation; feature tests pass" |
| "Add auth" | "Sign-in, sign-out and current-user endpoints; protected routes return 401 without a session" |
| Steps without checks | Each step ends with an observable check |
| Layer-by-layer order | Contract first, then working paths end to end |

For a new application, the plan inventories everything the request implies, such as accounts, each resource and the screens that use them, before ordering any step.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The task is simple, no plan needed | Size the plan down; don't skip what the tier requires |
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
