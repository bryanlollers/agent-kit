---
name: question-and-answer
description: Answers factual project questions and interviews users to clarify intent. Use when asked how the project works, when developing or refining an idea through an interview, or when a material requirement, constraint or decision depends on user input.
---

# Question and Answer

## Goal and Why

| Goal | Why |
|---|---|
| Answer project questions using evidence and establish user intent through focused, adaptive interviews. | Unresolved assumptions can drive the wrong implementation. Focused questions surface decisions that materially affect the outcome. |

## Prerequisites

- Read `references/best-practices.md` in full.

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
- Do not report an interview or dependent outcome complete while its material decisions remain unresolved.
- Do not treat interview completion as implementation authorization.

- Keep unanswered blocking choices open until the user resolves them. In interviews, allow the user to answer a focused question before proceeding to dependent questions or decisions.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| I know what the user probably wants | Establish material intent through evidence or confirmation |
| The initial request is enough | Assess completeness against the intended outcome |
| I can decide this for the user | Material decisions require authorization |
| More questions make a better interview | Ask only questions that affect the outcome |
| Agreement on one option resolves the rest | Preserve unrelated open decisions |
| The interview is taking too long | Do not skip material decisions |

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

- [ ] Answer the factual question from current project evidence. Cite the source or confirmed decision for each material claim and distinguish observed behavior from inference or proposed behavior.
- [ ] For interviews, assess material gaps, resolve applicable contradictions and distinguish assumptions from confirmed decisions. Obtain user confirmation of consolidated decisions before concluding a completed interview.
- [ ] For an open decision, state what it blocks and ask the focused question needed to resolve it when clarification is in scope. Report remaining limitations and confirm the inquiry itself left project files untouched.
