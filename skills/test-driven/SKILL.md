---
name: test-driven
description: Deliver a standalone test or fixture for approved behavior. Use to add or correct focused coverage, fix a local test defect, or write a regression test for a confirmed defect ahead of its fix.
---

# Test Driven

## Overview

Add and correct maintained tests when the test itself is the deliverable. Keep tests tied to approved behavior, observable outcomes and the project's normal entry points.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Read this skill's [references/BEST_PRACTICES.md](references/BEST_PRACTICES.md), the approved acceptance criteria, affected contracts, existing tests and project test commands.

## When to Use

- The action delivers a maintained test or fixture as a standalone result.
- The task adds or corrects focused coverage for established behavior, or writes a regression test for a confirmed defect ahead of the fix.
- The failure is in a test, fixture or expectation local to one feature, with evidence that the test needs correction.

### When Not to Use

- The action diagnoses an unexpected result whose cause is still unknown.
- The tests are part of implementing a production behavior change in the same action.
- The change is to shared test infrastructure, runners or CI.

## Work Procedure

1. Write or correct the maintained test or fixture against approved behavior.
2. Establish and record the baseline and test result using **Test Cycle** and Best Practices section 4.
3. Rerun affected checks and record their results.

## Test Cycle

```text
Write the test -> run it and watch it fail for the expected reason
-> once the covered behavior works, run it and watch it pass
-> rerun the affected checks
```

When a regression test is the deliverable ahead of a separate fix, confirm and report that it fails for the intended reason. This satisfies the focused test-writing check. Report the test result as an expected failure and keep it distinct from a passing suite. The subsequent fix must demonstrate the regression test passing.

For coverage of working behavior, use a reversible probe where practical to confirm the test can fail for the intended reason. Restore the probed behavior and record any limits under Best Practices section 4.

| Avoid | Prefer |
|---|---|
| Asserting that a mock was called | Asserting the stored record, response or output |
| One test covering several behaviors | One behavior per test, named after it |
| Shared fixtures that tests modify | Fresh data built inside each test |
| `sleep` or real time in tests | A controlled clock |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The test passes, so it works | A test that never failed may not exercise the behavior |
| Update the expected value so the test passes | First establish whether approved behavior changed |
| Mocking everything is faster | Mocks hide the integration the test should prove |
| It's only a prototype | Untested prototypes become the production baseline |
| This test is flaky, skip it | A flaky test is a defect in the test or the code; record it |

## Red Flags

- A new test with neither a demonstrated failing baseline nor a recorded limitation.
- Assertions on calls or internal state instead of observable results.
- Tests that depend on execution order, shared state or the wall clock.
- Skipped or deleted tests without a recorded reason.
- Production code changed by a task whose deliverable is the test.

## Completion Checklist

- [ ] Assertions follow approved behavior and exercise an observable result.
- [ ] The chosen boundary covers the acceptance criteria and affected interactions.
- [ ] Existing coverage is preserved and fixtures use isolated test data.
- [ ] Baseline and post-change results, or their limitations, are recorded.

## Reporting

Record the cases covered, the commands and results, and any remaining gap. Distinguish a reproduced defect, a passing regression check and a check that could not run.
