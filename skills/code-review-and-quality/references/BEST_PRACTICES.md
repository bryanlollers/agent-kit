# Code Review and Quality Best Practices

Standards for evaluating correctness, maintainability, coverage and verification evidence during a read-only review.

## Navigation

| Read when | Sections |
|---|---|
| Reviewing a change | [1. Review against the owner's standards](#1-review-against-the-owners-standards), [2. Order and depth](#2-order-and-depth), [3. Findings](#3-findings) |
| Running or confirming authorized checks | [4. Verification](#4-verification) |
| Reviewing tests | [5. Tests under review](#5-tests-under-review) |
| Labeling evidence or severity | [6. Evidence](#6-evidence), [7. Severity](#7-severity) |
| Recording findings | [8. Finding format](#8-finding-format) |
| Following up on findings | [9. Finding follow-up](#9-finding-follow-up) |
| Reporting results | [10. Reporting status](#10-reporting-status) |

## 1. Review against the owner's standards

- Review each change against the applicable project and domain standards, including project-type requirements supplied for the work. Cite the rule in each finding. Report standards needed for a conformance verdict when they are unavailable. Check for new sources of truth, unexplained dependencies, workaround code and structural changes that alter approved behavior.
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
- New behavior has tests at the appropriate boundary for the contract and risk, such as unit, integration or UI.
- Probe coverage of a new condition when the task allows working-tree changes: invert it, run the covering tests, then restore the file and confirm it matches. Tests that stay green show a missing case. In a read-only review, recommend the probe in the finding instead.
- Perform coverage probes, mutation checks and other modification-based verification only in an authorized, isolated working copy. If isolation is unavailable, report the verification limitation.
- Check that each material acceptance criterion has observable coverage at an appropriate boundary. Treat gaps as findings when they leave a concrete behavior or failure path unverified.

## 6. Evidence

Distinguish confirmed findings from source observations with uncertain impact, inferences, potential risks and unverified claims. Cite the source or actual check supporting each claim and distinguish static evidence from runtime proof.

## 7. Severity

Use Critical for a credible severe breach, irreversible data loss or systemic integrity failure. Use High for material correctness, security, authorization, architectural or business-rule violations, Medium for bounded demonstrated impact, Low for a minor concrete violation, and Observation for an improvement or open concern. Report evidence confidence separately from severity.

## 8. Finding format

Include severity, evidence, location, governing requirement, impact and a concrete corrective outcome. Merge findings only when their root cause and correction match. Keep references to prior findings where relevant.

<a id="9-task-and-finding-status"></a>

## 9. Finding follow-up

On follow-up, identify each finding by location and cause. Cite current evidence for whether it remains, was corrected or still needs verification.

## 10. Reporting status

Report the review verdict, actual check results and applicable full-suite decision separately. For checks, distinguish Passed, Failed, Blocked, Not executed, Deferred and N/A. Include coverage and reasons for outstanding checks. Scope review completion to the review action.
