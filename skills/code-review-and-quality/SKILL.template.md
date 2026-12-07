---
name: code-review-and-quality
description: Review code, designs and verification evidence for correctness, maintainability and conformance. Use for separate review passes, read-only quality audits, follow-up findings and authorized shared verification.
---

# Code Review and Quality

## Overview

Evaluate engineering decisions, changes and verification evidence against approved requirements and project standards. Trace effects across boundaries, identify material quality problems and record actionable findings with evidence.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Read sections 1-3 for review work, section 4 for verification, section 5 when tests are in scope, and sections 6-10 for the findings, statuses or reports you produce.
- The acceptance criteria, governing requirements and recorded engineering constraints for the affected work.
- The project's own documentation for the area, and applicable nested instructions.

## When to Use

- The action needs an engineering review verdict or a shared whole-project verification run.
- The action decides whether a task or release candidate requires a full suite.
- The user requests a quality audit, proposal review, diff review or follow-up on prior findings.
- A file-changing task reaches REVIEW or the evidence for shared checks needs updating.

### When Not to Use

- The action assesses reachable security risks or gives a security-specific verdict.
- The action implements a fix.

## Work Procedure

1. Record the scope and evidence needed for the routed action.
2. When routed for review, give the engineering verdict. Decide the full-suite requirement for file-changing work and release candidates using **Full-suite decisions** below.
3. When routed for a decision or shared verification, apply the corresponding section below.
4. Return control and recorded evidence to **Skill Master**, including applicable findings, the engineering verdict, check results, the full-suite decision and any outstanding checks.

## The Five Principles

### 1. Evidence Before Conclusions

Inspect actual source, configuration, contracts and applicable requirements. Record exact paths and symbols; include line ranges and revision identifiers when available. Distinguish source observation from runtime proof. Use the shared evidence labels in WORKFLOW.md section 4.

Do not invent defects, test results, citations or file coverage.

### 2. Focus Without Isolation

Start with the requested domain. Trace upstream and downstream dependencies, including other specialists' layers. Compare approved architecture with actual implementation. Existing non-compliance is not precedent.

Record unrelated findings separately. Do not turn a focused review into an unsolicited full-project audit.

### 3. Review Responsibility, Not Appearance

Identify the authoritative owner and necessary responsibilities. Similar code is not necessarily duplicate logic. Framework-native behavior is not a violation merely because another pattern is possible. Verify installed versions and configuration when framework semantics matter.

### 4. Assess Risk Proportionally

Use the shared severity scale in WORKFLOW.md section 4. Severity reflects impact and exposure, not file length or number of duplicated lines. State uncertainty separately from severity.

### 5. Assess the Evidence and Stay Read-Only

Assess the proposed solution and actual diff against the approved scope and source evidence. Keep findings separate from implementation edits. Restricted-action authorization remains with the user.

## Review Lenses

| Domain rules | Backend | Frontend | DevOps | Docs |
|---|---|---|---|---|
| Single authoritative rule source | Layer and domain ownership | Feature boundaries and dependency direction | Reproducible builds, pinned versions | Statements traceable to source |
| Determinism and evaluation order | Validation and owner-scoped authorization | State ownership and derived values | Checks no weaker than before | Terminology consistent across docs |
| Approved values unchanged unless authorized | Transactions, constraints and lock order | Effect dependencies and cleanup | No secret values in files or logs | Links and anchors |
| Rule versioning and snapshot integrity | Queue retries and completion idempotency | Stale requests and invalidation | Deterministic shared test setup | Governing files untouched without approval |
| Catalog-derived seeders | Migrations (every driver, rollback) | Type safety, API contracts, routing, accessibility | Real environments untouched without approval | Changelog history preserved |

## Verification Mode

Confirm covering check evidence during review. Enter Verification Mode for checks requested by the user or when WORKFLOW.md section 1 calls for this skill. Follow the verification limits in AGENTS.md section 5 and **Verification** in WORKFLOW.md section 1 for check and suite results.

Use the project's existing commands for:

- tests (filter to affected tests first);
- format checks (report; do not auto-fix unless authorized);
- type checks;
- production build.

- Verify the current source in isolated test environments with synthetic or test-generated data. If a required check depends on real data or a live service, report the limitation and leave the check outstanding.
- Show that new regression tests fail without the fix where practical.
- On failure, identify the failed expectation and apply Best Practices section 4 to classify the cause.
- Writing or changing tests is a specialist task within authorized scope; review those changes for weakened assertions or removed coverage.
- Report each check using the statuses in WORKFLOW.md section 4. Never report an unexecuted check as passed.

## Full-suite decisions

- Decide `Required` or `Not required` from the request, diff, affected consumers and current check evidence. Record the reason and revisit it when the scope or evidence changes. Use `Decide at REVIEW` while the full-suite decision is still pending.
- Require a full suite when the user requests one, a release candidate ships code, or targeted checks cannot bound the impact. Consider shared infrastructure, global fixtures, test discovery or execution, and cross-cutting behavior when assessing that impact.
- When no full-suite requirement applies, use targeted checks that cover the affected behavior and consumers. Record the reason for the decision separately from actual check results.

## Shared full-suite runs

- Run an early prerequisite check when it can unblock authorized work. Record what it unblocks, the source covered and which checks or reviews are outstanding. Keep its result separate from eligibility for a grouped full-suite run.
- For a grouped full-suite run, include entries marked `Required` that meet the task VERIFY gate and have completed review with no unresolved in-scope blockers. The tested source must contain all covered changes and prerequisites. Record the actual suite result, including any known test-ahead failure.
- Exclude reruns awaiting a documented diagnostic return condition. Keep the prior failure in the results until a justified rerun produces new evidence.
- Refresh stale task or review evidence under WORKFLOW.md section 1 before running checks. Record covered IDs, the tested revision or identifiable working-tree snapshot, and the actual result of each check.

## Review Verdict

| Verdict | Meaning |
|---|---|
| Changes required | Confirmed in-scope defects or violations remain |
| Blocked | Missing evidence, authorization or prerequisites prevent a conclusion |
| No blocking static findings | No blocking findings in the inspected scope; not proof of functional correctness |

Report non-blocking findings and verification status alongside the verdict. A verdict does not authorize commits or deployment. Report review completion as the outcome of the review action. Task completion follows WORKFLOW.md section 1.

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

## Reporting

Report the reviewed scope, engineering verdict, findings, verification results and applicable full-suite decision. Include affected consumers, breaking changes and open risks where they inform the review. Give the reason for any `Blocked` result.


Use the reporting statuses in WORKFLOW.md section 4.
