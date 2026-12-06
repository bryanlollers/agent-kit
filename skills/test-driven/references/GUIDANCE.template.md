# Test Driven: GUIDANCE

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The test passes, so it works | A test that never failed may not exercise the behavior |
| Update the expected value so the test passes | First establish whether approved behavior changed |
| Mocking everything is faster | Mocks hide the integration the test should prove |
| It's only a prototype | Untested prototypes become the production baseline |
| This test is flaky, skip it | A flaky test is a defect in the test or the code; record it |

## Red Flags

- A new test that passed on its first run without a failing run.
- Assertions on calls or internal state instead of observable results.
- Tests that depend on execution order, shared state or the wall clock.
- Skipped or deleted tests without a recorded reason.
- Production code changed by a task whose deliverable is the test.
