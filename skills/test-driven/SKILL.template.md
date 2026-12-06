---
name: test-driven
description: Deliver a standalone test or fixture for approved behavior. Use to add or correct focused coverage, fix a local test defect, or write a regression test for a confirmed defect ahead of its fix.
---

# Test Driven

## Overview

Add and correct maintained tests when the test itself is the deliverable. Keep tests tied to approved behavior, observable outcomes and the project's normal entry points.

## Prerequisites

Read approved acceptance criteria, affected contracts, existing tests and project test commands.

## When to Use

- The action delivers a maintained test or fixture as a standalone result.
- The task adds or corrects focused coverage for established behavior, or writes a regression test for a confirmed defect ahead of the fix.
- The failure is in a test, fixture or expectation local to one feature, with evidence that the test needs correction.

## When Not to Use

- The action diagnoses an unexpected result whose cause is still unknown.
- The tests are part of implementing a production behavior change in the same action.
- The change is to shared test infrastructure, runners or CI.

## Reference navigation

| Reference | Read when |
|---|---|
| [WORKFLOW.md](references/WORKFLOW.md) | Always when this skill is activated. |
| [BEST_PRACTICES.md](references/BEST_PRACTICES.md) | Acceptance cases, boundaries and determinism when designing tests. Baseline and rerun when proving coverage. |
| [Practical guidance](references/BEST_PRACTICES.md#practical-guidance) | Checking a proposed shortcut, skipped step or suspect handoff. |
| [Reporting](references/WORKFLOW.md#reporting) | Handing off a result, reporting an intermediate result that needs this skill's evidence, or preparing the final skill report. |
| [Test Cycle](references/WORKFLOW.md#test-cycle) | Writing or checking a regression or coverage test. |
