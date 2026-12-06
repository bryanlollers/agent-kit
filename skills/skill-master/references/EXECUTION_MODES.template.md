# Execution Modes

## 3. Read-only and operations requests

| Step | READ-ONLY | OPERATIONS |
|---|---|---|
| When | Changes no project files; records findings and diagnosed causes in BACKLOG.md: audits, analysis, diagnosis, explanations, status and readiness questions | Changes only repository or environment state, version files and the changelog as part of a release: commits, pushes, pull requests, merges, tags, releases, deployments, rollbacks, restarts and scaling |
| Backlog entry (BACKLOG.md) | Audit findings and diagnosed causes as `REVIEW-NNN`; none for other questions | Short entry with class `RELEASE` or `OPS` under Backlog Management's BACKLOG_INTAKE.md section 2 |
| Stage duties (TASK_LIFECYCLE.md section 1) | Answer, diagnose or review as requested. Apply intake and closure duties when a record is required | Record the request, confirm the target and starting state, and apply the approval rules before the operation. Check and record the result. |
| Approvals | Follow AGENTS.md sections 2 and 5 for reading and verification, including section 3 authorization for restricted actions | Each outward action under AGENTS.md section 3, after a state check |
| Report | Findings or the answer | Each action and its status |
