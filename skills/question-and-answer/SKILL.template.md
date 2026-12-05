---
name: question-and-answer
description: Answer questions about the project from its source, such as how code works, where something lives, what a change would affect and why a design is the way it is, with references to the evidence. Use when the request is a question and changes no files.
---

# Question and Answer

## Overview

Give factual answers about the project, grounded in the current source. Every claim points to the file, symbol or record it comes from. Anything the source doesn't establish is reported as unknown, never assumed.

## Prerequisites

Read the applicable rules in `AGENTS.md`, the evidence terms in `WORKFLOW.md` section 4, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the question, the relevant source, PROJECT.md and any recorded decisions.

## When to Use

- A question about the project that changes no files.
- How code works, where something lives, or what calls what.
- What a proposed change would affect.
- Why the code or design is the way it is, from recorded evidence.

**When NOT to use:**

- Status and readiness questions about backlog entries.
- A failure with no recorded cause.
- Judging quality or finding risks.
- A performance target, regression or slowness to measure.

## Load Conditions

This skill can load in these stages when its When to Use conditions are met:

**DEFINE**

- Identifies what the question needs.
- Locates where in the source the answer lives.

**REVIEW**

- Answers from that evidence, with references.
- States what remains unknown.

## The Four Principles

### 1. Answer From Source

Read the code, configuration and records before answering. Memory, names and comments are leads, not evidence.

### 2. Show Where It Comes From

Point to the file, symbol, line range or record behind each claim, so the user can check it.

### 3. Say What Is Unknown

When the source doesn't settle a point, say so and name what would. Never fill a gap with a plausible guess.

### 4. Answer, Don't Change

Questions change no files. If the answer reveals a defect or a needed change, report it as a finding or a suggestion and leave the decision to the user.

## Completion Checklist

- [ ] The answer addresses the question asked.
- [ ] Each claim points to its source.
- [ ] Every claim is established by the source; unknown points are stated as unknown.
- [ ] No files were changed.

## Reporting

Give the answer first, then the supporting references, then anything unknown and what would settle it.
