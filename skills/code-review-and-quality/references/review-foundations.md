# Code Review And Quality — review foundations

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
