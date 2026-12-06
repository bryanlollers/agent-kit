---
name: skill-master
description: Route each request to the skills that do the work, in order, and hand over between them as the task moves through its stages. Use at the start of every request and whenever the next action needs a different skill.
---

# Skill Master

## Overview

Route each request through the Quick Reference. Use the requested outcome, the current stage and the available evidence to choose what to load next.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Read the task rules in `WORKFLOW.md` section 1, section 3 for read-only or operations requests, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the request, the matching backlog entry and PROJECT.md where available.

## When to Use

- A request has arrived or resumed and needs its next applicable action routed.
- The current action ends, the work reaches a stage boundary or new evidence changes the expected route.
- The user names a skill or asks which skill fits.

## When Not to Use

- The action performs the project work assigned to a routed skill.

## Ownership

Own skill discovery, selection and handovers. Use AGENTS.md for authorization and core behaviors, and WORKFLOW.md for stage duties, verification and closure.

## Work Procedure

1. Identify the requested outcome and the next action. For resumed work, read the task record, checkpoint or claim and check whether it still matches the evidence.
2. Determine the next required action from the task scope, stage gates and current evidence. Select and cross-check its skill using **Skill Discovery**.
3. Give the opening line required by AGENTS.md section 1. Record the expected route and reason when there is a task record.
4. Load the selected skill and its applicable Best Practices. Follow its Work Procedure for the action. Split work that spans several skills into actions with one loaded work skill each, in table order.
5. Before handing over to the next applicable action, check that the current action satisfies **Sequential execution** in WORKFLOW.md section 1. At handover, carry forward the result, supporting evidence and next action under Best Practices section 2.
6. Continue the **Lifecycle Sequence** as the evidence changes. Apply **Verification** and **Closure** in WORKFLOW.md section 1 before reporting the outcome.

## Skill Discovery

Start with the result the next action needs to produce. Find candidate rows in the Quick Reference from the current stage onward, using each skill's description to narrow the match. Confirm the match in the skill's **When to Use** and **When Not to Use** before loading it. Apply the same check when the user names a skill.

Check the evidence when a request can point to more than one action. For example, a failing check with an unknown cause calls for diagnosis. A confirmed defect with a standalone regression test requested calls for writing that test. Use Best Practices section 1 to resolve the match.

Use this diagram to find candidate skills by stage, then follow the Quick Reference in order and confirm each skill's selection criteria.

```text
Skill Master
├── DEFINE
│   ├── backlog-management # intake
│   ├── question-and-answer
│   └── specifications-and-requirements
├── PLAN
│   └── planning-and-task-breakdown
├── BUILD
│   ├── devops-and-configuration
│   ├── backend-engineering
│   ├── frontend-ui-engineering
│   └── api-and-integration
├── VERIFY
│   ├── test-driven
│   ├── debugging-and-diagnostics
│   └── performance-and-optimization
├── REVIEW
│   ├── code-review-and-quality
│   └── security-and-hardening
└── FINALIZE
    ├── documentation-and-comments
    ├── repository-and-release
    └── backlog-management # closure
```

## Lifecycle Sequence

Follow the stage order in WORKFLOW.md section 1. Use the Quick Reference to select the applicable skill for each action.

Repeat BUILD and VERIFY for each slice under WORKFLOW.md section 1. Use **Stage transitions** to select the next stage and resume at its first applicable row. Pass the applicable exit gates before advancing.

Route engineering review to **code-review-and-quality**. When VERIFY is blocked, use the workflow's **Blocked or deferred checks** rule.

Route early shared prerequisite checks to **code-review-and-quality** in the current stage. Resume the dependent action when the result unblocks it. If a release candidate has no current full-suite decision, route that decision to **code-review-and-quality** before **repository-and-release** verifies the candidate.

## Quick Reference

This table gives the full sequence for a complete feature. Each request follows the applicable rows in order. Use the same lifecycle for every request. Apply the actions whose conditions are met and record why a stage is inapplicable when its omission affects the route.

