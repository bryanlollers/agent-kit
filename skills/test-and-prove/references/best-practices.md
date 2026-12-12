# Test and Prove Best Practices

Apply these standards to standalone test deliverables and independently scoped verification. Preserve production behavior and established assertions. Tests and checks covering an active implementation change remain with its owner, and shared test infrastructure remains separate.

## 1. Acceptance cases

- State the input, starting state, action and observable outcome. Cover the relevant success, error and boundary cases.
- Keep each test readable on its own: set up its data inside the test, even if that repeats setup elsewhere. Share helpers only for setup that carries no meaning for the case.
- For a timed or threshold-based rule, check just before, exactly at and just after the boundary.
- Use approved requirements and contracts as the source of expected behavior.

## 2. Test boundaries

| Behavior to verify | Test boundary |
|---|---|
| Isolated behavior | Unit |
| Interactions between components or services | Integration |
| Critical flow that depends on the complete path | End-to-end |

- Exercise normal entry points. Mock external boundaries and preserve the internal behavior the case is meant to prove.
- Prefer real collaborators when they provide reliable, isolated evidence. In-memory fakes and stubs are alternatives when they preserve the behavior under test; use mocks that assert calls only when the call itself is the outcome.
- When implementation is divided into slices, verify affected interactions across slices. Passing individual slice checks does not establish integrated behavior.

## 3. Determinism

- Use isolated test data, controlled clocks and repeatable seeds. Reset state between cases and avoid order dependencies.
- Synchronize on observable events or conditions. Avoid fixed sleeps and repeated retries as substitutes for deterministic setup.
- A test that passes and fails on the same source has a reliability defect. Record the conditions and frequency of each result. Correct demonstrated variation in test timing, ordering, shared state or randomness within the test scope. Preserve the failing results.
- Record the command, source revision and environment for each reported result so it can be reproduced.

## 4. Baseline and rerun

- Verify that a regression case fails without the correction where practical. Confirm the assertion fails for the intended reason before treating it as evidence.
- Use a separate working copy for a baseline comparison when the current tree already includes the correction. Preserve staged, unstaged and untracked changes in the active working copy.
- Regression evidence includes a result on the corrected source and preserves affected existing assertions and coverage. Record unrun or blocked checks and their reasons.

## 5. Test corrections

- Correct an expectation only for an approved behavior change or when the test contradicts established requirements. Cite the requirement.
- Correct setup or fixture defects without changing what the test asserts.
- Keep the corrected test able to fail: confirm it still fails for the intended reason where practical.

## 6. Smoke, end-to-end and experiments

- Keep smoke tests short and focused on whether the system starts and its critical paths respond.
- Define end-to-end scenarios as user-visible steps with an observable result for each. Use an isolated local or CI environment with synthetic or test-generated data. Live services or real data require authorization.
- A controlled experiment or simulation states its hypothesis, variable under test, fixed conditions and expected observation before execution. Evidence isolates one variable at a time and includes enough runs to distinguish the effect from run-to-run variation.
- Report experiment results with their conditions, run count and variation. Do not present a single run as proof.

## 7. Traceability

Map each acceptance criterion to its covering test or result and the actual outcome. Mark a criterion unverified when no covering result exists, including when a test was written but never run. Separate observed results from inferences.

Illustrative evidence summary:

```text
Criterion: A draft report opens without changing its status.
Check: Opening a draft preserves its status.
Observed result: Passed. The report opened and its status remained Draft.

Criterion: An archived report displays a read-only notice.
Check: Opening an archived report displays the notice.
Status: Unverified. The test was written and has yet to run.
```
