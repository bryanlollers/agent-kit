---
name: test-and-prove
description: Proves that behavior meets established requirements through maintained tests and fixtures, regression baselines, acceptance, smoke and end-to-end checks, and controlled experiments, with traceable and reproducible evidence. Use when tests, fixtures or behavioral verification are a separate deliverable, a test needs correcting to match established requirements, or a confirmed defect lacks regression coverage.
---

# Test and Prove

## Overview

Establish reproducible evidence that behavior meets approved requirements through observable outcomes, appropriate test boundaries and traceable results.

## Prerequisites

- Read applicable guidance from `references/BEST_PRACTICES.md`.

## When to Use

- The deliverable is a maintained test, fixture, smoke test or end-to-end scenario.
- An existing test contradicts established requirements and needs correcting.
- A confirmed defect needs a regression test, before or after its fix.
- Behavioral or acceptance verification against established criteria is a separate deliverable.
- The task needs a controlled experiment or simulation to show how the system behaves.
- Acceptance criteria need tracing to the tests and results that cover them.
- A test passes and fails on the same source, or its result depends on execution order.

### When Not to Use

- A test, build or runtime failure has no reproduction confirming its cause.
- The change is to shared test infrastructure, runners or CI.
- The action gives an engineering review verdict, or runs shared whole-project checks.

## Ownership

- Standalone maintained tests and fixtures.
- Test corrections supported by established requirements.
- Regression coverage and failing baselines.
- Independently scoped behavioral verification, including acceptance, smoke and end-to-end checks.
- Controlled experiments and simulations.
- Requirement-to-evidence traceability.
- Test reliability and reproducibility.

## Constraints

- Do not take over tests or checks that cover a production behavior change while the implementation owner is still delivering that change.
- Do not change production code in a task whose deliverable is a test or verification evidence.
- Do not change an expectation without an approved behavior change or evidence that the test contradicts established requirements.
- Do not weaken, skip or remove tests to make a check pass.
- Use isolated environments with synthetic or test-generated data. Do not run checks against real services or data without authorization.

## Process

1. Establish the requested testing objective, applicable requirements, acceptance criteria and observable outcomes.
2. Inspect the affected source, contracts, existing coverage, fixtures, test commands and execution environment.
3. Identify coverage gaps and select the appropriate test boundaries according to Best Practices sections 1 and 2.
4. Establish the applicable cases, inputs, starting conditions and expected outcomes. For controlled experiments or simulations, establish the hypothesis and measurement conditions according to Best Practices section 6.
5. Write, correct or select the tests, fixtures or scenarios. Apply Best Practices section 5 when correcting existing tests.
6. Establish applicable baseline evidence according to **Baseline Verification** and Best Practices section 4.
7. Execute the selected checks or experiments through the project's normal entry points. Record actual results and distinguish expected failures from unexpected failures.
8. For inconsistent or order-dependent results, investigate the source of variation according to Best Practices section 3. Correct supported test or fixture defects within scope.
9. Rerun affected checks after test corrections and establish reproducibility. Report unexpected failures, production defects and unresolved causes without changing production behavior.
10. Map each acceptance criterion to its covering test or result according to Best Practices section 7.
11. Complete applicable **Verification** and report actual results, coverage, uncovered criteria, limitations and outstanding work.

## Baseline Verification

Apply the baseline procedure appropriate to the testing objective.

### Regression Coverage Before a Fix

- Establish that the regression test fails against the vulnerable or defective behavior for the intended reason.
- Report the result as an expected failure, separate from passing checks.
- Treat the demonstrated expected failure as completion of the focused test-writing objective, not proof that the defect is resolved.
- Identify the passing result required after the correction.

### Regression Coverage After a Fix

- Establish the failing baseline against the previous behavior where practical.
- Confirm that the same regression case passes against the corrected behavior.
- Preserve the active working copy and existing user changes.

### Coverage of Working Behavior

- Establish that new or corrected tests detect violations of the behavior they cover.
- Use an isolated, reversible probe where practical to demonstrate the intended failure.
- Remove temporary probes and confirm the tests pass against the established behavior.
- Record limitations when a failing baseline cannot be demonstrated.

### Existing Acceptance Checks

- Execute the checks against the current source and established criteria.
- Record actual outcomes and coverage gaps.
- Do not introduce artificial failures solely to repeat an already established baseline.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The test passes, so it works | Confirm that the test exercises the intended behavior |
| Update the expected value so the test passes | Establish whether the expectation contradicts approved requirements |
| Mocking everything is faster | Preserve the interactions the test is intended to prove |
| The unit tests pass, so the feature works | Verify behavior at the appropriate acceptance boundary |
| It passed once, so it is proven | Establish reproducibility appropriate to the check |
| This test is flaky, skip it | Investigate the source of variation |
| The test was written, so the criterion is covered | Unexecuted tests do not establish verification evidence |
| The regression test fails, so the task failed | An intended failing baseline can satisfy a test-writing objective |
| Fix the production code while testing | Keep changes within the authorized testing scope |
| It is only a prototype | Apply verification proportional to the intended behavior |

## Red Flags

- Expected behavior unsupported by established requirements.
- New or corrected tests without applicable failing baseline evidence or recorded limitations.
- Assertions that do not establish the intended observable outcome.
- Excessive mocking that bypasses the behavior under test.
- Tests dependent on execution order, shared state or uncontrolled timing.
- Repeated retries used to obtain passing results.
- Tests weakened, skipped or removed to make checks pass.
- Expected failures reported as passing checks.
- Acceptance criteria reported as verified without covering results.
- Experiments without a stated hypothesis, controlled conditions or reproducible evidence.
- Temporary test probes left in the source.
- Production code changed by a task whose deliverable is testing or verification evidence.

## Verification

- [ ] Testing objectives and applicable requirements are established.
- [ ] Cases assert established behavior through observable outcomes.
- [ ] Test boundaries cover the intended behavior and affected interactions.
- [ ] Existing coverage and approved expectations are preserved.
- [ ] Fixtures and execution environments satisfy isolation requirements.
- [ ] Applicable baseline evidence or its limitations are recorded.
- [ ] Expected and unexpected failures are distinguished.
- [ ] Test corrections are supported by requirements or demonstrated setup defects.
- [ ] Results reproduce, or inconsistent results and their limitations are reported.
- [ ] Experiments record their conditions, observations and variation where applicable.
- [ ] Temporary probes are removed.
- [ ] Acceptance criteria map to actual covering results.
- [ ] Uncovered criteria, unexecuted checks, blockers and limitations are reported.
- [ ] Production code remains unchanged.
