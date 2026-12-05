---
name: debugging-and-diagnostics
description: Investigate unexpected behavior and failed checks. Use to reproduce symptoms, isolate their cause, distinguish application, test and environment failures, and record diagnostic evidence.
---

# Debugging and Diagnostics

## Overview

Turn a symptom into a reproducible failure and a supported explanation. Record what was observed, where it diverged from expected behavior, and what to check after an authorized correction.

## Prerequisites

Read the applicable authorization and verification rules in `AGENTS.md`, the lifecycle and evidence terms in `WORKFLOW.md`, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the reported symptom, expected behavior, relevant source and available check output.

## When to Use

- A failure with no recorded cause.
- Behavior that differs from an approved contract at an unlocated point.
- Output is a reproduction and a supported cause, not the fix.

## Load Conditions

This skill can load in these stages when its When to Use conditions are met:

**DEFINE**

- Reproduces a reported failure.
- Records its cause.
- Records the cause from approved log or trace evidence when the failure doesn't reproduce locally.

**VERIFY**

- Isolates the cause of a failed check before any correction.

**REVIEW**

- Reports the reproduction, the supported cause and the check that would confirm a fix.

## Completion Checklist

- [ ] Expected and observed behavior are tied to a source revision or snapshot.
- [ ] Reproduction steps or their limits are recorded.
- [ ] The explanation distinguishes observations from hypotheses.
- [ ] The record identifies the affected boundary and the next useful check.

## Reporting

Report the symptom, reproduction status, supporting evidence and confirmed cause or remaining uncertainty. Include the next diagnostic or verification action.
