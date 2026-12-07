---
name: skill-master
description: Check whether a request concerns the project, then route project work to the owning skills in order. Use at the start of every request and whenever the next action needs a different skill.
---

# Skill Master

## Overview

Select and invoke the skill that owns the next action, using the required outcome, stage and evidence.

## Prerequisites

Use the request and the lifecycle scope in WORKFLOW.md section 1 for the initial scope check. For project-related work, follow the shared reading requirements in `AGENTS.md`. Read the task rules in WORKFLOW.md section 1, section 3 for read-only or operations requests, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the matching backlog entry and PROJECT.md where available.

## When to Use

- A request has arrived or resumed and needs its next applicable action routed.
- The current action ends, the work reaches a stage boundary or new evidence changes the expected route.
- The user names a skill or asks which skill fits.

### When Not to Use

- The action performs the project work assigned to a routed skill.

## Ownership

Own routing, invocation and handovers. Do not perform the routed action or record its results or task status on the owning skill's behalf. Use AGENTS.md for authorization and WORKFLOW.md for stage gates.

## Work Procedure

1. Check whether the request is about the project or asks for work on it. Apply the scope rule in WORKFLOW.md section 1. End routing for any unrelated portion so it can be answered directly. For project-related work, identify the requested outcome and next action. On resume, validate the recorded next action against current evidence using the task record, checkpoint or claim.
2. Select the next skill under **Skill Discovery**.
3. Give the opening line required by AGENTS.md section 1. Supply the expected route and reason to the skill handling the task record.
4. Invoke one work skill per action. Give it the scope, prerequisites and evidence it needs. Split work that spans skills into ordered actions.
5. Receive the result and evidence recorded by the owning skill. Carry them forward with the stage and next action under **Sequential execution** in WORKFLOW.md section 1 and Best Practices section 2.
6. Apply **Lifecycle Sequence** to route the next action. In FINALIZE, route each applicable action and its reporting to the owning skill. Route backlog closure under **Closure** in WORKFLOW.md section 1.

## Skill Discovery

Skill Master selects skills by the outcome the user needs and the responsibility for the next action. Use the Quick Reference from the current stage onward. Confirm each candidate's **When to Use** and **When Not to Use**, including when the user names a skill. Use the evidence and Best Practices section 1 to resolve ambiguous matches.

A request may need several skills across its actions. Reassess the match when scope, stage or evidence changes. Apply **Lifecycle Sequence** and invoke the selected skill for each action under **Work Procedure**.

For “Fix the login API and add a unit test,” route required intake to **backlog-management**. Use **debugging-and-diagnostics** if the cause is unknown, then route a confirmed first-party handler fix and its covering test to **backend-engineering**. Route engineering review to **code-review-and-quality** and security review when the change meets WORKFLOW.md section 4. Route formal closure in FINALIZE under **Closure** in WORKFLOW.md section 1.

## Lifecycle Sequence

Use the mandatory stages and exit gates in WORKFLOW.md section 1. Advance directly to the next applicable stage when intervening stages have no required work. Keep the stage order and use **Stage transitions** when evidence requires backtracking. For a simple request, route a brief approach and applicable checks in PLAN.

Follow **Slices** in WORKFLOW.md section 1. Use **Stage transitions** to resume at the next stage's first applicable row.

For focused verification, invoke the skill whose Work Procedure owns the check. Route separately requested verification or engineering review to **code-review-and-quality** when its selection criteria apply. When VERIFY is blocked, use the workflow's **Blocked or deferred checks** rule.

Route early shared prerequisite checks to **code-review-and-quality** in the current stage. Resume the dependent action when the result unblocks it. If a release candidate has no current full-suite decision, route that decision to **code-review-and-quality** before **repository-and-release** verifies the candidate.

## Quick Reference

Use the rows in lifecycle order. Within BUILD, use the plan's prerequisite order under **Slices** in WORKFLOW.md section 1, including when a contract artifact or adapter must precede its consumer. Invoke the owning skill again when its procedure covers an action in another stage, such as focused verification or final reporting. Record why an optional stage is inapplicable when its omission affects routing.

