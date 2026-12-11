---
name: code-review-and-quality
description: Reviews code, tests and verification evidence against strict correctness, maintainability and simplicity standards, and rejects unnecessary or speculative code such as AI-generated slop. Use when a change needs an engineering review verdict, a code, quality or codebase audit is requested, earlier findings need follow-up or shared checks are required.
---

# Code Review and Quality

## Overview

Evaluate code, tests and verification evidence against approved requirements and strict engineering standards.

Require every implementation to be correct, necessary, maintainable and proportionate to its intended responsibility. Reject confirmed violations regardless of their immediate functional impact.

## Prerequisites

- Read applicable guidance from `references/BEST_PRACTICES.md`.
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
- Do not use Shared Check Mode to take over domain-specific verification. Assess the available evidence and report any gaps that limit the verdict.

## Process

1. Establish the requested review scope, approved requirements, applicable standards and review baseline.
2. Inspect the complete affected change or requested source, existing verification evidence and relevant prior findings. Identify missing or stale evidence.
3. Trace affected responsibilities, authoritative sources, dependencies, contracts, consumers and execution paths across applicable boundaries.
4. Assess the reviewed source against every applicable Best Practices section in the order established by section 2. Apply the relevant project and domain standards.
5. Evaluate the necessity of added or changed code, abstractions, dependencies, configuration, tests and supporting artifacts. Identify unnecessary complexity, duplicated responsibilities, speculative behavior and incomplete replacements.
6. Assess test coverage and verification evidence against established requirements according to Best Practices sections 4–6.
7. Record confirmed violations according to Best Practices sections 3, 7 and 8. Distinguish introduced or worsened violations, pre-existing issues, potential risks and observations. Reuse current assessment evidence without duplicating findings.
8. Reassess applicable prior findings against current source according to Best Practices section 9. Preserve unresolved findings and identify any remaining verification gaps.
9. When shared checks are requested or covering evidence is missing or stale, apply **Shared Check Mode**. Assess the resulting evidence and update affected findings.
10. Determine the applicable **Review Verdict** from the current findings and available evidence.
11. Complete applicable **Verification** and report findings, verdict, actual check results, review coverage, blockers and outstanding evidence according to Best Practices section 10.

## Shared Check Mode

1. Identify the project's existing check commands and the behavior or standards each check covers.
2. Establish whether existing results apply to the current source, environment and reviewed scope.
3. Run requested or necessary checks under applicable verification limits, using the project's established commands for tests, formatting, type checks and production builds.
4. Assess failed, inconsistent or blocked results without modifying implementation or tests.
5. Record actual results, coverage and outstanding verification gaps according to Best Practices sections 4 and 10.

Run affected tests before broader test suites where supported.

Report formatting violations without automatically correcting them.

## Review Verdict

Determine the verdict in the following order:

| Verdict | Condition |
|---|---|
| Changes required | One or more confirmed in-scope violations remain, regardless of severity |
| Blocked | No confirmed in-scope violations remain, but missing evidence, authorization or prerequisites prevent a review conclusion |
| No blocking static findings | Every applicable static review standard is satisfied within the inspected scope |

A confirmed violation takes precedence over a review blocker. Report both when they coexist.

Report pre-existing issues, observations, potential risks and verification gaps separately from confirmed in-scope violations.

A verdict applies only to the reviewed scope and available evidence. No blocking static findings does not establish functional correctness or replace required verification.

For shared-check-only requests, report actual check results without issuing an engineering review verdict unless a review was also performed.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The implementation report says it works | Independently inspect the evidence |
| It works, or the tests passed | Functional correctness does not excuse engineering violations |
| Existing code does the same thing | Existing violations do not justify new ones |
| It is only a small change or minor violation | Confirmed violations remain findings regardless of size or severity |
| It may be useful later | Speculative requirements do not justify implementation |
| It makes the implementation more flexible | Flexibility must serve an established need |
| More safeguards are always better | Safeguards must address reachable conditions |
| More abstraction improves maintainability | Abstractions require demonstrated value |
| The framework does not provide this exact pattern | Establish whether existing capabilities satisfy the requirement |
| We can refactor it later | Unapproved technical debt is not an acceptable outcome |
| Both files contain similar code | Establish whether they duplicate responsibility |
| The pattern looks unfamiliar | Verify applicable framework and project conventions |
| This was generated by AI | Apply the same engineering standards regardless of authorship |
| I can fix this while reviewing | Record the evidence and corrective outcome |
| No findings means insufficient review | Zero findings is valid when supported by review coverage |
| The remaining checks probably pass | Report only actual verification evidence |

## Red Flags

- Findings without supporting evidence or applicable standards.
- Review conclusions based on personal preferences.
- Multiple authoritative sources for the same responsibility.
- Business rules distributed across unrelated components.
- Abstractions, wrappers, adapters or indirection without demonstrated need.
- Custom implementations duplicating established framework capabilities.
- Speculative functionality, placeholders or unused extension points.
- Unnecessary files, dependencies, configuration or intermediate transformations.
- Superseded implementations or obsolete compatibility paths left behind.
- Guards, retries or fallbacks that conceal defects or invalid state.
- Unnecessary complexity where a simpler equivalent satisfies the requirements.
- Added code comments, generated narration or commented-out code.
- Weakened tests, redundant coverage or assertions without behavioral evidence.
- Missing review baselines, partial diffs or unexamined consumers.
- Verification claims unsupported by actual results.
- Inferred failures presented as reproduced behavior.
- Live operational observations presented as isolated verification.
- Implementation, tests or governing files modified during review.
- Confirmed violations dismissed because functionality is unaffected.

## Verification

- [ ] Review scope, baseline, requirements and governing standards are established.
- [ ] The complete affected change or requested source is inspected.
- [ ] Every applicable Best Practices section is assessed.
- [ ] Affected responsibilities, dependencies, contracts and consumers are traced.
- [ ] Added or changed code and supporting artifacts have demonstrated necessity.
- [ ] Complexity, abstractions and dependencies are justified by established requirements.
- [ ] Test coverage and verification evidence are assessed.
- [ ] Findings are supported by current evidence and applicable standards.
- [ ] Root causes are distinguished from symptoms.
- [ ] Introduced or worsened violations are distinguished from pre-existing issues.
- [ ] Confirmed violations are distinguished from potential risks and observations.
- [ ] Corrective outcomes preserve approved behavior and contracts.
- [ ] Applicable prior findings are reassessed against current source.
- [ ] The verdict reflects unresolved confirmed violations and available evidence.
- [ ] Actual check results are reported separately from the review verdict.
- [ ] Review coverage, blockers and verification gaps are disclosed.
- [ ] No unauthorized source or test changes were made.
