# Test Driven Best Practices

Standards for writing and running focused acceptance and regression tests.

## Navigation

| Read when | Sections |
|---|---|
| Turning requirements into cases | [1. Acceptance cases](#1-acceptance-cases) |
| Choosing test scope | [2. Test boundaries](#2-test-boundaries) |
| Writing repeatable tests | [3. Determinism](#3-determinism) |
| Proving a regression is covered | [4. Baseline and rerun](#4-baseline-and-rerun) |

## 1. Acceptance cases

- State the input, starting state, action and observable outcome. Cover the relevant success, error and boundary cases.
- Keep each test readable on its own: set up its data inside the test, even if that repeats setup elsewhere. Share helpers only for setup that carries no meaning for the case.
- For a timed or threshold-based rule, check just before, exactly at and just after the boundary.
- Use approved requirements and contracts as the source of expected behavior. Change an existing expectation only for an approved behavior change or a demonstrated test defect.

## 2. Test boundaries

- Choose unit tests for isolated behavior, integration tests for interactions, and end-to-end tests for critical flows that depend on the complete path.
- Exercise normal entry points. Mock external boundaries and preserve the internal behavior the case is meant to prove.
- Prefer real collaborators, then in-memory fakes, then stubs; use mocks that assert calls only when the call itself is the outcome.

## 3. Determinism

- Use isolated test data, controlled clocks and repeatable seeds. Reset state between cases and avoid order dependencies.
- Synchronize on observable events or conditions. Avoid fixed sleeps and repeated retries as substitutes for deterministic setup.

## 4. Baseline and rerun

- Apply **Test Cycle** in WORKFLOW.md to establish that the regression test fails for the intended reason. Record limitations if a failing baseline cannot be checked.
- Use a separate working copy for a baseline comparison when the current tree already includes the correction. Preserve staged, unstaged and untracked changes in the active working copy.
- Rerun the case after the correction and keep the affected existing checks. Record unrun or blocked checks with the reason. Preserve assertions and coverage when diagnosing failures.

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| The test passes, so it works | A test that never failed may not exercise the behavior |
| Update the expected value so the test passes | First establish whether approved behavior changed |
| Mocking everything is faster | Mocks hide the integration the test should prove |
| It's only a prototype | Untested prototypes become the production baseline |
| This test is flaky, skip it | A flaky test is a defect in the test or the code; record it |

### Red Flags

- A new test that passed on its first run without a failing run.
- Assertions on calls or internal state instead of observable results.
- Tests that depend on execution order, shared state or the wall clock.
- Skipped or deleted tests without a recorded reason.
- Production code changed by a task whose deliverable is the test.
