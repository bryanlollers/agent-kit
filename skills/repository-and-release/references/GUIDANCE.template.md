# Repository and Release: GUIDANCE

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The user said it's merged | Fetch and check; act on the remote state |
| I'll tag now and fix it later | Published tags are fixed; moving one needs approval and a violation record |
| Merging back first saves a step | Releases reach the release branch first, unless the user directs otherwise |
| The commit approval covers the push | Each user-facing step is a separate approval |
| The tests passed on the feature branch | Verify the release branch as it will ship |
| Take ours to finish the merge | Resolve each conflict from both sides' intent |

## Red Flags

- A tag on a commit whose version files don't show the tag's version.
- A release branch merged into the development branch before the release target.
- Version bumped in one file but not another.
- Changelog lists changes that aren't in the release, or misses migrations.
- Any push, merge, tag or release done without a fresh state check.
- A commit that mixes unrelated changes or includes generated files or secrets.
- A conflict resolved by discarding one side without checking its intent.
