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
