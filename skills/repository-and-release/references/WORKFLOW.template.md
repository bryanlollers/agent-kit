# Repository and Release: WORKFLOW

## Work Procedure

1. Agree the branch, target and approvals for a repository operation.
2. Agree the release scope and version.
3. Create branches and resolves merge conflicts.
4. Cut the release branch and bumps the version.
5. Verify the release candidate using its recorded full-suite decision. If the decision is missing or stale, record the gap for routing before running candidate checks.
6. Verify the merged result.
7. Prepare each commit, push, pull request, merge, tag, release, deployment, rollback, restart or scaling action for approval.
8. Carry it out once approved.

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Scope and version agreed with the user.
- [ ] Version bumped in every version file; changelog entry matches.
- [ ] Build and tests verified on the release branch, or reported as not executed.
- [ ] Each commit, push, merge, tag, release and deploy separately approved.
- [ ] Tag confirmed on the remote at the merged release commit.
- [ ] Release target merged back into the development branch.
- [ ] Deploy steps reported; deploy run only if asked.
- [ ] Rollback target and migration reversibility recorded before any deploy or rollback.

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

## Reporting

Report the version, the commits and tag, each step's status, verification status, and anything left for the user.
