---
name: question-and-answer
description: Answer factual questions about the project from existing evidence and cite the relevant sources. When an unresolved choice about stack, scope, data ownership or architecture blocks the next step, group the questions and options in one message per round.
---

# Question and Answer

## Overview

Give factual answers about the project, grounded in the current source. Every claim points to the file, symbol or record it comes from. Anything the source doesn't establish is reported as unknown, never assumed.

Work in the other direction too: when the next step depends on a choice only the user can make, ask it as a short series of questions with options and a recommendation, and record the answers.

## Prerequisites

Use the question, relevant source, PROJECT.md and recorded decisions. Use evidence terms in EVIDENCE_AND_STATUS.md.

## When to Use

- The action answers a factual project question from existing evidence or asks for a decision that blocks the next action.
- The question concerns how the project works, where behavior is implemented or which consumers a proposed change would affect.
- The next action depends on a choice covered by AGENTS.md section 2 that the request, source and recorded defaults leave open.

## When Not to Use

- The action answers a question about recorded task status or readiness.
- The action establishes requirements, identifies required tools or creates or refreshes the project profile.
- The action diagnoses unexpected behavior, gives a review verdict, assesses security risks or measures performance.

## Reference navigation

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when this skill is activated. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Research and answers for project questions. Impact, rationale and question grouping for unresolved decisions. |
| [ASKING_THE_USER.md](references/ASKING_THE_USER.md) | A material decision blocks dependent work. |
| [GUIDANCE.md](references/GUIDANCE.md) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [REPORTING.md](references/REPORTING.md) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [THE_FOUR_PRINCIPLES.md](references/THE_FOUR_PRINCIPLES.md) | Researching an answer or resolving a blocking choice. |
