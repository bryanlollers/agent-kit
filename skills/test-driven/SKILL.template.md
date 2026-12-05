---
name: test-driven
description: Design and implement task-level tests from approved behavior. Use for test-first behavior changes, reproducing confirmed defects with regression tests, and adding or correcting focused test coverage.
---

# Test Driven

## Overview

Add and correct maintained tests when the test itself is the deliverable. Keep tests tied to approved behavior, observable outcomes and the project's normal entry points.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Read this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md), the approved acceptance criteria, affected contracts, existing tests and project test commands.

## When to Use

- The test itself is the deliverable.
- Coverage for working behavior, or a regression test ahead of a fix.
- Fixing a test, fixture or expectation local to one feature.
- No production code changes.

## Load Conditions

This skill can load in these stages when its When to Use conditions are met:

**BUILD**

- Writes or corrects the maintained test that is the deliverable.

**VERIFY**

- Records the result for the kind of test.
- Reruns affected checks.

**REVIEW**

- Reviews its own diff when the tier doesn't call for a separate verdict.

## Completion Checklist

- [ ] Assertions follow approved behavior and exercise an observable result.
- [ ] The chosen boundary covers the acceptance criteria and affected interactions.
- [ ] Existing coverage is preserved and fixtures use isolated test data.
- [ ] Baseline and post-change results, or their limitations, are recorded.

## Reporting

Record the cases covered, the commands and results, and any remaining gap. Distinguish a reproduced defect, a passing regression check and a check that could not run.
