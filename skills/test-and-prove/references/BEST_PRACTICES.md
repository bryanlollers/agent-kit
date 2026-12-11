# Test and Prove Best Practices

Standards for writing maintained tests and producing reproducible, traceable evidence that behavior meets its requirements.

## Navigation

| Read when | Sections |
|---|---|
| Turning requirements into cases | [1. Acceptance cases](#1-acceptance-cases) |
| Choosing test scope | [2. Test boundaries](#2-test-boundaries) |
| Writing repeatable tests or handling flaky ones | [3. Determinism](#3-determinism) |
| Proving a regression is covered | [4. Baseline and rerun](#4-baseline-and-rerun) |
| Correcting an existing test | [5. Test corrections](#5-test-corrections) |
| Running smoke tests, end-to-end scenarios or experiments | [6. Smoke, end-to-end and experiments](#6-smoke-end-to-end-and-experiments) |
| Reporting or assessing verification evidence | [7. Traceability](#7-traceability) |

## 1. Acceptance cases

- State the input, starting state, action and observable outcome. Cover the relevant success, error and boundary cases.
- Keep each test readable on its own: set up its data inside the test, even if that repeats setup elsewhere. Share helpers only for setup that carries no meaning for the case.
- For a timed or threshold-based rule, check just before, exactly at and just after the boundary.
- Use approved requirements and contracts as the source of expected behavior.

## 2. Test boundaries

- Choose unit tests for isolated behavior, integration tests for interactions, and end-to-end tests for critical flows that depend on the complete path.
- Exercise normal entry points. Mock external boundaries and preserve the internal behavior the case is meant to prove.
- Prefer real collaborators, then in-memory fakes, then stubs; use mocks that assert calls only when the call itself is the outcome.
- When implementation is divided into slices, verify affected interactions across slices. Passing individual slice checks does not establish integrated behavior.

## 3. Determinism

- Use isolated test data, controlled clocks and repeatable seeds. Reset state between cases and avoid order dependencies.
- Synchronize on observable events or conditions. Avoid fixed sleeps and repeated retries as substitutes for deterministic setup.
- Treat a test that passes and fails on the same source as a defect. Record the conditions and frequency of each result, find the source of variation, such as timing, ordering, shared state or unseeded randomness, and remove it. Do not rerun until green.
- Record the command, source revision and environment for each reported result so it can be reproduced.

## 4. Baseline and rerun

- Verify that a regression case fails without the correction where practical. Confirm the assertion fails for the intended reason before treating it as evidence.
- Use a separate working copy for a baseline comparison when the current tree already includes the correction. Preserve staged, unstaged and untracked changes in the active working copy.
- Rerun the case after the correction and keep the affected existing checks. Record unrun or blocked checks with the reason. Preserve assertions and coverage.

## 5. Test corrections

- Correct an expectation only for an approved behavior change or when the test contradicts established requirements. Cite the requirement.
- Correct setup or fixture defects without changing what the test asserts.
- Keep the corrected test able to fail: confirm it still fails for the intended reason where practical.

## 6. Smoke, end-to-end and experiments

- Keep smoke tests short and focused on whether the system starts and its critical paths respond.
- Write end-to-end scenarios as user-visible steps with an observable result for each, run against an isolated local or CI environment.
- A controlled experiment or simulation states its hypothesis, variable under test, fixed conditions and expected observation before execution. Evidence isolates one variable at a time and includes enough runs to distinguish the effect from run-to-run variation.
- Report experiment results with their conditions, run count and variation. Do not present a single run as proof.

## 7. Traceability

- Map each acceptance criterion to the test or result that covers it, with the actual outcome.
- Report criteria with no covering test or result as unverified.
- Distinguish observed results from inference. A test that was written but not run is not evidence.
