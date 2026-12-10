# Code Review and Quality Best Practices

Strict standards for evaluating correctness, maintainability, simplicity and verification evidence during a read-only review.

## Navigation

| Read when | Sections |
|---|---|
| Reviewing any change | [1. Review against the owner's standards](#1-review-against-the-owners-standards), [2. Order and depth](#2-order-and-depth), [3. Findings](#3-findings) |
| Running or confirming authorized checks | [4. Verification](#4-verification) |
| Reviewing tests | [5. Tests under review](#5-tests-under-review) |
| Labeling evidence or severity | [6. Evidence](#6-evidence), [7. Severity](#7-severity) |
| Recording findings | [8. Finding format](#8-finding-format) |
| Following up on findings | [9. Finding follow-up](#9-finding-follow-up) |
| Reporting results | [10. Reporting status](#10-reporting-status) |
| Assessing structure and ownership | [11. Responsibility and coupling](#11-responsibility-and-coupling), [12. Simplicity](#12-simplicity), [13. Duplication and redundancy](#13-duplication-and-redundancy) |
| Assessing contracts, state, data integrity, error handling or defensive code | [14. Contracts, state and data integrity](#14-contracts-state-and-data-integrity), [15. Error handling and defensive code](#15-error-handling-and-defensive-code) |
| Assessing naming, readability, framework usage, dependencies or performance | [16. Naming and readability](#16-naming-and-readability), [17. Framework and dependency usage](#17-framework-and-dependency-usage), [18. Performance](#18-performance) |
| Assessing comments, documentation and debt | [19. Comments and documentation](#19-comments-and-documentation), [20. Technical debt](#20-technical-debt) |

## 1. Review against the owner's standards

- Review each change against the applicable project and domain standards, including project-type requirements supplied for the work. Cite the rule in each finding. Report standards needed for a conformance verdict when they are unavailable.
- Review cross-domain changes against every applicable domain's standards and verify that contracts agree across boundaries.
- Existing code that breaks a rule is not a precedent, and not a finding against this change unless the change makes it worse; record it as pre-existing.
- Framework-native behavior is not a violation merely because another pattern is possible. Verify installed versions and configuration when framework semantics matter.
- Apply the same standards to human-written and AI-generated code.

## 2. Order and depth

Review in this order, and don't let later items crowd out earlier ones:

1. **Correctness:** does it do what was asked, for every path (success, failure, retry, concurrency, boundaries)?
2. **Security and data integrity:** authorization, validation, ownership, transactions, secrets, destructive operations.
3. **Contracts and consumers:** every caller, response, type, route and document affected is updated.
4. **Scope:** nothing unrequested; no behavior change hidden in a refactor; superseded code removed.
5. **Design and necessity:** ownership, single source of truth, no parallel implementations, speculative code or unnecessary structure (sections 11 to 13).
6. **Performance:** unbounded queries or loops, N+1 access, missing pagination, work repeated per request.
7. **Readability and conventions:** naming, structure, no added comments, the project's style.

Check the size of the change. Around 100 changed lines reviews well, around 300 is acceptable, and around 1,000 should be split; record an oversized change as a finding when it hides defects or mixes outcomes.

Match depth to risk: migrations, authorization, money, concurrency and deletions get a full trace; a text change gets a read. Assess every applicable section within the authorized scope and state what was examined.

## 3. Findings

- One finding per root cause, with location, the rule broken, evidence and a concrete correction (section 8).
- Establish why code is unnecessary from current source, requirements and conventions before reporting it.
- Severity follows impact (section 7), not review strictness. Do not dismiss a confirmed violation because its severity is low.
- Separate introduced defects from pre-existing issues, and confirmed problems from inferred risks and observations. Style preferences the project's conventions don't require are Observations at most, or left out.
- Do not treat missing evidence as compliance or passing tests as a substitute for this review.
- Do not require unrelated refactoring to satisfy a scoped review. Preserve explicitly authorized exceptions and disclose their consequences.
- Zero findings is a valid result. Never invent or inflate a finding to show the review was thorough.
- Say what is good only where it informs a decision (for example, a risky area that was handled correctly).

## 4. Verification

Review evidence identifies the project's checks, the source tested, the affected behavior and the isolated environment with synthetic or test-generated data. Record needed checks that depend on a live service or real data as outstanding. Live operational observations are separate release evidence.
- Make sure the environment runs the current source; a container built from an image may not see working-tree changes.
- Show that a new regression test fails without the fix where practical.
- Report formatting problems; don't auto-fix them unless authorized.
- On failure, identify the failed expectation and determine whether it originates in the implementation, the test or the environment. Keep verification read-only.
- Flaky results are reported as flaky with the evidence, not rerun until green.

## 5. Tests under review

- A changed expectation needs a reason: an approved behavior change or a demonstrated test defect. Reject weakened assertions, removed or skipped tests and unsupported expectation changes.
- Look for broadened mocks, sleeps instead of controlled time, and tests that would pass without the fix.
- New behavior has tests at the appropriate boundary for the contract and risk, such as unit, integration or UI. Each material acceptance criterion has observable coverage; gaps that leave a concrete behavior or failure path unverified are findings.
- Assertions check intended behavior and contracts, not implementation details. Failures identify the affected behavior clearly.
- Reject duplicate tests with no distinct coverage, and unnecessary fixtures, mocks and test abstractions. Preserve distinct coverage and regression protection.
- Tests are deterministic and isolated where applicable.
- Probe coverage of a new condition when the task allows working-tree changes: invert it, run the covering checks, then restore the file and confirm it matches. Tests that stay green show a missing case. In a read-only review, recommend the probe in the finding instead. Perform probes and other modification-based verification only in an authorized, isolated working copy; otherwise report the limitation.

## 6. Evidence

Distinguish confirmed findings from source observations with uncertain impact, inferences, potential risks and unverified claims. Cite exact paths and symbols, with line ranges and revisions where available, and the actual check supporting each claim. Distinguish static evidence from runtime proof. Do not invent defects, test results, citations or file coverage.

## 7. Severity

Use Critical for a credible severe breach, irreversible data loss or systemic integrity failure. Use High for material correctness, security, authorization, architectural or business-rule violations, Medium for bounded demonstrated impact, Low for a minor concrete violation, and Observation for an improvement or open concern. File length or duplication counts alone do not establish severity. Report evidence confidence separately from severity.

## 8. Finding format

Include severity, evidence, location, governing requirement, impact and a concrete corrective outcome that preserves approved behavior and contracts. Merge findings only when their root cause and correction match. Keep references to prior findings where relevant.

<a id="9-task-and-finding-status"></a>

## 9. Finding follow-up

On follow-up, identify each finding by location and cause. Cite current evidence for whether it remains, was corrected or still needs verification. Preserve unresolved findings.

## 10. Reporting status

Report the review verdict and actual check results separately. For checks, distinguish Passed, Failed, Blocked, Not executed, Deferred and N/A. Include coverage and reasons for outstanding checks. Scope review completion to the review action.

## 11. Responsibility and coupling

- Require one authoritative owner for each business rule, responsibility and source of truth. Reject duplicated ownership and competing implementations.
- Keep responsibilities within established boundaries. Reject business logic placed in unrelated presentation, transport or infrastructure components.
- Require functions, classes, components and modules to serve coherent responsibilities. Reject unrelated responsibilities grouped for convenience and generic utility collections that obscure ownership. Judge boundaries by responsibility, not file or function length.
- Require explicit, justified dependencies on established contracts rather than internal details. Reject reliance on undocumented side effects, initialization order or hidden shared state.
- Identify changes that propagate across unrelated modules.

## 12. Simplicity

- Require the least complex implementation that satisfies approved requirements. Prefer straightforward control flow over clever implementations.
- Prefer established framework capabilities over equivalent custom code.
- Reject abstractions, wrappers, adapters, layers, pass-through functions and indirection without demonstrated need.
- Reject functionality, configuration, extension points, feature flags and compatibility paths without current requirements, and placeholder implementations.
- Reject premature optimization and unnecessary files, modules or dependencies.
- Reject unnecessary nesting, branching and intermediate transformations.
- Preserve complexity required by actual behavior, contracts and constraints, and explicitly approved extensibility.
- Require every addition to serve a demonstrated need.
- Reject complexity when a simpler equivalent exists.

## 13. Duplication and redundancy

- Reject duplicated business rules, validation rules, authoritative values and parallel implementations that can diverge.
- Identify redundant conditions, validations and computations.
- Identify unused code, imports, dependencies, configuration and superseded implementations.
- Distinguish coincidental similarity from duplicated responsibility. Do not require abstraction solely to remove repeated syntax.

## 14. Contracts, state and data integrity

- Verify implementation against approved requirements and acceptance criteria.
- Require consistent contracts across affected consumers. Reject undocumented behavior changes, ambiguous return values and unsupported assumptions about callers, input or execution order.
- Require clear ownership of mutable state. Prefer derived values over synchronized copies of authoritative state.
- Require appropriate transaction and concurrency boundaries. Reject partial updates that can leave inconsistent state.
- Preserve validation, authorization and integrity guarantees.

## 15. Error handling and defensive code

- Require errors to remain observable and actionable. Reject silent suppression and misleading success outcomes.
- Reject fallbacks that conceal defects or invalid state, and exception handling without meaningful recovery.
- Reject guards for conditions excluded by established guarantees and repeated validation across boundaries that provide the same guarantee.
- Preserve safeguards for reachable failures, trust and ownership boundaries, security risks and data integrity.

## 16. Naming and readability

- Require names that communicate purpose and use consistent domain terminology across layers. Reject vague, misleading or needlessly abbreviated names.
- Require names to distinguish units, states and concepts where ambiguity affects correctness.
- Reject excessive nesting, hidden side effects, unnecessarily complicated expressions and unexplained constants with business or operational significance.
- Require established formatting and project conventions. Do not impose personal preferences the project does not support.

## 17. Framework and dependency usage

- Require framework and library usage to match installed versions and documented behavior.
- Reject deprecated or unsupported APIs without approved justification.
- Reject dependencies whose value does not justify their maintenance cost, and custom code duplicating established project capabilities.

## 18. Performance

- Identify avoidable repeated queries, computations and transformations, unbounded operations, N+1 queries and uncontrolled concurrency.
- Require optimization decisions to be supported by evidence. Reject performance changes that add unjustified complexity.

## 19. Comments and documentation

- Reject added code comments, including doc comments, generated narration, speculative TODOs and commented-out code. Comments that a tool parses as directives are code, not comments.
- Reject existing comments the change makes inaccurate.
- Require affected documentation to reflect the actual implementation and approved contracts. Reject misleading, obsolete and redundant documentation.

## 20. Technical debt

- Identify temporary implementations, workarounds and incomplete replacements. Reject unapproved debt introduced by the change.
- Reject obsolete compatibility paths without current consumers or requirements.
- Require explicitly accepted debt to have documented justification, scope and consequences.
- Distinguish pre-existing debt from debt introduced or worsened by the change. Do not expand correction scope without authorization.
