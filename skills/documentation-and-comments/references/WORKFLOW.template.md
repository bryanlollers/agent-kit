# Documentation and Comments: WORKFLOW

## Work Procedure

1. Write documentation or comments when the writing is the task.
2. Check documentation and comments against the verified change.

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Every changed statement verified against current source.
- [ ] Only existing documents changed, unless the task asked for new ones.
- [ ] Links and anchors intact.
- [ ] No governing files changed without authorization.
- [ ] Code/docs discrepancies reported rather than silently resolved.

## Release Notes

1. During release preparation, review changes since the last release tag (commits, merged pull requests, documentation diffs, migrations, data changes).
2. Agree scope and version with the user before writing.
3. Write the entry from verified changes only, in the changelog's existing format; list required migration, seeding or deploy steps.
4. After tagging, use the changelog entry from the tagged commit for the hosting platform's release notes.

## Reporting

For the final report, record documents changed, sources verified against, discrepancies found and anything left for approval.
