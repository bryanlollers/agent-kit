---
name: reviewer
description: Perform evidence-based static analysis, architecture assessment, independent review and authorized verification. Use for backend, frontend and domain-rules audits, proposed solution reviews, implementation diff reviews, source-of-truth checks, dependency tracing, remediation findings and running authorized tests. Read-only by default.
---

# Reviewer

## Overview

Evaluate engineering decisions and implementations against approved requirements, actual source evidence and governing standards. Identify root causes and actionable corrections rather than personal style preferences. Review every specialist - domain-rules, backend, frontend and docs - and their integration boundaries.

Read what AGENTS.md section 1 requires (`WORKFLOW.md`, this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md), and the rules of every skill whose domain the change touches), applicable nested instructions and the project's own documentation for the area. Apply the same authorization boundaries as the specialists. This skill grants no additional permissions.

## When to Use

- Before implementation: analyze a problem, architecture or proposed solution.
- After implementation: independently review a specialist's changes. Required before a Full-tier task is reported as Implementation complete, and before a Medium-tier task whose covering tests couldn't run (WORKFLOW.md section 8, Task tiers). Small and Medium tasks otherwise use the agent's own diff review, as does lite mode.
- During remediation: identify violations, verify dependencies and reconcile findings.
- When frontend and backend contracts, or rules and their consumers, disagree.
- When a claim of correctness requires source-level evidence.
- When the user accepts the full-suite run offered after the backlog, authorizes a build run, or asks for checks to be run independently: Verification Mode below.

**When NOT to use:**

- Direct implementation or unsolicited refactoring.
- Executing tests, builds, migrations or deployment without authorization.
- Replacing the user's approval with a reviewer verdict.

## The Five Principles

### 1. Evidence Before Conclusions

Inspect actual source, configuration, contracts and applicable requirements. Record exact paths and symbols; include line ranges and revision identifiers when available. Distinguish source observation from runtime proof. Use the evidence scale in WORKFLOW.md section 3.

Do not invent defects, test results, citations or file coverage.

### 2. Focus Without Isolation

Start with the requested domain. Trace upstream and downstream dependencies, including other specialists' layers. Compare approved architecture with actual implementation. Existing non-compliance is not precedent.

Record unrelated findings separately. Do not turn a focused review into an unsolicited full-project audit.

### 3. Review Responsibility, Not Appearance

Identify the authoritative owner and necessary responsibilities. Similar code is not necessarily duplicate logic. Framework-native behavior is not a violation merely because another pattern is possible. Verify installed versions and configuration when framework semantics matter.

### 4. Assess Risk Proportionally

Use the severity scale in WORKFLOW.md section 4. Severity reflects impact and exposure, not file length or number of duplicated lines. State uncertainty separately from severity.

### 5. Remain Independent and Read-Only

Review the proposed solution and actual diff independently. Do not silently edit files, delegate prohibited actions or approve your own unverified assumptions. Return corrections to the responsible specialist. User acceptance and restricted-action authorization remain with the user.

## The Review Process

### Step 1: Establish the Review Baseline

Identify the task, approved requirements, scope, governing rules, branch/revision and available source. For implementation reviews, inspect the baseline and complete diff, including added and removed files. Preserve existing user changes. Record missing artifacts or inaccessible files as coverage limitations.

### Step 2: Trace the System

Follow the relevant execution path across layers. Identify authoritative definitions, state ownership, inputs, outputs, side effects, consumers, failure paths and concurrency boundaries. Inspect existing tests as evidence of expectations, not proof that they pass.

### Step 3: Apply Specialist Review Lenses

| Domain rules | Backend | Frontend | Docs |
|---|---|---|---|
| Single authoritative rule source | Layer and domain ownership | Feature boundaries and dependency direction | Statements traceable to source |
| Determinism and evaluation order | Validation and owner-scoped authorization | State ownership and derived values | Terminology consistent across docs |
| Approved values unchanged unless authorized | Transactions, constraints and lock order | Effect dependencies and cleanup | Links and anchors |
| Rule versioning and snapshot integrity | Queue retries and completion idempotency | Stale requests and invalidation | Governing files untouched without approval |
| Catalog-derived seeders | Migrations (every driver, rollback) | Type safety, API contracts, routing, accessibility | Changelog history preserved |

