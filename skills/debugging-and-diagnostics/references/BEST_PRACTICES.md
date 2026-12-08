# Debugging and Diagnostics Best Practices

Standards for reproducing failures and isolating their causes.

## Navigation

| Read when | Sections |
|---|---|
| Establishing a reproducible failure | [1. Reproduction](#1-reproduction) |
| Distinguishing plausible causes | [2. Isolation](#2-isolation) |
| Recording results or pausing an investigation | [3. Diagnostic evidence](#3-diagnostic-evidence) |

## 1. Reproduction

- Compare observed behavior with an approved requirement or current contract. Record the exact source, relevant environment, command, inputs and observable failure.
- Use isolated environments and synthetic data. Capture only the output needed to diagnose the issue and redact sensitive values.
- For intermittent symptoms, record the conditions and frequency of each run. A passing retry is evidence of variability, not resolution.
- When a failure won't reproduce, check the usual sources in turn: timing and ordering, environment and versions, leftover state or data, and unseeded randomness.

## 2. Isolation

- Localize by layer first: client, network, server, database or configuration. Then shrink the reproduction to the smallest input that still fails.
- For a regression with a known good revision, bisect the history, such as with `git bisect`, testing each midpoint with the same reproduction.
- Trace the earliest boundary where actual state or output diverges. Check the source loaded by the process and the data, configuration and timing that influenced the run.
- Use focused comparisons and change one condition at a time where practical. Distinguish a defective expectation, a setup failure and an application defect before proposing a correction.
- Allow one initial diagnostic run and at most two retries per failure. Count retries that vary a condition, including for intermittent failures. Include prior attempts when applying the limit and report the total with the results. If the count is unclear, check available evidence before retrying and report any remaining uncertainty.
- Give each retry a question it can answer. Record what each result adds to the evidence.
- Keep temporary probes narrow and reversible. Preserve existing logs, user changes and maintained test assertions.

## 3. Diagnostic evidence

- Separate observed results, confirmed causes and hypotheses. Cite logs, outputs or exact source locations that support the conclusion.
- Record the affected boundary, the smallest useful reproduction and the check that could confirm a correction. If blocked, record the missing access, evidence or prerequisite and where to resume.
- Stop at the attempt limit or when further work is outside scope. Report the actual result and what would allow investigation to resume. Reconsider an unresolved failure only when new evidence, a relevant source or environment change, or an untried authorized action could resolve it. The same attempt limit still applies to the same failure.
