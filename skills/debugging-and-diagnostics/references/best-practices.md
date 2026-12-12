# Debugging and Diagnostics Best Practices

Use these standards to isolate an unexplained failure, make the minimal correction for the established cause and confirm it. A previously confirmed cause, test-only reliability work, unrelated tooling redesign and performance measurement have separate ownership.

## 1. Reproduction

- Compare observed behavior with an approved requirement or current contract. Record the exact source, relevant environment, command, inputs and observable failure.
- Use isolated environments and synthetic data. Capture only the output needed to diagnose the issue and redact sensitive values.
- For intermittent symptoms, record the conditions and frequency of each run. A passing retry is evidence of variability, not resolution.
- When a failure won't reproduce, consider the relevant sources: timing and ordering, environment and versions, leftover state or data, and unseeded randomness. If it still won't reproduce locally, use approved log or trace evidence and record the uncertainty.

## 2. Isolation

- Localize the failure to the affected boundary (client, network, server, database, build tooling or configuration) and establish the smallest useful failing reproduction. Choose the isolation technique according to the available evidence.
- For revision comparisons, keep the reproduction and its environment consistent. A known good revision can establish one end of the comparison.
- Trace the earliest boundary where actual state or output diverges. Check the source loaded by the process and the data, configuration and timing that influenced the run.
- Use focused comparisons and change one condition at a time where practical. Distinguish a defective expectation, a setup or environment failure and an application defect before fixing.
- The attempt limit is one initial diagnostic run and two retries per failure. Evidence accounts for prior attempts and condition changes, including intermittent symptoms. Record uncertainty when the count cannot be established.
- Each retry addresses a focused question. Diagnostic evidence identifies the total attempts, their actual results and what each result adds.
- Keep temporary probes narrow and reversible, and remove them before the fix is reported. Preserve existing logs, user changes and maintained test assertions.

## 3. Diagnostic evidence

Separate observed results, hypotheses and confirmed causes. Cite logs, output or exact source locations. Record the affected boundary, smallest useful reproduction and confirming check.

Example diagnostic record:

```text
Boundary: Quantity calculation in src/math.js.
Reproduction: Run the subtraction test with inputs 5 and 2.
Observed result: Expected 3, received 7.
Hypothesis: The subtraction function uses addition.
Confirmed cause: src/math.js:2 returns a + b.
Confirming check: The same test passed after correcting the operator.
```

For blocked investigations, record the applicable attempt limit or scope boundary, the missing access, evidence or prerequisite, and where to resume. Resumption evidence identifies material new evidence, a relevant source or environment change, or an untried authorized action that could resolve the failure. The same failure retains its attempt limit.

## 4. Minimal fix

- Change the code, configuration or test that holds the cause, and nothing else. Leave unrelated defects as separate findings.
- Fix the cause, not the symptom. A guard, catch, retry or fallback is a fix only when the cause is a reachable condition that the code must handle.
- Correct a test only when its expectation contradicts established requirements or its setup is defective. Record the evidence.
- Follow the affected domain's standards and the project's conventions. Use the framework's documented behavior for the installed version.
- Confirmation evidence covers the original reproduction and affected behavior on the fixed source. Record any check that could not run and its reason.

## 5. Failure types

| Failure | Diagnostic considerations |
|---|---|
| Test failure | Whether the failure is the assertion, setup or environment; the test's expectation against requirements; recent changes to the code under test; order dependence and shared state |
| Build failure | The first error in the output, not the last; changed dependencies, lockfiles and tool versions; configuration and environment differences from a passing build; generated or cached artifacts |
| Runtime error | The innermost frame in project code; the input and state that reach it; configuration and environment values; recent changes on the failing path |
