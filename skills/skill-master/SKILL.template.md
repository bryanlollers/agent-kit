---
name: skill-master
description: Route each request to the skills that do the work, in order, and hand over between them as the task moves through its stages. Use at the start of every request and whenever the next action needs a different skill.
---

# Skill Master

## Overview

Route each request by outcome, current stage and evidence.

Applicable skills govern project work. Before performing a governed action, confirm which skill owns it, activate that skill, and load its workflow and applicable references. Carry out the workflow, including its prerequisites and mandatory steps.

Scale the depth of execution to the task. Size, familiarity, confidence, convenience and perceived overhead never authorize skipping a skill or mandatory step. Apply exceptions only under the governing policies and authorization rules.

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

## Reference navigation

Read each reference before the action it governs when its **Read when** condition applies.

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when routing or resuming work. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Matching when choosing a skill. Handovers when changing skills. |
| [EVIDENCE_AND_STATUS.md](references/EVIDENCE_AND_STATUS.md) | Read the matching subsection for evidence, severity, task status or reporting. Use the security subsections when establishing baseline controls or classifying a change or risk. |
| [EXECUTION_MODES.md](references/EXECUTION_MODES.md) | Classifying the request at intake or when its type changes. |
| [GUIDANCE.md](references/GUIDANCE.md) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [HANDOVER.md](references/HANDOVER.md) | Switching skills or resuming from a saved action. |
| [REPORTING.md](references/REPORTING.md) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [SKILL_ROUTING.md](references/SKILL_ROUTING.md) | Selecting a skill for the next action. |
| [STAGE_TRANSITIONS.md](references/STAGE_TRANSITIONS.md) | Advancing a stage or rerouting after a failure, correction or evidence gap. |
| [TASK_LIFECYCLE.md](references/TASK_LIFECYCLE.md) | Apply the current stage and its exit gate. Read the named subsection before slicing, checkpointing, backtracking, handling blocked checks or evaluating closure. |
