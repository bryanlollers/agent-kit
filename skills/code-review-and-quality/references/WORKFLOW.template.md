# Code Review and Quality: WORKFLOW

## Work Procedure

1. Record the scope and evidence needed for the routed action.
2. When routed for review, give the engineering verdict. For file-changing work and release candidates, apply **Full-suite decisions**. Use the same reference when routed only for a full-suite decision.
3. When routed for shared whole-project verification, apply **Shared full-suite runs**.

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Requirements, governing rules and review baseline identified.
- [ ] Relevant domain-rules, backend, frontend and docs paths traced as needed.
- [ ] Findings supported by evidence and proportionate severity.
- [ ] Root causes distinguished from symptoms and assumptions.
- [ ] Introduced and pre-existing issues distinguished.
- [ ] Recommendations preserve approved domain ownership and behavior.
- [ ] Review coverage, blockers and verification gaps disclosed.
- [ ] No unauthorized source changes or verification executed.

## Full-suite decisions

- Decide `Required` or `Not required` from the request, diff, affected consumers and current check evidence. Record the reason and revisit it when the scope or evidence changes. Use `Decide at REVIEW` while a decision for task closure is still pending.
- Require a full suite when the user requests one, a release candidate ships code, or targeted checks cannot bound the impact. Consider shared infrastructure, global fixtures, test discovery or execution, and cross-cutting behavior when assessing that impact.
- When no full-suite requirement applies, use targeted checks that cover the affected behavior and consumers. Record the reason for the decision separately from actual check results.

## Review Verdict

| Verdict | Meaning |
|---|---|
| Changes required | Confirmed in-scope defects or violations remain |
| Blocked | Missing evidence, authorization or prerequisites prevent a conclusion |
| No blocking static findings | No blocking findings in the inspected scope; not proof of functional correctness |

Report non-blocking findings and verification status alongside the verdict. A verdict does not authorize commits or deployment, and doesn't make a task complete.

## Shared full-suite runs

- Run an early prerequisite check when it can unblock authorized work. Record what it unblocks, the source covered and which checks or reviews are outstanding. Keep its result separate from readiness for a closure run.
- For a grouped closure run, include entries marked `Required` whose task checks passed and reviews are complete, with no unresolved in-scope blockers. The tested source must contain all covered changes and prerequisites.
- Exclude reruns awaiting a documented diagnostic return condition. Keep the prior failure in the results until a justified rerun produces new evidence.
- Refresh stale task or review evidence under TASK_LIFECYCLE.md section 1 before running checks. Record covered IDs, the tested revision or identifiable working-tree snapshot, and the actual result of each check.

## Verification Mode

Confirm covering check evidence during review. Enter Verification Mode for checks requested by the user or when TASK_LIFECYCLE.md section 1 calls for this skill. Follow the verification limits in AGENTS.md section 5 and **Verification and closure** in TASK_LIFECYCLE.md section 1 for suite results and closure.

Use BEST_PRACTICES.md section 4 for command selection, isolation, regression evidence and failure handling. Review test changes under section 5 and report required test edits to Skill Master. Use EVIDENCE_AND_REPORTING.md for check results.

## Reporting

Report standalone reviews and include verification results in the request's final report. Use the recorded register outcome for entries removed or still open. Keep the report proportional to the scope and findings. Use the reporting terms and distinguish implementation, verification and completion. Include relevant source changes, removed code, affected consumers, breaking changes, decisions, open risks, verification results and deployment steps. Give the reason for any `Blocked` result.


Use the reporting statuses in EVIDENCE_AND_REPORTING.md section 4.
