---
name: test-and-prove
description: Proves that behavior meets established requirements through maintained tests and fixtures, regression baselines, acceptance, smoke and end-to-end checks, and controlled experiments, with traceable and reproducible evidence. Use when tests or fixtures are the deliverable, a test needs correcting to match established requirements, a confirmed defect lacks regression coverage, or an implementation needs evidence against its acceptance criteria.
---

# Test and Prove

## Overview

Produce evidence that behavior meets its requirements. Write and maintain tests when they are the deliverable, and verify implementations against their acceptance criteria. Tie every test and result to an established requirement, an observable outcome and the project's normal entry points.

## Prerequisites

Read `references/BEST_PRACTICES.md` in full before proceeding.

## When to Use

- The deliverable is a maintained test, fixture, smoke test or end-to-end scenario.
- An existing test contradicts established requirements and needs correcting.
- A confirmed defect needs a regression test, before or after its fix.
- An implementation needs behavioral or acceptance verification against its criteria.
- The task needs a controlled experiment or simulation to show how the system behaves.
- Acceptance criteria need tracing to the tests and results that cover them.
- A test passes and fails on the same source, or its result depends on execution order.

### When Not to Use

- A test, build or runtime failure has no reproduction confirming its cause.
- The tests are part of implementing a production behavior change in the same action.
- The change is to shared test infrastructure, runners or CI.
- The action gives an engineering review verdict, or runs shared whole-project checks.

## Ownership

- Standalone maintained tests and fixtures.
- Test corrections supported by established requirements.
- Regression coverage and failing baselines.
- Behavioral, acceptance, smoke and end-to-end verification.
- Controlled experiments and simulations.
- Requirement-to-evidence traceability.
- Test reliability and reproducibility.

## Constraints

- Do not change production code in a task whose deliverable is a test or verification evidence.
- Do not change an expectation without an approved behavior change or evidence that the test contradicts established requirements.
- Do not weaken, skip or remove tests to make a check pass.
- Use isolated environments with synthetic or test-generated data. Do not run checks against real services or data without authorization.

## Process

1. Identify the requirements or acceptance criteria under test and the observable outcome for each, under Best Practices section 1.
2. Choose the boundary for each case under Best Practices section 2: unit, integration, smoke, end-to-end or a controlled experiment.
3. Write, correct or select the tests, fixtures or scenarios.
4. Establish the baseline and result using **Test Cycle** and Best Practices section 4.
5. Rerun the affected checks and confirm the results reproduce under Best Practices section 3.
6. Record which test or result covers each criterion under Best Practices section 7, and report uncovered criteria, actual results and limits.

## Test Cycle

```text
Write the test -> run it and watch it fail for the expected reason
-> once the covered behavior works, run it and watch it pass
-> rerun the affected checks
```

When a regression test is the deliverable ahead of a separate fix, confirm and report that it fails for the intended reason. This satisfies the focused test-writing check. Report the result as an expected failure and keep it distinct from passing checks. The subsequent fix must demonstrate the regression test passing.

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
| The unit tests pass, so the feature works | Acceptance needs evidence at the boundary the user sees |
| It passed once, so it's proven | A result that does not reproduce is not evidence |
| This test is flaky, skip it | A flaky test is a defect in the test or the code; record it |
| It's only a prototype | Untested prototypes become the production baseline |

## Red Flags

- A new test with neither a demonstrated failing baseline nor a recorded limitation.
- Assertions on calls or internal state instead of observable results.
- Tests that depend on execution order, shared state or the wall clock.
- Skipped or deleted tests without a recorded reason.
- An acceptance criterion reported as verified with no test or result covering it.
- An experiment without a stated hypothesis, control or fixed conditions.
- Production code changed by a task whose deliverable is the test.

## Verification

- [ ] Each test asserts established behavior through an observable result.
- [ ] The chosen boundary covers the acceptance criteria and affected interactions.
- [ ] Existing coverage is preserved and fixtures use isolated test data.
- [ ] Baseline and post-change results, or their limitations, are recorded.
- [ ] Results reproduce, and flaky or environment-dependent results are reported as such.
- [ ] Each criterion maps to its covering test or result, and uncovered criteria are reported.
