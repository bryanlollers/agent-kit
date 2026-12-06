# Code Review and Quality: FULL SUITE DECISIONS

## Full-suite decisions

- Decide `Required` or `Not required` from the request, diff, affected consumers and current check evidence. Record the reason and revisit it when the scope or evidence changes. Use `Decide at REVIEW` while a decision for task closure is still pending.
- Require a full suite when the user requests one, a release candidate ships code, or targeted checks cannot bound the impact. Consider shared infrastructure, global fixtures, test discovery or execution, and cross-cutting behavior when assessing that impact.
- When no full-suite requirement applies, use targeted checks that cover the affected behavior and consumers. Record the reason for the decision separately from actual check results.