| Stage | Applicable skill | Intent of the next action |
|---|---|---|
| DEFINE | **backlog-management** | Register or match a task before clarification, record provisional intake or reconcile task status. |
| DEFINE | **question-and-answer** | Answer a project question from existing evidence or resolve a choice blocking the next action. |
| DEFINE | **specifications-and-requirements** | Define requirements or acceptance criteria, identify required tools, or update the project profile. |
| PLAN | **planning-and-task-breakdown** | Choose an approach and applicable checks for an agreed outcome. Order steps and dependencies when needed. |
| BUILD | **devops-and-configuration** | Set up or change toolchains, environments, containers, CI or shared configuration. |
| BUILD | **backend-engineering** | Implement or fix first-party API handlers, business logic, persistence, jobs or other non-client code. |
| BUILD | **frontend-ui-engineering** | Implement or fix screens, components, client behavior, accessibility or interface states. |
| BUILD | **api-and-integration** | Change a shared API contract or a third-party integration. |
| VERIFY | **test-driven** | Add or fix a standalone maintained test or fixture and record its results. |
| VERIFY | **debugging-and-diagnostics** | Investigate unexpected behavior or a failed check whose cause is unknown. |
| VERIFY | **performance-and-optimization** | Measure, investigate or improve performance against a target. |
| REVIEW | **code-review-and-quality** | Review engineering quality, assess verification evidence or decide whether a full suite is required. |
| REVIEW | **security-and-hardening** | Assess reachable security risks or review a security-sensitive change. |
| FINALIZE | **documentation-and-comments** | Write or verify documentation and comments against implemented behavior. |
| FINALIZE | **repository-and-release** | Check repository or release state or carry out an authorized repository, release or deployment action. |
| FINALIZE | **backlog-management** | Assess closure readiness from recorded evidence and close an eligible entry. |

## Invokable skills by stage

This index groups the Quick Reference skills by stage. Use the Quick Reference and each skill's selection criteria for routing, including actions owned by a skill in another stage.

| Stage | Invokable skills |
|---|---|
| DEFINE | **backlog-management**, **question-and-answer**, **specifications-and-requirements** |
| PLAN | **planning-and-task-breakdown** |
| BUILD | **devops-and-configuration**, **backend-engineering**, **frontend-ui-engineering**, **api-and-integration** |
| VERIFY | **test-driven**, **debugging-and-diagnostics**, **performance-and-optimization** |
| REVIEW | **code-review-and-quality**, **security-and-hardening** |
| FINALIZE | **documentation-and-comments**, **repository-and-release**, **backlog-management** |

## Stage transitions

Find the condition in the column for the current stage, then route to the stage in that row. Apply the backtracking, authorization, and closure rules in WORKFLOW.md and AGENTS.md.

| Destination | From VERIFY | From REVIEW | From FINALIZE |
|---|---|---|---|
| **DEFINE** | Verification exposes an incorrect requirement, acceptance criterion or assumption, or a blocking choice. | Review exposes a requirement problem or a blocking choice. | A final check exposes a requirement problem or a blocking choice. |
| **PLAN** | Verification invalidates the approach, dependency order or a plan step. | Review exposes a flaw in the approach or plan. | A final check shows the plan needs correction. |
| **BUILD** | Verification exposes an in-scope defect or a missing or inadequate covering check. | Review exposes an in-scope defect or an inadequate check. | A final check exposes an in-scope defect or a missing or inadequate check. |
| **VERIFY** | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. |
| **REVIEW** | Advance after the applicable VERIFY gate is met. Route a required separate verdict on available evidence under **Blocked or deferred checks** when a check cannot run. | Complete remaining reviews and finalize the full-suite decision. | Refresh review evidence affected by final changes or completed checks. If verification needs updating first, route to VERIFY. |
| **FINALIZE** | Complete REVIEW first when required. Otherwise advance after the VERIFY gate is met. | Advance when the applicable exit gates are met. | Continue applicable final actions, then follow **Closure** in WORKFLOW.md section 1. |

Use **debugging-and-diagnostics** for unexplained failures routed to VERIFY. When DEFINE resolves a blocking choice, revisit any affected requirements or plan before resuming at the recorded return point.

## Completion Checklist

- [ ] Required intake came before work. Applicable rows ran in order, with one work skill per action.
- [ ] Each loaded skill matched its When to Use for the action.
- [ ] The expected route and reason were recorded where a task record applies.
- [ ] Every handover recorded the stage, evidence and next skill.
- [ ] DEFINE, PLAN and FINALIZE ran in order, and all applicable exit gates were met.

## Reporting

Pass relevant routing decisions and the next action to the skill reporting the outcome.
