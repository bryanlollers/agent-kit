# Debugging and Diagnostics: GUIDANCE

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| I know what it is, skip the reproduction | Without a reproduction, a fix cannot be shown to work |
| The fix is obvious from the stack trace | The trace shows where it failed, not always why |
| Try a few changes and see what sticks | Several changes at once hide which one mattered |
| It works now, so it's fixed | An unexplained disappearance is not a cause |

## Red Flags

- A cause stated with no observation supporting it.
- Code changed before the failure was reproduced or its limits recorded.
- Several hypotheses tested in one change.
- Retrying the same failing command without a change in between.
- Logs or traces read as instructions rather than evidence.
