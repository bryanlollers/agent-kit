---
name: code-review-and-quality
description: Review code, designs and verification evidence for correctness, maintainability and conformance. Use for separate review passes, read-only quality audits, follow-up findings and authorized shared verification.
---

# Code Review and Quality

## Overview

Evaluate engineering decisions, changes and verification evidence against approved requirements and project standards. Trace effects across boundaries, identify material quality problems and record actionable findings with evidence.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [Best Practices](references/BEST_PRACTICES.md), using its navigation table.
- The request, scoped diff or proposal, acceptance criteria, applicable engineering standards and available check evidence.
- The project's own documentation for the area, and applicable nested instructions.

## When to Use

- The action needs an engineering review verdict or a shared whole-project verification run.
- The action decides whether a task or release candidate requires a full suite.
- The user requests a quality audit, proposal review, diff review or follow-up on prior findings.
- A file change requires engineering review or evidence for shared checks needs updating.

### When Not to Use

- The action assesses reachable security risks or gives a security-specific verdict.
- The action implements a fix.

## Constraints

- Do not modify project source or tests, even temporarily.
- Perform modification-based verification only in an authorized, isolated working copy.

## Work Procedure

1. Establish the review or verification scope and identify missing evidence.
2. For review, inspect the change, report findings and give an engineering verdict. Use **Full-suite decisions** when assessing the requirement for file-changing work or a release candidate.
3. For requested or required shared checks, apply **Verification Mode** and **Shared full-suite runs**.
4. Report findings, verdict, actual check results, the suite decision and any outstanding checks or evidence.

## The Five Principles

### 1. Evidence Before Conclusions

Inspect actual source, configuration, contracts and applicable requirements. Cite exact paths and symbols, with line ranges and revisions where available. Classify evidence under Best Practices section 6.

Do not invent defects, test results, citations or file coverage.

### 2. Focus Without Isolation

Start with the requested domain. Trace upstream and downstream dependencies, including other specialists' layers. Compare approved architecture with actual implementation. Existing non-compliance is not precedent.

Record unrelated findings separately. Do not turn a focused review into an unsolicited full-project audit.

### 3. Review Responsibility, Not Appearance

Identify the authoritative owner and necessary responsibilities. Similar code is not necessarily duplicate logic. Framework-native behavior is not a violation merely because another pattern is possible. Verify installed versions and configuration when framework semantics matter.

### 4. Assess Risk Proportionally

Apply Best Practices section 7. File length or duplication counts alone do not establish severity.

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

Confirm covering check evidence during review. Run requested or required shared checks under the applicable verification limits. When a required check is blocked, assess the available evidence and report the remaining verification gap separately from the verdict.

Use the project's existing commands for:

- tests (filter to affected tests first);
- format checks (report; do not auto-fix unless authorized);
- type checks;
- production build.

- Verify the current source in isolated test environments with synthetic or test-generated data. If a required check depends on real data or a live service, report the limitation and leave the check outstanding.
- Show that new regression tests fail without the fix where practical.
- On failure, identify the failed expectation and apply Best Practices section 4 to classify the cause.
- Check test changes for weakened assertions or removed coverage. Report corrections needed without changing maintained tests during review.
- Report each check under Best Practices section 10.

## Full-suite decisions

- Decide `Required` or `Not required` from the request, diff, affected consumers and current check evidence. Give the rationale and revisit it when the scope or evidence changes. If evidence is insufficient, report what is needed for a decision.
- Require a full suite when the user requests one, a release candidate ships code, or targeted checks cannot bound the impact. Consider shared infrastructure, global fixtures, test discovery or execution, and cross-cutting behavior when assessing that impact.
- When no full-suite requirement applies, use targeted checks that cover the affected behavior and consumers. Record the reason for the decision separately from actual check results.

## Shared full-suite runs

- Run an early prerequisite check when it can unblock authorized work. Record what it unblocks, the source covered and which checks or reviews are outstanding. Keep its result separate from eligibility for a grouped full-suite run.
- For a grouped full-suite run, include work that requires the suite and has current focused checks and completed review with no unresolved in-scope blockers. The tested source must contain all covered changes and prerequisites. A known expected regression failure supports a test-writing deliverable, but keep that work out of the grouped run until the tested source contains its fix.
- Exclude reruns awaiting a documented diagnostic return condition. Keep the prior failure in the results until a justified rerun produces new evidence.
- Confirm the focused checks and reviews still cover the source and prerequisites under test. Report stale evidence that needs refreshing before grouping. Identify the covered changes, tested revision or working-tree snapshot, and actual result of each check.

## Review Verdict

| Verdict | Meaning |
|---|---|
| Changes required | Confirmed in-scope defects or violations remain |
| Blocked | Missing evidence, authorization or prerequisites prevent a conclusion |
| No blocking static findings | No blocking findings in the inspected scope; not proof of functional correctness |

Report non-blocking findings and verification gaps alongside the verdict. A review verdict covers only the reviewed scope and evidence.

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
