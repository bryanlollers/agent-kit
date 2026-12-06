# DevOps and Configuration: GUIDANCE

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| Add a retry and the flaky test passes | Find and fix the nondeterminism |
| Skip this check to unblock the pipeline | Weakening a check stops for the user |
| The upgrade is minor, no need to read the notes | Minor versions break things; read them |
| It's only config | Config has consumers; trace them |
| Add a flag and decide its removal later | Record each flag's owner and removal condition when adding it |

## Red Flags

- Secret values in files, logs or pipeline output.
- Checks removed, skipped or made non-blocking.
- `latest` or unpinned versions in builds.
- Deploy or infrastructure changes applied to a real environment without authorization.
- Test setup that depends on test order or on a developer's machine.
- Configuration keys read by code but missing from every environment, or defined but never read.
