# Review and Verification Best Practices

Standards for reviewing changes and running authorized checks. Read with [SKILL.md](../SKILL.md). Rules and authorization: AGENTS.md. Process, evidence and severity scales: WORKFLOW.md.

All sections apply; section 4 when verification is authorized.

## 1. Review against the owner's standards

- Review each change against the rules of the skill that owns it: `domain-rules-specialist/rules`, `backend-specialist/rules`, `frontend-specialist/rules`, `docs-specialist/rules` or `release-manager/rules`, including every add-on that matches the project, plus `.agents/rules/PRINCIPLES.md` for any code change. Cite the rule (file and section) in each finding.
- A cross-domain change is reviewed against every owning skill's rules, and at the boundaries between them (contract notes, handoffs).
- Existing code that breaks a rule is not a precedent, and not a finding against this change unless the change makes it worse; record it as pre-existing.

## 2. Order and depth

Review in this order, and don't let later items crowd out earlier ones:

1. **Correctness:** does it do what was asked, for every path (success, failure, retry, concurrency, boundaries)?
2. **Security and data integrity:** authorization, validation, ownership, transactions, secrets, destructive operations.
3. **Contracts and consumers:** every caller, response, type, route and document affected is updated.
4. **Scope:** nothing unrequested; no behavior change hidden in a refactor; superseded code removed.
5. **Design:** ownership, single source of truth, no parallel implementations or speculative abstractions.
6. **Readability and conventions:** naming, structure, the project's style.

Match depth to risk: migrations, authorization, money, concurrency and deletions get a full trace; a text change gets a read. State what was examined.

## 3. Findings

- One finding per root cause, with location, the rule broken, evidence and a concrete correction (WORKFLOW.md section 5).
- Severity follows impact (WORKFLOW.md section 4). Style preferences the project's conventions don't require are Observations at most, or left out.
- Separate introduced defects from pre-existing issues, and confirmed problems from inferred risks.
- Say what is good only where it informs a decision (for example, a risky area that was handled correctly).

## 4. Verification

Run checks as AGENTS.md section 9 allows: the checks covering a change after each task without asking; the full suite, builds against real services and anything touching real data only when authorized. Always against isolated test environments, never real data.

- Use the project's existing commands for tests, formatting, type checks and production builds (PROJECT.md). Filter to affected tests first, then widen.
- Make sure the environment runs the current source; a container built from an image may not see working-tree changes.
- Show that a new regression test fails without the fix where practical.
- Report formatting problems; don't auto-fix them unless authorized.
- A failure is examined before anything else: implementation, test or environment? Return it to the owner; don't fix it here.
- Flaky results are reported as flaky with the evidence, not rerun until green.

## 5. Tests under review

- A changed expectation needs a reason: an approved behavior change or a demonstrated test defect.
- Look for weakened assertions, removed or skipped tests, broadened mocks, sleeps instead of controlled time, and tests that would pass without the fix.
- New behavior has tests at the level the owning skill's rules ask for (unit, integration, UI).
