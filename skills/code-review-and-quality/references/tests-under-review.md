# Code Review And Quality — tests under review

## 5. Tests under review

- A changed expectation needs a reason: an approved behavior change or a demonstrated test defect. Reject weakened assertions, removed or skipped tests and unsupported expectation changes.
- Look for broadened mocks, sleeps instead of controlled time, and tests that would pass without the fix.
- New behavior has tests at the appropriate boundary for the contract and risk, such as unit, integration or UI. Each material acceptance criterion has observable coverage; gaps that leave a concrete behavior or failure path unverified are findings.
- Assertions check intended behavior and contracts, not implementation details. Failures identify the affected behavior clearly.
- Reject duplicate tests with no distinct coverage, and unnecessary fixtures, mocks and test abstractions. Preserve distinct coverage and regression protection.
- Tests are deterministic and isolated where applicable.
- Probe coverage of a new condition when the task allows working-tree changes: invert it, run the covering checks, then restore the file and confirm it matches. Tests that stay green show a missing case. In a read-only review, recommend the probe in the finding instead. Perform probes and other modification-based verification only in an authorized, isolated working copy; otherwise report the limitation.
