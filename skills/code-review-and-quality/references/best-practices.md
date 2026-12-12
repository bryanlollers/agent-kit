# Code Review and Quality Best Practices

Standards for assessing correctness, maintainability, simplicity and verification evidence during engineering review.

## 1. Review against the owner's standards

- Apply project, project-type and domain standards to every affected boundary. Verify that contracts agree across domains. Report missing standards that prevent a conformance verdict.
- Verify installed versions and configuration when framework behavior matters. Accept documented native behavior that satisfies the project's standards.
- Apply the same standards regardless of authorship.

## 2. Order and depth

Assess the following concerns in an order appropriate to the change; the list defines coverage, not a scripted sequence.

- **Correctness.** Trace approved behavior through success, failure, retries, concurrency and boundary cases.
- **Security and data integrity.** Check the reviewed change against established requirements for authorization, validation, ownership, transactions, secrets and destructive operations. Assess conformance to those requirements only. Standalone assessments of reachable security risks and security-specific verdicts are outside the review scope.
- **Contracts and consumers.** Check affected callers, responses, types, routes and documentation.
- **Scope.** Reject unrequested work and behavior changes hidden in refactoring. Check that superseded code was removed.
- **Design and necessity.** Check ownership, responsibilities, dependencies and added complexity.
- **Performance.** Check work per request, query patterns, bounds and pagination.
- **Readability and conventions.** Check naming, structure, comments and project style.

Match depth to risk. Fully trace migrations, authorization, money, concurrency and deletions. For a text change, inspect the text. Assess every applicable standard in scope and state what was examined.

Assess reviewability through cohesion, risk and the ability to trace affected behavior. Change size is a signal, not a mandatory threshold. Record size as a finding when it obscures defects or mixes outcomes.

## 3. Findings

- Establish why code is unnecessary from current source, approved requirements and project conventions.
- Report every confirmed in-scope violation regardless of severity. Identify existing violations as pre-existing unless the change worsens them. Keep confirmed findings distinct from inferred risks and observations.
- Treat unsupported style preferences as observations at most. Keep corrections within the authorized scope and disclose the consequences of approved exceptions.
- Require evidence for compliance. Passing tests supply behavioral evidence and the engineering review supplies its own verdict.
- Zero findings is valid when supported by coverage. Mention strengths only when they inform a decision.

## 6. Evidence

Distinguish confirmed findings, observations of uncertain impact, inferences, potential risks and unverified claims. Cite exact paths and symbols, with line ranges and revisions where available, and identify the actual supporting check when applicable. Label static evidence and runtime proof accurately. Do not invent defects, results, citations or coverage.

## 10. Reporting status

Report the review verdict and actual check results separately. Use Passed, Failed, Blocked, Not executed, Deferred or N/A for checks. Include coverage and reasons for outstanding checks. Scope completion to the review action.
