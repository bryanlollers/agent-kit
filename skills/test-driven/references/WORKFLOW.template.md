# Test Driven: WORKFLOW

## Work Procedure

1. Write or corrects the maintained test that is the deliverable.
2. Record the result for the kind of test.
3. Rerun affected checks.

## Completion Checklist

- [ ] Assertions follow approved behavior and exercise an observable result.
- [ ] The chosen boundary covers the acceptance criteria and affected interactions.
- [ ] Existing coverage is preserved and fixtures use isolated test data.
- [ ] Baseline and post-change results, or their limitations, are recorded.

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

## Reporting

Record the cases covered, the commands and results, and any remaining gap. Distinguish a reproduced defect, a passing regression check and a check that could not run.
