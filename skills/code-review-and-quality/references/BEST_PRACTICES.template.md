# Code Review and Quality Best Practices

Standards for evaluating correctness, maintainability, coverage and verification evidence during a read-only review.

Use EVIDENCE_AND_REPORTING.md section 4 for shared evidence, severity and status terms.

## Navigation

| Read when | Sections |
|---|---|
| Reviewing a change | [1. Review against the owner's standards](#1-review-against-the-owners-standards), [2. Order and depth](#2-order-and-depth), [3. Findings](#3-findings) |
| Running or confirming authorized checks | [4. Verification](#4-verification) |
| Reviewing tests | [5. Tests under review](#5-tests-under-review) |
| Labeling evidence or severity | [6. Evidence](#6-evidence), [7. Severity](#7-severity) |
| Recording findings | [8. Finding format](#8-finding-format) |
| Updating a task or finding | [9. Task and finding status](#9-task-and-finding-status) |
| Reporting results | [10. Reporting status](#10-reporting-status) |

## 1. Review against the owner's standards

- Review each change against the Best Practices applicable to the work, including matching project add-ons. Cite the rule in each finding. Check for new sources of truth, unexplained dependencies, workaround code and structural changes that alter approved behavior.
- Review cross-domain changes against every applicable domain's standards and verify that contracts agree across boundaries.
- Existing code that breaks a rule is not a precedent, and not a finding against this change unless the change makes it worse; record it as pre-existing.

## 2. Order and depth

Review in this order, and don't let later items crowd out earlier ones:

1. **Correctness:** does it do what was asked, for every path (success, failure, retry, concurrency, boundaries)?
2. **Security and data integrity:** authorization, validation, ownership, transactions, secrets, destructive operations.
3. **Contracts and consumers:** every caller, response, type, route and document affected is updated.
4. **Scope:** nothing unrequested; no behavior change hidden in a refactor; superseded code removed.
5. **Design:** ownership, single source of truth, no parallel implementations or speculative abstractions.
6. **Performance:** unbounded queries or loops, N+1 access, missing pagination, work repeated per request.
7. **Readability and conventions:** naming, structure, the project's style.

Check the size of the change. Around 100 changed lines reviews well, around 300 is acceptable, and around 1,000 should be split; record an oversized change as a finding when it hides defects or mixes outcomes.

Match depth to risk: migrations, authorization, money, concurrency and deletions get a full trace; a text change gets a read. State what was examined.

## 3. Findings

- One finding per root cause, with location, the rule broken, evidence and a concrete correction (section 8).
- Severity follows impact (section 7). Style preferences the project's conventions don't require are Observations at most, or left out.
- Separate introduced defects from pre-existing issues, and confirmed problems from inferred risks.
- Zero findings is a valid result. Never invent or inflate a finding to show the review was thorough.
- Say what is good only where it informs a decision (for example, a risky area that was handled correctly).

## 4. Verification

Run task checks and required whole-project checks under AGENTS.md section 5. Use isolated test environments with synthetic or test-generated data. Record required checks that depend on a live service or real data as outstanding. Live operational observations are separate release evidence.

- Use the project's existing commands for tests, formatting, type checks and production builds. Filter to affected tests first, then widen.
- Make sure the environment runs the current source; a container built from an image may not see working-tree changes.
- Show that a new regression test fails without the fix where practical.
- Report formatting problems; don't auto-fix them unless authorized.
- Before continuing, determine whether a failure originates in the implementation, the test or the environment. Keep verification read-only.
- Flaky results are reported as flaky with the evidence, not rerun until green.

## 5. Tests under review

- A changed expectation needs a reason: an approved behavior change or a demonstrated test defect.
- Look for weakened assertions, removed or skipped tests, broadened mocks, sleeps instead of controlled time, and tests that would pass without the fix.
- New behavior has tests at the level the owning skill's rules ask for (unit, integration, UI).
- Probe coverage of a new condition when the task allows working-tree changes: invert it, run the covering tests, then restore the file and confirm it matches. Tests that stay green show a missing case. In a read-only review, recommend the probe in the finding instead.
- Check that each material acceptance criterion has observable coverage at an appropriate boundary. Treat gaps as findings when they leave a concrete behavior or failure path unverified.

## 6. Evidence

Label review evidence using EVIDENCE_AND_REPORTING.md section 4. Cite the source or recorded check that supports the label.

## 7. Severity

Apply the shared severity scale to the finding's demonstrated impact and exposure. Record the confidence in the evidence separately.

## 8. Finding format

Use the finding fields in BACKLOG.md. Describe a corrective outcome the evidence supports. Merge findings only on a shared root cause and fix, keeping merged IDs as references.

## 9. Task and finding status

Record new findings as pending. On follow-up, cite the evidence for any status change using the shared terms.

## 10. Reporting status

Report the review verdict and actual check results separately. Include coverage and the reason for any blocked or deferred check.

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| The specialist says it works | Independently inspect the evidence |
| The pattern looks unfamiliar | Verify framework and project conventions |
| Both files contain similar code | Establish whether they own the same responsibility |
| Tests passed, so architecture is correct | Functional verification and compliance are separate |
| I can fix this while reviewing | Record the evidence and a concrete correction |
| No findings means no defects | State review coverage and verification limitations |

### Red Flags

- Findings without source evidence or applicable requirements.
- Severity inflated by stylistic preferences.
- Missing baseline, partial diff or unexamined consumers.
- Review work silently modifying implementation, tests or governing files.
- Treating an inferred failure as reproduced behavior.
- Approving obsolete compatibility workarounds, unapproved value changes or weakened tests.
- Counting live operational checks as evidence that isolated verification passed.
- Claiming full compliance despite unresolved material findings.

## Review Lenses

| Domain rules | Backend | Frontend | DevOps | Docs |
|---|---|---|---|---|
| Single authoritative rule source | Layer and domain ownership | Feature boundaries and dependency direction | Reproducible builds, pinned versions | Statements traceable to source |
| Determinism and evaluation order | Validation and owner-scoped authorization | State ownership and derived values | Checks no weaker than before | Terminology consistent across docs |
| Approved values unchanged unless authorized | Transactions, constraints and lock order | Effect dependencies and cleanup | No secret values in files or logs | Links and anchors |
| Rule versioning and snapshot integrity | Queue retries and completion idempotency | Stale requests and invalidation | Deterministic shared test setup | Governing files untouched without approval |
| Catalog-derived seeders | Migrations (every driver, rollback) | Type safety, API contracts, routing, accessibility | Real environments untouched without approval | Changelog history preserved |

## The Five Principles

### 1. Evidence Before Conclusions

Inspect actual source, configuration, contracts and applicable requirements. Record exact paths and symbols; include line ranges and revision identifiers when available. Distinguish source observation from runtime proof. Use the shared evidence labels in EVIDENCE_AND_REPORTING.md section 4.

Do not invent defects, test results, citations or file coverage.

### 2. Focus Without Isolation

Start with the requested domain. Trace upstream and downstream dependencies, including other specialists' layers. Compare approved architecture with actual implementation. Existing non-compliance is not precedent.

Record unrelated findings separately. Do not turn a focused review into an unsolicited full-project audit.

### 3. Review Responsibility, Not Appearance

Identify the authoritative owner and necessary responsibilities. Similar code is not necessarily duplicate logic. Framework-native behavior is not a violation merely because another pattern is possible. Verify installed versions and configuration when framework semantics matter.

### 4. Assess Risk Proportionally

Use the shared severity scale in EVIDENCE_AND_REPORTING.md section 4. Severity reflects impact and exposure, not file length or number of duplicated lines. State uncertainty separately from severity.

### 5. Assess the Evidence and Stay Read-Only

Assess the proposed solution and actual diff against the approved scope and source evidence. Keep findings separate from implementation edits. Restricted-action authorization remains with the user.
