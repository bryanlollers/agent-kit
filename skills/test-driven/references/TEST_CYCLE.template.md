# Test Driven: TEST CYCLE

## Test Cycle

```text
Write the test -> run it and watch it fail for the expected reason
-> make or confirm the behavior it covers -> run it and watch it pass
-> rerun the affected checks
```

A test that has never failed has not shown it can catch the defect. For coverage of working behavior, confirm the test fails when the asserted outcome is deliberately broken, then restore it.

| Avoid | Prefer |
|---|---|
| Asserting that a mock was called | Asserting the stored record, response or output |
| One test covering several behaviors | One behavior per test, named after it |
| Shared fixtures that tests modify | Fresh data built inside each test |
| `sleep` or real time in tests | A controlled clock |
