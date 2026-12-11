# Code Review and Quality Best Practices

Standards for assessing correctness, maintainability, simplicity and verification evidence during engineering review.

## 1. Review against the owner's standards

- Apply project, project-type and domain standards to every affected boundary. Verify that contracts agree across domains. Report missing standards that prevent a conformance verdict.
- Verify installed versions and configuration when framework behavior matters. Accept documented native behavior that satisfies the project's standards.
- Apply the same standards regardless of authorship.

## 2. Order and depth

1. **Correctness.** Trace approved behavior through success, failure, retries, concurrency and boundary cases.
2. **Security and data integrity.** Check the reviewed change against established requirements for authorization, validation, ownership, transactions, secrets and destructive operations. Assess conformance to those requirements only. Standalone assessments of reachable security risks and security-specific verdicts are outside the review scope.
3. **Contracts and consumers.** Check affected callers, responses, types, routes and documentation.
4. **Scope.** Reject unrequested work and behavior changes hidden in refactoring. Check that superseded code was removed.
5. **Design and necessity.** Check ownership, responsibilities, dependencies and added complexity.
6. **Performance.** Check work per request, query patterns, bounds and pagination.
7. **Readability and conventions.** Check naming, structure, comments and project style.

Match depth to risk. Fully trace migrations, authorization, money, concurrency and deletions. For a text change, inspect the text. Assess every applicable standard in scope and state what was examined.

Use roughly 100 changed lines as a comfortably reviewable size, 300 as acceptable and 1,000 as a signal to split. Record size as a finding when it obscures defects or mixes outcomes.

## 3. Findings

- Establish why code is unnecessary from current source, approved requirements and project conventions.
- Report every confirmed in-scope violation regardless of severity. Identify existing violations as pre-existing unless the change worsens them. Keep confirmed findings distinct from inferred risks and observations.
- Treat unsupported style preferences as observations at most. Keep corrections within the authorized scope and disclose the consequences of approved exceptions.
- Require evidence for compliance. Passing tests supply behavioral evidence and the engineering review supplies its own verdict.
- Zero findings is valid when supported by coverage. Mention strengths only when they inform a decision.

## 4. Verification

- Identify the project checks, source revision or working tree tested, covered behavior and isolated environment. Use synthetic or test-generated data. Confirm that the environment sees current source, including when checks run from a container image.
- Record checks requiring live services or real data as outstanding. Treat live observations as release evidence.
- Where practical, require evidence that a new regression test fails without the fix. Assess available domain-specific verification evidence and report gaps that limit the verdict. Modification-based verification requires an authorized, isolated working copy.
- Report formatting violations and leave corrections to authorized work. Keep normal verification read-only.
- For failures, identify the failed expectation and trace it to implementation, test or environment. Report flaky results with evidence and preserve the failed results.

## 5. Tests under review

- Require an approved behavior change or demonstrated test defect for changed expectations. Reject weakened assertions, removed or skipped coverage and unsupported expectation changes.
- Flag broadened mocks, sleep-based timing where controlled time is available and tests that pass without the fix.
- Require evidence that tests cover each material acceptance criterion at the boundary appropriate to the contract and risk. Report concrete behavior and failure paths left unverified.
- Require assertions on observable behavior and contracts, failure messages that identify the affected behavior, and deterministic, isolated tests where applicable.
- Reject redundant coverage and unnecessary fixtures, mocks and test abstractions. Preserve distinct coverage and regression protection.
- A covering check that still passes when the condition under test is inverted exposes a missing case. If a read-only review cannot establish coverage from existing evidence, report the limitation and recommend a targeted probe when it would resolve the gap.

## 6. Evidence

Distinguish confirmed findings, observations of uncertain impact, inferences, potential risks and unverified claims. Cite exact paths and symbols, with line ranges and revisions where available, and identify the actual supporting check when applicable. Label static evidence and runtime proof accurately. Do not invent defects, results, citations or coverage.

## 7. Severity

| Severity | Impact |
|---|---|
| Critical | Credible severe breach, irreversible data loss or systemic integrity failure |
| High | Material correctness, security, authorization, architectural or business-rule violation |
| Medium | Bounded, demonstrated impact |
| Low | Minor, concrete violation |
| Observation | Improvement or open concern |

