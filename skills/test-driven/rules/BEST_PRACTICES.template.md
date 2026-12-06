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

- Verify that a regression case fails without the correction where practical. Confirm the assertion fails for the intended reason before treating it as evidence.
- Use a separate working copy for a baseline comparison when the current tree already includes the correction. Preserve staged, unstaged and untracked changes in the active working copy.
- Rerun the case after the correction and keep the affected existing checks. Record unrun or blocked checks with the reason. Preserve assertions and coverage when diagnosing failures.
