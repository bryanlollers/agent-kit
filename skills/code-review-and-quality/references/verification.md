# Code Review And Quality — verification

## 4. Verification

Review evidence identifies the project's checks, the source tested, the affected behavior and the isolated environment with synthetic or test-generated data. Record needed checks that depend on a live service or real data as outstanding. Live operational observations are separate release evidence.
- Make sure the environment runs the current source; a container built from an image may not see working-tree changes.
- Show that a new regression test fails without the fix where practical.
- Report formatting problems; don't auto-fix them unless authorized.
- On failure, identify the failed expectation and determine whether it originates in the implementation, the test or the environment. Keep verification read-only.
- Flaky results are reported as flaky with the evidence, not rerun until green.
