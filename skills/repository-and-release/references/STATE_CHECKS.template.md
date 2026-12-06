# Repository and Release: STATE CHECKS

## State Checks

| Before | Confirm |
|---|---|
| Creating a branch | Base branch matches its remote; clean working tree |
| Committing | Only the intended changes are included; no secrets or generated files |
| Creating the release branch | Development branch matches its remote; clean working tree |
| Pushing | Branch and target are what the user approved |
| Tagging | Release pull request merged; target branch contains the release commit; version files show the new version |
| Creating release notes | Remote tag points at the intended commit |
| Merging back | The remote development branch still needs the release changes and the local development branch has no unexpected commits |
| Resolving conflicts | Both sides' intent is known; the result passes the affected checks |
| Rolling back | The target version and its migration reversibility are recorded |

Report any unexpected local commits before pushing a branch: a push publishes all of them.
