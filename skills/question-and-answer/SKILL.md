---
name: question-and-answer
description: Answers factual project questions from evidence and interviews the user to resolve intent, constraints and open decisions. Use when a factual project answer is requested or when progress depends on information only the user can provide.
---

# Question and Answer

## Overview

Answer factual questions from established evidence and conduct adaptive interviews until the user's intent, constraints and decisions are established.

Resolve ambiguities, identify missing information and consolidate confirmed decisions as inputs for specifications, requirements or plans, without writing them or advancing to implementation.

## Prerequisites

Read `references/BEST_PRACTICES.md` in full before proceeding.

## When to Use

- The user requests a factual project answer.
- The user presents an idea requiring further definition.
- Establishing requirements, constraints or expected behavior requires the user's input.
- An unresolved decision blocks the next action.
- The user requests an interview to develop or refine an idea.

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

1. Establish the user's objective, existing context and intended outcome.
2. Inspect relevant project evidence before asking questions that the source may already answer.
3. For factual questions, provide the supported answer, cite its source and disclose unknowns.
4. For interviews, identify material information gaps and prioritize them by their effect on the intended outcome.
5. Ask the next focused question. Provide options, trade-offs and a recommendation when useful.
6. Wait for the user's answer. Resolve ambiguity or conflicting decisions before proceeding.
7. Record each decision as `Confirmed` or `Assumed` with its basis, along with constraints and remaining questions. Keep unanswered blocking choices open under AGENTS.md section 2.
8. Reassess information completeness. Repeat the interview until material gaps are resolved or a blocker prevents continuation.
9. Consolidate the established decisions, assumptions, constraints and open questions as inputs for the requested specification, requirements or plan.
10. Present the consolidated decisions for user confirmation and report whether they are complete.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| I know what the user probably wants | Material intent must be established |
| The initial request is enough | Assess completeness before concluding |
| I can decide this for the user | Unresolved material choices require authorization |
| More questions make a better interview | Ask only questions that improve the outcome |
| The user agreed to one option | Agreement does not resolve unrelated choices |
| The answer sounds reasonable | Resolve ambiguity and contradictions |
| The interview is taking too long | Do not skip material decisions |
| The specification is ready | Readiness does not authorize implementation |

## Red Flags

- Premature conclusions from incomplete information.
- Multiple dependent questions asked before earlier answers are established.
- Repeated questions about confirmed decisions.
- Material assumptions presented as requirements.
- Unresolved contradictions in the consolidated outcome.
- Questions unrelated to the intended deliverable.
- Recommendations presented as user decisions.
- Implementation started without authorization.

## Verification

- [ ] User objective and intended outcome established.
- [ ] Relevant existing evidence inspected.
- [ ] Factual claims cite their source; unknowns are stated as unknown.
- [ ] For interviews, material information gaps identified and resolved.
- [ ] For interviews, confirmed decisions distinguished from assumptions.
- [ ] For interviews, user confirmation of the consolidated decisions obtained.
- [ ] Contradictions and ambiguities resolved or reported.
- [ ] Remaining blockers and limitations disclosed.
- [ ] No project files changed and no unauthorized implementation performed.
