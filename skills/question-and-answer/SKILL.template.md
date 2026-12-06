---
name: question-and-answer
description: Answer factual questions about the project from existing evidence and cite the relevant sources. When an unresolved choice about stack, scope, data ownership or architecture blocks the next step, group the questions and options in one message per round.
---

# Question and Answer

## Overview

Give factual answers about the project, grounded in the current source. Every claim points to the file, symbol or record it comes from. Anything the source doesn't establish is reported as unknown, never assumed.

Work in the other direction too: when the next step depends on a choice only the user can make, ask it as a short series of questions with options and a recommendation, and record the answers.

## Prerequisites

Read the applicable rules in `AGENTS.md`, the evidence terms in `TASK_LIFECYCLE.md` section 4, and this skill's [references/BEST_PRACTICES.md](references/BEST_PRACTICES.md). Use the question, the relevant source, PROJECT.md and any recorded decisions.

## When to Use

- The action answers a factual project question from existing evidence or asks for a decision that blocks the next action.
- The question concerns how the project works, where behavior is implemented or which consumers a proposed change would affect.
- The next action depends on a choice covered by AGENTS.md section 2 that the request, source and recorded defaults leave open.

## When Not to Use

- The action answers a question about recorded task status or readiness.
- The action establishes requirements, identifies required tools or creates or refreshes the project profile.
- The action diagnoses unexpected behavior, gives a review verdict, assesses security risks or measures performance.

## Reference navigation

Read [Workflow](references/WORKFLOW.md) before executing this skill. Read the applicable sections of [Best Practices](references/BEST_PRACTICES.md). Load supporting references when their topics apply, including any referenced by the procedure; read Reporting before handover or final reporting. Resolve shared task rules in Skill Master's references and backlog intake rules in Backlog Management's references, not in this skill's local workflow.

- [WORKFLOW](references/WORKFLOW.md): Work Procedure; Completion Checklist.
- [REPORTING](references/REPORTING.md): Reporting.
- [GUIDANCE](references/GUIDANCE.md): Common Rationalizations; Red Flags.
- [THE FOUR PRINCIPLES](references/THE_FOUR_PRINCIPLES.md): The Four Principles.
- [ASKING THE USER](references/ASKING_THE_USER.md): Asking the User.
