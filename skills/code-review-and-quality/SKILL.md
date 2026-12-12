---
name: code-review-and-quality
description: Issues engineering review verdicts on code and tests and runs shared project checks. Use to review the final diff after project files change (except routine backlog maintenance and project profile writes), or when a code, diff, proposal or codebase quality audit is requested, previous engineering findings need reassessment, or shared checks are requested or their evidence is missing or stale.
---

# Code Review and Quality

## Overview

Evaluate code, tests and verification evidence against approved requirements and strict engineering standards.

Require every implementation to be correct, necessary, maintainable and proportionate to its intended responsibility. Reject confirmed violations regardless of their immediate functional impact.

## Prerequisites

Read [the foundational standards](references/best-practices.md) in full.

Establish applicable requirements, project conventions, domain standards and verification evidence.

Read the applicable topics in full before the affected action. Reassess applicability when scope or evidence changes. Reuse any reference whose full, current contents are already in context.

- [When assessing verification evidence or running shared checks](references/verification.md)
- [When reviewing changed tests or assessing coverage of changed behavior](references/tests-under-review.md)
- [When classifying severity or writing a finding](references/finding-format.md)
- [When reassessing earlier findings](references/finding-follow-up.md)
- [When assessing ownership, coupling, complexity or duplication](references/responsibility-and-simplicity.md)
- [When assessing contracts, state, data integrity, error handling or defensive code](references/contracts-and-errors.md)
- [When assessing readability, framework or dependency use, or performance](references/readability-and-performance.md)
- [When assessing comments, documentation or technical debt](references/documentation-and-debt.md)

## When to Use

- A project file changes. Routine backlog maintenance and project profile writes use their own verification.
- The user requests a code, quality, codebase or diff audit, a proposal review or follow-up on earlier findings.
- The user requests shared whole-project checks, or covering check evidence is missing or stale.

### When Not to Use

- The action implements a correction.
- The action assesses reachable security risks or gives a security-specific verdict.
- The action assesses architectural coherence across modules beyond the reviewed change.

## Review applicability

Every applicable change requires an engineering verdict on the current diff, including changes implemented in the same task. After the final relevant edit, review the affected diff against the applicable standards and report the verdict before closing the task. Shared checks provide evidence for the review.

Reassess affected evidence when source, requirements or environments change. Assess routine baseline security controls here. When a separate security or architecture review applies, identify its outstanding evidence even if the engineering verdict is ready.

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
4. Assess the reviewed source against every applicable standard in the order established by the foundational standards. Apply the relevant project and domain standards.
5. Evaluate the necessity of added or changed code, abstractions, dependencies, configuration, tests and supporting artifacts. Identify unnecessary complexity, duplicated responsibilities, speculative behavior and incomplete replacements.
6. Assess test coverage and verification evidence against established requirements using the verification, test coverage and evidence standards.
7. Record confirmed violations using the findings, severity and finding format standards. Distinguish introduced or worsened violations, pre-existing issues, potential risks and observations. Reuse current assessment evidence without duplicating findings.
8. Reassess applicable prior findings against current source using the finding follow-up standards. Preserve unresolved findings and identify any remaining verification gaps.
9. When shared checks are requested or covering evidence is missing or stale, apply **Shared Check Mode**. Assess the resulting evidence and update affected findings.
10. Determine the applicable **Review Verdict** from the current findings and available evidence.
11. Complete applicable **Verification** and report findings, verdict, actual check results, review coverage, blockers and outstanding evidence using the reporting standards.

## Shared Check Mode

Use isolated environments and test-generated data. Obtain explicit authorization before running checks or builds against real services, databases or deployed environments.


1. Identify the project's existing check commands and the behavior or standards each check covers.
2. Establish whether existing results apply to the current source, environment and reviewed scope.
3. Run requested or necessary checks under applicable verification limits, using the project's established commands for tests, formatting, type checks and production builds.
4. Assess failed, inconsistent or blocked results without modifying implementation or tests.
5. Record actual results, coverage and outstanding verification gaps using the verification and reporting standards.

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

For a review, include an explicit **Engineering verdict** in the final report. Use one of the verdicts above. Give findings or the reason the review is blocked, identify the reviewed scope, and report actual checks separately.

Use Shared Check Mode alone when only checks apply. If this task changed project files requiring review, complete the review even if the user requested tests without requesting review.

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

- [ ] For a review, inspect the full affected change or requested source against the applicable requirements, standards and baseline. Assess every applicable standard and trace affected responsibilities, dependencies, contracts and consumers.
- [ ] Verify the necessity and proportionality of affected code and artifacts, and assess covering evidence. Ground findings and reassessments in current source, distinguish confirmed violations from risks, and identify causes and changes from the baseline. Check that corrective work preserves approved behavior and contracts.
- [ ] Report the engineering verdict and coverage limits for reviews. For applicable shared checks, report actual results, outstanding checks and blockers independently of the verdict. Confirm authorization for any modifications in the review environment.
