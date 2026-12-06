---
name: skill-master
description: Route each request to the skills that do the work, in order, and hand over between them as the task moves through its stages. Use at the start of every request and whenever the next action needs a different skill.
---

# Skill Master

## Overview

Route each request by outcome, current stage and evidence.

## Prerequisites

Use the request, current stage, evidence, matching backlog entry and PROJECT.md where available. Every reference below is relative to this skill.

## When to Use

- A request has arrived or resumed and needs its next applicable action routed.
- The current action ends, the work reaches a stage boundary or new evidence changes the expected route.
- The user names a skill or asks which skill fits.

## When Not to Use

- The action performs the project work assigned to a routed skill.

## Ownership

Own routing, gate checks and handovers. Specialists perform the work and decide within their scopes.

## Execution Model

Activate Skill Master before task-specific work on every request. Reassess skill applicability as the action or evidence changes. Execution requires carrying out the owning skill's procedure.

### Mandatory Execution Gates

- Before performing a governed action, select and activate the owning skill. Load its workflow, applicable Best Practices and supporting references, and satisfy its prerequisites and mandatory steps.
- Before implementing, meet the applicable DEFINE, PLAN and authorization requirements.
- Follow the Lifecycle Sequence and run the required verification. Every file change requires an engineering review through **code-review-and-quality**, subject to the existing authorized exceptions in TASK_LIFECYCLE.md section 1. Passing tests provide evidence for that review, which remains required.
- Complete applicable handovers and meet the closure rules before declaring the task complete.

### Essential Anti-Rationalization

Scale the depth of execution to the task. Simplicity, familiarity, confidence, successful tests, convenience and perceived overhead never authorize skipping an applicable skill, reference, verification, review or closure requirement. Apply exceptions only under the governing policies and authorization rules.

## Work Procedure

1. Identify the requested outcome and execution mode using TASK_LIFECYCLE.md section 3, then determine the next action. For resumed work, read the task record, checkpoint or claim and check whether it still matches the evidence.
2. Determine the next required action from the task scope, stage gates and current evidence. Limit pre-activation discovery to finding governing instructions and selecting the skill. Use **Skill Discovery** to select the owner and inspect the activation criteria of every plausible match. Begin task-specific investigation under the skill that governs it.
3. Give the opening line required by AGENTS.md section 1. Record the expected route and reason when there is a task record.
4. Activate the selected skill by loading its SKILL.md, references/WORKFLOW.md and applicable Best Practices and supporting references. Satisfy its prerequisites and applicable preceding requirements before following its Work Procedure. Split work that spans several skills into actions with one loaded work skill each, in table order.
5. Before handing over to the next applicable action, check that the current action satisfies **Sequential execution** in TASK_LIFECYCLE.md section 1. Apply **Handover** in TASK_LIFECYCLE.md.
6. Continue the **Lifecycle Sequence** as evidence changes. Before reporting the task as `Complete`, confirm each applicable action ran under its owning skill and TASK_LIFECYCLE.md’s closure rules are satisfied.

## Skill Discovery

Start with the result the next action needs to produce. Find candidate rows in the Quick Reference from the current stage onward, using each skill's description to narrow the match. Confirm the match in the skill's **When to Use** and **When Not to Use** before loading it. Apply the same check when the user names a skill.

Check the evidence when a request can point to more than one action. For example, a failing check with an unknown cause calls for diagnosis. A confirmed defect with a standalone regression test requested calls for writing that test. Use Best Practices section 1 to resolve the match.

## Lifecycle Sequence

Follow the stage order in TASK_LIFECYCLE.md section 1.

Repeat BUILD and VERIFY for each slice under TASK_LIFECYCLE.md section 1. Use **Stage transitions** to select the next stage and resume at its first applicable row. Pass the applicable exit gates before advancing.

When VERIFY is blocked, use **Blocked or deferred checks** in TASK_LIFECYCLE.md section 1.

Route early shared prerequisite checks to **code-review-and-quality** in the current stage. Resume the dependent action when the result unblocks it. If a release candidate has no current full-suite decision, route that decision to **code-review-and-quality** before **repository-and-release** verifies the candidate.

## Quick Reference

Use the applicable rows in order. Record why a stage is inapplicable when its omission affects the route.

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

This table sets the order within each slice. Use TASK_LIFECYCLE.md section 1 **Slices** to resolve dependencies between slices. Each skill's selection criteria determine whether its row applies.

## Completion Checklist

- [ ] Applicable rows ran in order.
- [ ] Each loaded skill matched its When to Use for the action.
- [ ] The expected route and reason were recorded where a task record applies.
- [ ] Every handover recorded the stage, evidence and next skill.
- [ ] Applicable exit gates were met before leaving each stage.

## Reference navigation

Read each reference before the action it governs when its **Read when** condition applies.

| Reference | Read when |
|---|---|
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Matching when choosing a skill. Handovers when changing skills. |
| [EVIDENCE_AND_REPORTING.md](references/EVIDENCE_AND_REPORTING.md) | Read the matching subsection for evidence, severity, task status or reporting. Use the security subsections when establishing baseline controls or classifying a change or risk. |
| [3. Read-only and operations requests](references/TASK_LIFECYCLE.md#3-read-only-and-operations-requests) | Classifying the request at intake or when its type changes. |
| [Practical guidance](references/BEST_PRACTICES.md#practical-guidance) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [Handover](references/TASK_LIFECYCLE.md#handover) | Switching skills or resuming from a saved action. |
| [Skill Master reporting](references/EVIDENCE_AND_REPORTING.md#skill-master-reporting) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [Stage transitions](references/TASK_LIFECYCLE.md#stage-transitions) | Advancing a stage or rerouting after a failure, correction or evidence gap. |
| [TASK_LIFECYCLE.md](references/TASK_LIFECYCLE.md) | Apply the current stage and its exit gate. Read the named subsection before slicing, checkpointing, backtracking, handling blocked checks or evaluating closure. |
