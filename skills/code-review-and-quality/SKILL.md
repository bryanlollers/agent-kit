---
name: code-review-and-quality
description: Reviews code, tests and verification evidence against strict correctness, maintainability and simplicity standards, and rejects unnecessary or speculative code such as AI-generated slop. Use when a change needs an engineering review verdict, a code, quality or codebase audit is requested, earlier findings need follow-up or shared checks are required.
---

# Code Review and Quality

## Overview

Evaluate changes and verification evidence against approved requirements and strict engineering standards. Require clear ownership, justified complexity, predictable behavior and maintainable structure. Identify unnecessary, redundant and speculative code, and record confirmed violations regardless of their immediate functional impact.

## Prerequisites

- Read `references/BEST_PRACTICES.md` in full before proceeding.
- Establish applicable requirements, project conventions, domain standards and verification evidence.

## When to Use

- A file change needs an engineering review verdict.
- The user requests a code, quality, codebase or diff audit, a proposal review or follow-up on earlier findings.
- The user requests shared whole-project checks, or covering check evidence is missing or stale.

### When Not to Use

- The action implements a correction.
- The action assesses reachable security risks or gives a security-specific verdict.
- The action assesses architectural coherence across modules beyond the reviewed change.

## Ownership

- Engineering review verdicts.
- Detection of unnecessary complexity, redundancy, speculative code and technical debt in the reviewed scope.
- Shared checks.
- Reassessment of review findings.

## Constraints

- Do not modify project source or tests, even temporarily. Perform modification-based verification only in an authorized, isolated working copy.
- Do not accept confirmed violations because the implementation works or the tests pass.
- Do not impose architectural or stylistic preferences the project's standards do not support.
- Do not demand abstractions without demonstrated need.
- Do not expand beyond the authorized review scope.

## Process

1. Establish the review or verification scope, approved requirements, governing standards and current evidence. Identify missing evidence.
2. Trace affected responsibilities, dependencies, contracts, consumers and execution paths, including other domains' layers.
3. Assess the change or requested source against every applicable Best Practices section, in the order of Best Practices section 2.
4. Record each confirmed violation under Best Practices section 8. Separate introduced violations, pre-existing issues and unconfirmed observations. Use existing assessment findings on current source as evidence; do not record them again.
5. When the user requests shared checks or covering evidence is missing or stale, apply **Shared Check Mode**.
6. Report findings, the verdict, actual check results and any outstanding checks or evidence.
7. When invoked again, reassess earlier findings and affected responsibilities against current source.

## Review Lenses

| Domain rules | Backend | Frontend | DevOps | Docs |
|---|---|---|---|---|
| Single authoritative rule source | Layer and domain ownership | Feature boundaries and dependency direction | Reproducible builds, pinned versions | Statements traceable to source |
| Determinism and evaluation order | Validation and owner-scoped authorization | State ownership and derived values | Checks no weaker than before | Terminology consistent across docs |
| Approved values unchanged unless authorized | Transactions, constraints and lock order | Effect dependencies and cleanup | No secret values in files or logs | Links and anchors |
| Rule versioning and snapshot integrity | Queue retries and completion idempotency | Stale requests and invalidation | Deterministic shared test setup | Governing files untouched without approval |
| Catalog-derived seeders | Migrations (every driver, rollback) | Type safety, API contracts, routing, accessibility | Real environments untouched without approval | Changelog history preserved |

## Shared Check Mode

Confirm the covering checks cover the change. Run shared checks under the applicable verification limits when the user requests them or covering evidence is missing or stale. When a needed check is blocked, assess the available evidence and report the remaining verification gap separately from the verdict.

Use the project's existing commands for:

- tests (filter to affected tests first);
- format checks (report; do not auto-fix unless authorized);
- type checks;
- production build.

Apply Best Practices section 4 to each run and report it under section 10.

## Review Verdict

| Verdict | Meaning |
|---|---|
| Changes required | Confirmed in-scope violations remain, at any severity |
| Blocked | Missing evidence, authorization or prerequisites prevent a conclusion |
| No blocking static findings | Every applicable standard is satisfied within the inspected scope; not proof of functional correctness |

Report observations, pre-existing issues and verification gaps alongside the verdict. A verdict covers only the reviewed scope and evidence, and does not replace required verification.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The specialist says it works | Independently inspect the evidence |
| It works, or the tests passed | Correctness does not excuse unnecessary or unmaintainable code |
| Existing code does the same thing | Existing violations do not justify new ones |
| It is only a small change or a minor violation | Confirmed violations remain findings regardless of size or severity |
| It may be useful later, or it is more flexible | Speculative requirements do not justify implementation |
| More safeguards are always better | Safeguards must address reachable conditions |
| More abstraction improves maintainability | Abstractions need demonstrated value |
| We can refactor it later | Unapproved technical debt is not an acceptable outcome |
| Both files contain similar code | Establish whether they own the same responsibility |
| The pattern looks unfamiliar | Verify framework and project conventions |
| I can fix this while reviewing | Record the evidence and a concrete correction |
| No findings means insufficient review | Zero findings is a valid result; state review coverage |

## Red Flags

- Findings without source evidence or applicable requirements, or based on personal preference.
- Multiple authoritative sources for the same responsibility, or business rules spread across unrelated components.
- Abstractions, wrappers, fallbacks or compatibility paths without demonstrated need.
- Unrequested functionality, placeholder code or unused feature flags.
- Silent failures and fallbacks that conceal defects.
- Added code comments, generated narration or commented-out code.
- Weakened tests, tests coupled to implementation details or assertions without behavioral evidence.
- Missing baseline, partial diff or unexamined consumers.
- Review work modifying implementation, tests or governing files.
- Treating an inferred failure as reproduced behavior, or live operational checks as isolated verification.
- Confirmed findings dismissed because they do not affect functionality.

## Verification

- [ ] Requirements, governing standards and review baseline identified.
- [ ] Every applicable Best Practices section assessed; affected responsibilities, dependencies and consumers traced.
- [ ] Findings supported by current source evidence, with proportionate severity.
- [ ] Root causes distinguished from symptoms; introduced and pre-existing issues distinguished.
- [ ] Corrective outcomes preserve approved behavior and contracts.
- [ ] Earlier findings reassessed against current source.
- [ ] Verdict reflects unresolved findings; coverage, blockers and verification gaps disclosed.
- [ ] No unauthorized source changes made.
