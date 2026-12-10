# Debugging and Diagnostics Best Practices

Standards for reproducing test, build and runtime failures, isolating their root causes and fixing them.

## Navigation

| Read when | Sections |
|---|---|
| Establishing a reproducible failure | [1. Reproduction](#1-reproduction) |
| Distinguishing plausible causes | [2. Isolation](#2-isolation) |
| Recording results or pausing an investigation | [3. Diagnostic evidence](#3-diagnostic-evidence) |
| Fixing a confirmed cause | [4. Minimal fix](#4-minimal-fix) |
| Diagnosing a specific failure type | [5. Failure types](#5-failure-types) |

## 1. Reproduction

- Compare observed behavior with an approved requirement or current contract. Record the exact source, relevant environment, command, inputs and observable failure.
- Use isolated environments and synthetic data. Capture only the output needed to diagnose the issue and redact sensitive values.
- For intermittent symptoms, record the conditions and frequency of each run. A passing retry is evidence of variability, not resolution.
- When a failure won't reproduce, check the usual sources in turn: timing and ordering, environment and versions, leftover state or data, and unseeded randomness. If it still won't reproduce locally, use approved log or trace evidence and record the uncertainty.

## 2. Isolation

- Localize by layer first: client, network, server, database, build tooling or configuration. Then shrink the reproduction to the smallest input that still fails.
- For a regression with a known good revision, bisect the history, such as with `git bisect`, testing each midpoint with the same reproduction.
- Trace the earliest boundary where actual state or output diverges. Check the source loaded by the process and the data, configuration and timing that influenced the run.
- Use focused comparisons and change one condition at a time where practical. Distinguish a defective expectation, a setup or environment failure and an application defect before fixing.
- Allow one initial diagnostic run and at most two retries per failure. Count retries that vary a condition, including for intermittent failures. Include prior attempts when applying the limit and report the total with the results. If the count is unclear, check available evidence before retrying and report any remaining uncertainty.
- Give each retry a question it can answer. Record what each result adds to the evidence.
- Keep temporary probes narrow and reversible, and remove them before the fix is reported. Preserve existing logs, user changes and maintained test assertions.

## 3. Diagnostic evidence

- Separate observed results, confirmed causes and hypotheses. Cite logs, outputs or exact source locations that support the conclusion.
- Record the affected boundary, the smallest useful reproduction and the check that confirms the fix. If blocked, record the missing access, evidence or prerequisite and where to resume.
- Stop at the attempt limit or when further work is outside scope. Report the actual result and what would allow investigation to resume. Reconsider an unresolved failure only when new evidence, a relevant source or environment change, or an untried authorized action could resolve it. The same attempt limit still applies to the same failure.

## 4. Minimal fix

- Change the code, configuration or test that holds the cause, and nothing else. Leave unrelated defects as separate findings.
- Fix the cause, not the symptom. A guard, catch, retry or fallback is a fix only when the cause is a reachable condition that the code must handle.
- Correct a test only when its expectation contradicts established requirements or its setup is defective. Record the evidence.
- Follow the affected domain's standards and the project's conventions. Use the framework's documented behavior for the installed version.
- After the fix, rerun the reproduction, then the affected checks. Report each result, and report any check that could not run with the reason.

## 5. Failure types

| Failure | Check first |
|---|---|
| Test failure | Whether the failure is the assertion, setup or environment; the test's expectation against requirements; recent changes to the code under test; order dependence and shared state |
| Build failure | The first error in the output, not the last; changed dependencies, lockfiles and tool versions; configuration and environment differences from a passing build; generated or cached artifacts |
| Runtime error | The innermost frame in project code; the input and state that reach it; configuration and environment values; recent changes on the failing path |
