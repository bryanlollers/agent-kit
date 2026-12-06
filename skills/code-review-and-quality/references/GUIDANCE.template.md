# Code Review and Quality: GUIDANCE

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The specialist says it works | Independently inspect the evidence |
| The pattern looks unfamiliar | Verify framework and project conventions |
| Both files contain similar code | Establish whether they own the same responsibility |
| Tests passed, so architecture is correct | Functional verification and compliance are separate |
| I can fix this while reviewing | Record the evidence and a concrete correction |
| No findings means no defects | State review coverage and verification limitations |

## Red Flags

- Findings without source evidence or applicable requirements.
- Severity inflated by stylistic preferences.
- Missing baseline, partial diff or unexamined consumers.
- Review work silently modifying implementation, tests or governing files.
- Treating an inferred failure as reproduced behavior.
- Approving obsolete compatibility workarounds, unapproved value changes or weakened tests.
- Counting live operational checks as evidence that isolated verification passed.
- Claiming full compliance despite unresolved material findings.