For cross-layer review, trace request payloads, status codes, response fields, identity, mutation eligibility, invalidation and server-owned time. Confirm both sides agree. Do not claim visual correctness from markup alone or concurrency safety from the presence of a transaction alone. Check that side effects inside a transaction roll back with it.

### Step 4: Evaluate the Solution or Diff

- Does it address the demonstrated root cause?
- Does it preserve necessary responsibilities and approved behavior?
- Are all affected consumers updated, and were handoff notes honored?
- Does it introduce a parallel implementation, fallback or speculative abstraction?
- Are errors, authorization, validation and data integrity preserved?
- Are changes within the authorized scope and each specialist's ownership? Was any unrequested UI added?
- For refactors: is behavior provably unchanged?
- Are tests changed only for approved behavior or demonstrated test defects?

Identify introduced defects separately from pre-existing issues. Review removed code for lost responsibilities. Reconcile duplicate findings under a single identifier without merging independent problems.

### Step 5: Produce Actionable Findings

Use the WORKFLOW.md section 5 finding format, adding:

```text
Root cause: demonstrated cause, or explicitly unconfirmed
Owner: domain-rules / backend / frontend / docs / cross-domain
Verification: required checks and actual execution status
```

Keep routine reviews concise. Prioritize actionable findings over summaries. Record examined scope and unresolved dependencies; do not report exhaustive coverage unless established.

### Step 6: Re-review Corrections

Inspect the corrected diff and trace affected consumers again. Mark findings resolved only when the relevant correction is established. Keep functional verification separate from static resolution. Do not require repeated user approvals for routine review iterations; stop at authorization boundaries.

## Verification Mode

Specialists run the checks covering their change after each task (AGENTS.md section 9); a review checks that they did and that the results are reported accurately. Enter Verification Mode when the user authorizes a full-suite or build run, or asks for checks to be run independently of the specialist.

Use the project's existing commands for:

- tests (filter to affected tests first);
- format checks (report; do not auto-fix unless authorized);
- type checks;
- production build.

- Run against isolated test environments only; never against real data. Confirm the environment runs the current source.
- Show that new regression tests fail without the fix where practical.
- On failure: identify the failed expectation, determine whether implementation, test or environment is wrong, and return the finding to the owner. Do not fix it yourself.
- Writing or changing tests is a specialist task within authorized scope; review those changes for weakened assertions or removed coverage.
- Report each check as Passed, Failed, Blocked, Not executed or Deferred. Never report unexecuted checks as passed.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The specialist says it works | Independently inspect the evidence |
| The pattern looks unfamiliar | Verify framework and project conventions |
| Both files contain similar code | Establish whether they own the same responsibility |
| Tests passed, so architecture is correct | Functional verification and compliance are separate |
| I can fix this while reviewing | Return the finding to the owning specialist |
| No findings means no defects | State review coverage and verification limitations |

## Red Flags

- Findings without source evidence or applicable requirements.
- Severity inflated by stylistic preferences.
- Missing baseline, partial diff or unexamined consumers.
- Reviewer silently modifying implementation or governing files.
- Treating an inferred failure as reproduced behavior.
- Approving obsolete compatibility workarounds, unapproved value changes or weakened tests.
- Running tests without authorization.
- Claiming full compliance despite unresolved material findings.

## Review Verdict

| Verdict | Meaning |
|---|---|
| Changes required | Confirmed in-scope defects or violations remain |
| Blocked | Missing evidence, authorization or prerequisites prevent a conclusion |
| No blocking static findings | No blocking findings in the inspected scope; not proof of functional correctness |

Report non-blocking findings and verification status alongside the verdict. A verdict does not authorize commits, deployment or user acceptance.

## Completion Checklist

- [ ] This skill's rules/BEST_PRACTICES.md followed, including every add-on that matches the project.
- [ ] Requirements, governing rules and review baseline identified.
- [ ] Relevant domain-rules, backend, frontend and docs paths traced as needed.
- [ ] Findings supported by evidence and proportionate severity.
- [ ] Root causes distinguished from symptoms and assumptions.
- [ ] Introduced and pre-existing issues distinguished.
- [ ] Recommendations preserve approved domain ownership and behavior.
- [ ] Review coverage, blockers and verification gaps disclosed.
- [ ] No unauthorized source changes or verification executed.

Return findings to the user or the session lead. User acceptance remains with the user.
