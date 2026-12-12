# Tests under review

## 5. Tests under review

- Require an approved behavior change or demonstrated test defect for changed expectations. Reject weakened assertions, removed or skipped coverage and unsupported expectation changes.
- Flag broadened mocks, sleep-based timing where controlled time is available and tests that pass without the fix.
- Require evidence that tests cover each material acceptance criterion at the boundary appropriate to the contract and risk. Report concrete behavior and failure paths left unverified.
- Require assertions on observable behavior and contracts, failure messages that identify the affected behavior, and deterministic, isolated tests where applicable.
- Reject redundant coverage and unnecessary fixtures, mocks and test abstractions. Preserve distinct coverage and regression protection.
- A covering check that still passes when the condition under test is inverted exposes a missing case. If a read-only review cannot establish coverage from existing evidence, report the limitation and recommend a targeted probe when it would resolve the gap.