| Stage | Skill | Summary |
|---|---|---|
| DEFINE | **backlog-management** | Registers or matches required task records before clarification, with provisional intake when choices remain open. |
| DEFINE | **question-and-answer** | Answers standalone questions from project sources or resolves blocking choices before dependent work. |
| DEFINE | **specifications-and-requirements** | Establishes requirements and tooling, and creates or refreshes the project profile. |
| PLAN | **planning-and-task-breakdown** | Breaks the outcome into ordered, verifiable steps with dependencies, ownership and checks. |
| BUILD | **devops-and-configuration** | Sets up toolchains, environments, containers, CI and shared configuration as needed. |
| BUILD | **backend-engineering** | Implements first-party API handlers, business rules, persistence, jobs and other non-client application code. |
| BUILD | **frontend-ui-engineering** | Implements client behavior, screens and components, including accessibility and interface states. |
| BUILD | **api-and-integration** | Implements shared API contracts and third-party integrations as the last applicable BUILD skill within a slice. |
| VERIFY | **test-driven** | Adds or corrects maintained tests when they are the deliverable and records their results. |
| VERIFY | **debugging-and-diagnostics** | Reproduces unexpected behavior or failed checks, isolates the cause and records diagnostic evidence. |
| VERIFY | **performance-and-optimization** | Measures a baseline, investigates bottlenecks and checks changes against the performance target. |
| REVIEW | **code-review-and-quality** | Reviews file changes, evaluates verification evidence, and records a verdict. |
| REVIEW | **security-and-hardening** | Assesses reachable security risks and records findings from the audit or finished diff. |
| FINALIZE | **documentation-and-comments** | Writes or checks documentation and comments against the behavior they describe. |
| FINALIZE | **repository-and-release** | Checks current state and carries out authorized repository, release or deployment actions. |
| FINALIZE | **backlog-management** | Closes eligible backlog entries using recorded verification and review evidence. |

This table sets the order within each slice. Use WORKFLOW.md section 1 **Slices** to resolve dependencies between slices. Each skill's selection criteria determine whether its row applies.

## Stage transitions

Use the current stage's column to route the next action. Apply the backtracking, authorization, and closure rules in WORKFLOW.md and AGENTS.md.

| Destination | From VERIFY | From REVIEW | From FINALIZE |
|---|---|---|---|
| **DEFINE** | A requirement, acceptance criterion, or assumption is wrong, or a choice blocks progress. | Review identifies a problem with the requirements or a blocking choice. | A final check exposes a problem with the requirements or a blocking choice. |
| **PLAN** | The approach, dependency order, or a plan step is wrong. | Review identifies a flaw in the approach or plan. | A final check shows the plan needs correction. |
| **BUILD** | Fix an in-scope defect or add or correct a covering check. | Address an in-scope defect or an inadequate check found in review. | A final check uncovers an in-scope defect or a check that needs to be added or corrected. |
| **VERIFY** | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. |
| **REVIEW** | Advance after applicable checks pass. Route a required separate verdict on available evidence under **Blocked or deferred checks** when a check cannot run. | Complete remaining reviews and finalize the full-suite decision. | Refresh review evidence affected by final changes or completed checks. If verification needs updating first, route to VERIFY. |
| **FINALIZE** | Proceed through REVIEW first. | Advance when the applicable exit gates are met. | Continue applicable final actions, then follow **Closure** in WORKFLOW.md section 1. |

Use **debugging-and-diagnostics** for unexplained failures routed to VERIFY. When DEFINE resolves a blocking choice, revisit any affected requirements or plan before resuming at the recorded return point.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The task is obvious, no skill needed | The skill carries the standards the work is checked against |
| One skill can cover the whole feature | Check the next action against the selection criteria when the work changes |
| We used this route last time | Recheck the current outcome, stage and evidence |

## Red Flags

- Work started before required intake or without an applicable work skill.
- A skill loaded outside its When to Use conditions.
- A handover with no recorded stage, evidence or next skill.
- A stage ended before its applicable exit gates were met.
- A route chosen from the request's wording without checking the skill's selection criteria.
- A prior route carried forward after new evidence changes the next action.
- More than one work skill loaded for the action.

## Completion Checklist

- [ ] Applicable rows ran in order.
- [ ] Each loaded skill matched its When to Use for the action.
- [ ] The expected route and reason were recorded where a task record applies.
- [ ] Every handover recorded the stage, evidence and next skill.
- [ ] Applicable exit gates were met before leaving each stage.

## Reporting

Report the route when it helps explain the outcome. Include any skipped stage or route change that affected the work, and the next action if work remains.
