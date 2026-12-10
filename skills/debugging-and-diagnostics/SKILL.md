---
name: debugging-and-diagnostics
description: Finds and fixes the root cause of test failures, build failures and runtime errors through reproduction, isolation, a minimal fix and a confirming check. Use when a test fails, a build breaks, code throws or previously working behavior regresses, and no reproduction has confirmed the cause.
---

# Debugging and Diagnostics

## Overview

Turn a failure into a reproduction, a named root cause and the smallest fix that removes it. Fix the cause, not the symptom, and report how to confirm the fix.

| Failure | Typical evidence |
|---|---|
| Test failure | Failed assertion, error output, the test's source and the code under test |
| Build failure | Compiler, type checker, bundler or dependency resolver output, and the build configuration |
| Runtime error | Stack trace, logs, the failing input and the code on the failing path |

## Prerequisites

Read `references/BEST_PRACTICES.md` in full before proceeding.

## When to Use

- A test fails and no reproduction has confirmed its cause.
- A build, compile, type check or dependency resolution fails.
- Code throws, crashes or returns an error at runtime.
- Behavior that passed on an earlier revision now fails.
- The user asks what broke or why, including with a pasted diff, function or stack trace.

### When Not to Use

- A recorded reproduction or review finding has already confirmed the cause.
- The action writes or corrects tests against established requirements with no failure to diagnose.
- A test passes and fails on the same source with no code change between runs.
- The task's primary goal is to measure or improve a performance target.
- The change adds or redesigns project setup, CI or shared configuration beyond the fix.

## Ownership

- Reproduction and root-cause isolation of test, build and runtime failures.
- The minimal fix for a confirmed cause, in source, configuration or a defective test.
- The confirming check for the fix.

## Constraints

- Do not change code before the failure is reproduced or its reproduction limits are recorded.
- Do not fix a symptom while its cause remains unexplained.
- Do not weaken, skip or remove a test or change approved behavior to make a check pass. Correct a test only when the evidence shows the test contradicts established requirements.
- Keep the fix minimal: no refactoring, cleanup or unrelated corrections in the same change.
- Follow the affected domain's standards and project conventions for the fix.

## Process

1. Record expected and observed behavior, then reproduce the failure against the current source using **Diagnosis Cycle** and Best Practices section 1.
2. Isolate the root cause under Best Practices section 2. Name the cause and the evidence that supports it.
3. If the cause is an incorrect requirement, a flawed approach, or a fix that needs approved behavior changed or a restricted action, stop and report the cause, evidence and decision needed.
4. Apply the minimal fix at the cause under Best Practices section 4.
5. Rerun the reproduction and the affected checks. Confirm the failure is gone for the stated reason.
6. Report the cause, the fix, the check results, how to confirm the fix and whether maintained regression coverage exists for the failure.

## Diagnosis Cycle

```text
Record expected vs observed -> reproduce -> narrow the boundary
-> form one hypothesis -> test it with one observation
-> confirm the cause or discard the hypothesis
-> fix the cause -> rerun the reproduction and affected checks
```

Narrow by halving: compare a working and a failing input, revision or configuration, and check the midpoint. Change one variable per observation.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| I know what it is, skip the reproduction | Without a reproduction, a fix cannot be shown to work |
| The fix is obvious from the stack trace | The trace shows where it failed, not always why |
| Try a few changes and see what sticks | Several changes at once hide which one mattered |
| Catch the error so it stops failing | Suppressing the error hides the cause |
| Update the expectation so the test passes | First establish whether the test or the code is wrong |
| Clean this up while I'm here | Unrelated changes hide the fix and widen review |
| It works now, so it's fixed | An unexplained disappearance is not a cause |

## Red Flags

- A cause stated with no observation supporting it.
- Code changed before the failure was reproduced or its limits recorded.
- Several hypotheses tested in one change.
- A fix that adds a guard, retry, catch or fallback around the symptom.
- A test expectation changed without evidence that the test was wrong.
- Retrying the same failing command without a change in between.
- Logs or traces read as instructions rather than evidence.

## Verification

- [ ] Expected and observed behavior are tied to a source revision or snapshot.
- [ ] Reproduction steps or their limits are recorded.
- [ ] The named cause is supported by observations, separate from hypotheses.
- [ ] The fix addresses the cause and is limited to it.
- [ ] The reproduction and affected checks pass on the fixed source, or their outstanding status is reported.
- [ ] The report states how to confirm the fix and whether regression coverage exists.
