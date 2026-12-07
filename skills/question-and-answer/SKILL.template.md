---
name: question-and-answer
description: Answer factual questions about the project from existing evidence and cite the relevant sources. When an unresolved choice about stack, scope, data ownership or architecture blocks the next step, group the questions and options in one message per round.
---

# Question and Answer

## Overview

Give factual answers about the project, grounded in the current source. Every claim points to the file, symbol or record it comes from. Anything the source doesn't establish is reported as unknown, never assumed.

Work in the other direction too: when the next step depends on a choice only the user can make, ask it as a short series of questions with options and a recommendation, and record the answers.

## Prerequisites

Read the applicable rules in `AGENTS.md`, the evidence terms in `WORKFLOW.md` section 4, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the question, the relevant source, PROJECT.md and any recorded decisions.

## When to Use

- The action answers a factual project question from existing evidence or asks for a decision that blocks the next action.
- The question concerns how the project works, where behavior is implemented or which consumers a proposed change would affect.
- The next action depends on a choice covered by AGENTS.md section 2 that the request, source and recorded defaults leave open.

### When Not to Use

- The action answers a question about recorded task status or readiness.
- The action establishes requirements, identifies required tools or creates or refreshes the project profile.
- The action diagnoses unexpected behavior, gives a review verdict, assesses security risks or measures performance.

## Work Procedure

1. Identify whether the next action needs a factual answer or a decision from the user.
2. For a factual question, inspect the relevant source, cite the evidence and state what remains unknown.
3. For a blocking decision, follow **Asking the User** and return the recorded outcome or remaining blocker to **Skill Master**.

## The Four Principles

### 1. Answer From Source

Read the code, configuration and records before answering. Memory, names and comments are leads, not evidence.

### 2. Show Where It Comes From

Point to the file, symbol, line range or record behind each claim, so the user can check it.

### 3. Say What Is Unknown

When the source doesn't settle a point, say so and name what would. Never fill a gap with a plausible guess.

### 4. Answer, Don't Change

Questions change no files. If the answer reveals a defect or a needed change, report it as a finding or a suggestion and leave the decision to the user. The one exception is recording the user's answers to asked choices in PROJECT.md and the task record.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The function name says what it does | Names are leads; read the body |
| It probably works like most projects | Answer from this project's source |
| A quick fix while answering saves time | Questions change no files; report it |
| Saying "unknown" looks unhelpful | A guess presented as fact is worse |

## Red Flags

- Claims with no file, symbol or record behind them.
- Answers drawn from documentation or comments without checking code.
- Project files changed to answer a standalone factual question.
- Gaps filled with plausible assumptions.

## Asking the User

1. List the open choices the next step depends on. Drop any the request, source, PROJECT.md or a recorded default already settles.
2. Keep only choices that change the stack, scope, data ownership or architecture. Record smaller ones as assumptions instead of asking. When the request names a database the work will migrate or seed, add whether it is disposable to the same round, recommending yes when it will hold only data this project creates.
3. When a task record applies, record the outstanding questions and return point under WORKFLOW.md section 2 before asking. Ask in one message, at most five, most consequential first. Give each two to four options with a one-line trade-off and mark the recommended option.
4. Offer "use the recommended defaults for all" as one answer. That reply confirms every recommended option.
5. Record each answer in the same task record and as `Confirmed` in the PROJECT.md section it describes: Overview for purpose, users and data ownership, Stack for technologies and where they run, Conventions for structure and style. Leave Approved decisions to the user. Keep unanswered blocking choices open under AGENTS.md section 2.
6. When an answer opens a new choice the next step depends on, ask a follow-up round under the same rules.

The example below shows the format only. Build each round from the actual request: never reuse these questions for a different project.

```text
Request: "build a booking app for a dental clinic with Vue and Django"

1. Who books appointments? (a) Staff only [recommended] (b) Patients online as well
2. Who sees which bookings? (a) All staff see all [recommended] (b) Each dentist sees their own
3. Do patients sign in? (a) No, staff enter bookings [recommended] (b) Yes, with patient accounts
Reply with numbers and letters, or "defaults".
```

## Completion Checklist

- [ ] The answer addresses the question asked.
- [ ] Each claim points to its source.
- [ ] Every claim is established by the source; unknown points are stated as unknown.
- [ ] No files were changed, except recording the user's answers to asked choices.

## Reporting

Give the answer first, then the supporting references, then anything unknown and what would settle it.
