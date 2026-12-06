# Code Review and Quality: VERIFICATION MODE

## Verification Mode

Confirm covering check evidence during review. Enter Verification Mode for checks requested by the user or when TASK_LIFECYCLE.md section 1 calls for this skill. Follow the verification limits in AGENTS.md section 5 and **Verification and closure** in TASK_LIFECYCLE.md section 1 for suite results and closure.

Use the project's existing commands for:

- tests (filter to affected tests first);
- format checks (report; do not auto-fix unless authorized);
- type checks;
- production build.

- Verify the current source in isolated test environments with synthetic or test-generated data. If a required check depends on real data or a live service, report the limitation and leave the check outstanding.
- Show that new regression tests fail without the fix where practical.
- On failure, identify the failed expectation and determine whether the cause is in the implementation, test or environment. Keep verification read-only.
- Writing or changing tests is a specialist task within authorized scope; review those changes for weakened assertions or removed coverage.
- Report each check as Passed, Failed, Blocked, Not executed or Deferred. Never report unexecuted checks as passed.