Report evidence confidence separately. File length and repetition counts alone do not establish severity.

## 8. Finding format

Include severity, location, evidence, the governing requirement, impact and a concrete corrective outcome that preserves approved behavior and contracts. Group occurrences only when the root cause and correction match. Link prior findings where relevant.

## 9. Finding follow-up

Identify each prior finding by location and cause. Cite current evidence showing whether it remains, was corrected or still needs verification. Preserve unresolved findings.

## 10. Reporting status

Report the review verdict and actual check results separately. Use Passed, Failed, Blocked, Not executed, Deferred or N/A for checks. Include coverage and reasons for outstanding checks. Scope completion to the review action.

## 11. Responsibility and coupling

- Give each responsibility, business rule and source of truth one authoritative owner. Keep business logic within established boundaries.
- Require coherent responsibilities at each code boundary. Reject unrelated functions grouped for convenience and generic utility collections that obscure ownership. Judge boundaries by responsibility.
- Require explicit, justified dependencies on established contracts. Reject dependence on internal details, undocumented side effects, initialization order or hidden shared state. Limit cross-module findings to dependencies and effects of the reviewed change within the authorized scope. Broader assessments of architectural coherence are outside that scope.

## 12. Simplicity

- Prefer the simplest implementation that satisfies approved behavior and constraints. Preserve necessary complexity and explicitly approved extensibility.
- Require demonstrated value for files, modules, configuration, feature flags, abstractions, wrappers, adapters, pass-through functions and other layers of indirection.
- Reject speculative behavior, extension points, placeholders, premature optimization, unnecessary branches or nesting, and avoidable intermediate transformations.

## 13. Duplication and redundancy

- Reject duplicated rules, validation, authoritative values and parallel implementations that can diverge. Flag redundant conditions and computations.
- Identify unused code, imports, dependencies, configuration and superseded implementations.
- Distinguish duplicated responsibility from coincidental similarity. Repeated syntax alone does not justify an abstraction.

## 14. Contracts, state and data integrity

- Verify approved requirements and acceptance criteria across affected consumers. Reject undocumented behavior changes, ambiguous returns and unsupported assumptions about callers, input or execution order.
- Require clear ownership of mutable state. Prefer deriving values over synchronizing copies of authoritative state.
- Require transaction and concurrency boundaries that prevent inconsistent partial updates. Preserve validation, authorization and integrity guarantees.

## 15. Error handling and defensive code

- Keep errors observable and actionable. Reject silent suppression, misleading success, fallbacks that conceal defects or invalid state, and exception handling without meaningful recovery.
- Reject guards for conditions excluded by established guarantees and repeated validation across boundaries with the same guarantee.
- Preserve safeguards for reachable failures, trust and ownership boundaries, security risks and data integrity.

## 16. Naming and readability

- Require clear names and consistent domain terminology across layers. Distinguish units, states and concepts where ambiguity affects correctness. Reject vague, misleading or needlessly abbreviated names.
- Reject hidden side effects, unnecessarily complicated expressions and unexplained constants with business or operational significance.
- Apply established formatting and project conventions.

## 17. Framework and dependency usage

- Require documented usage for the installed framework and library versions. Reject deprecated or unsupported APIs without approved justification.
- Prefer established framework and project capabilities over equivalent custom code. Require dependency value to justify maintenance cost.

## 18. Performance

Identify avoidable repeated queries, computations or transformations, unbounded work, N+1 access and uncontrolled concurrency. Require evidence for optimization. Reject performance changes that add unjustified complexity.

## 19. Comments and documentation

- Reject added code comments, including doc comments, generated narration, speculative TODOs and commented-out code. Tool-parsed directives are evaluated as code.
- Reject existing comments made inaccurate by the change. Require affected documentation to reflect current implementation and approved contracts. Reject misleading, obsolete or redundant documentation.

## 20. Technical debt

- Identify temporary implementations, workarounds and incomplete replacements. Reject new unapproved debt and obsolete compatibility paths without current consumers or requirements.
- Require documented justification, scope and consequences for explicitly accepted debt.
- Distinguish pre-existing debt from debt introduced or worsened by the change. Keep correction within authorized scope.
