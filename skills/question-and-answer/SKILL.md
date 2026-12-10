---
name: question-and-answer
description: Answers factual project questions from evidence and interviews the user to resolve intent, constraints and open decisions. Use when a factual project answer is requested or when progress depends on information only the user can provide.
---

# Question and Answer

## Overview

Provide evidence-grounded project answers and establish user intent through focused, adaptive interviews.

## Prerequisites

- Read `references/BEST_PRACTICES.md` in full before proceeding.

## When to Use

- Answering factual project questions.
- Developing or refining an idea through user interviews.
- Clarifying requirements, constraints or expected behavior.
- Resolving material decisions that require user input.

### When Not to Use

- The action writes requirements, acceptance criteria or the project profile from established decisions.
- The action implements an approved change or administers a task register.
- The action diagnoses unexpected behavior or gives a review or security verdict.
- The information required for the next action is already established.

## Ownership

- Factual project answers.
- User interviews.
- Clarification of intent, constraints and expected behavior.
- Records of confirmed decisions, assumptions and unresolved questions.

## Constraints

- Do not modify project source or tests.
- Do not present assumptions as confirmed decisions.
- Do not ask questions already answered by the user or established evidence.
- Do not report completion while material decisions remain unresolved.
- Do not treat interview completion as implementation authorization.

## Process

1. Establish the user's objective and intended outcome.
2. Inspect relevant project evidence and established decisions.
3. For factual questions, provide the supported answer, cite its source and disclose unknowns. Complete applicable **Verification** and conclude.
4. For interviews, identify and prioritize material information gaps.
5. Ask the next focused question. Provide options, trade-offs and a recommendation when useful.
6. Wait for the user's answer. Resolve ambiguity and conflicting decisions before proceeding.
7. Record decisions as `Confirmed` or `Assumed` with their basis. Preserve constraints and unresolved questions. Keep unanswered blocking choices open under AGENTS.md section 2.
8. Reassess completeness after each answer. Repeat from step 4 until material gaps are resolved or a blocker prevents continuation.
9. Consolidate established decisions, assumptions, constraints and unresolved questions.
10. Present the consolidated outcome for user confirmation. Complete applicable **Verification** and report readiness or remaining blockers.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| I know what the user probably wants | Establish material intent through evidence or confirmation |
| The initial request is enough | Assess completeness against the intended outcome |
| I can decide this for the user | Material decisions require authorization |
| More questions make a better interview | Ask only questions that affect the outcome |
| Agreement on one option resolves the rest | Preserve unrelated open decisions |
| The interview is taking too long | Do not skip material decisions |
| Confirmed requirements authorize implementation | Confirmation establishes intent, not additional authorization |

## Red Flags

- Factual claims unsupported by project evidence.
- Inferred behavior presented as established fact.
- Dependent questions asked before earlier answers are resolved.
- Repeated questions about established information.
- Assumptions or recommendations presented as confirmed decisions.
- Unresolved contradictions in the consolidated outcome.
- Questions unrelated to the intended deliverable.
- Completion claimed despite material information gaps.
- Unauthorized project changes or implementation.

## Verification

- [ ] User objective and intended outcome are established.
- [ ] Relevant project evidence and existing decisions are inspected.
- [ ] Factual claims cite their sources and distinguish unknowns.
- [ ] For interviews, material information gaps are assessed.
- [ ] For interviews, confirmed decisions and assumptions are distinguished.
- [ ] For interviews, applicable contradictions are resolved.
- [ ] For completed interviews, consolidated decisions are confirmed by the user.
- [ ] Remaining questions, blockers and limitations are disclosed.
- [ ] No project files changed and no unauthorized implementation performed.
