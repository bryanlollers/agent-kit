# Review and Verification Best Practices

Standards for reviewing changes and running authorized checks.

Every skill uses sections 6-10 as the source for shared scales, formats and status terms.

## Navigation

| Read when | Sections |
|---|---|
| Reviewing a change | [1. Review against the owner's standards](#1-review-against-the-owners-standards), [2. Order and depth](#2-order-and-depth), [3. Findings](#3-findings) |
| Running or confirming authorized checks | [4. Verification](#4-verification) |
| Reviewing tests | [5. Tests under review](#5-tests-under-review) |
| Labeling evidence or severity | [6. Evidence](#6-evidence), [7. Severity](#7-severity) |
| Recording findings | [8. Finding format](#8-finding-format) |
| Updating a task or finding | [9. Task and finding status](#9-task-and-finding-status) |
| Reporting results | [10. Reporting status](#10-reporting-status) |

## 1. Review against the owner's standards

- Review each change against the rules of the skill that owns it, including every add-on that matches the project, plus the shared principles for any code change. Cite the rule (file and section) in each finding.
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

- One finding per root cause, with location, the rule broken, evidence and a concrete correction (section 8).
- Severity follows impact (section 7). Style preferences the project's conventions don't require are Observations at most, or left out.
- Separate introduced defects from pre-existing issues, and confirmed problems from inferred risks.
- Say what is good only where it informs a decision (for example, a risky area that was handled correctly).

## 4. Verification

Run checks without asking: the checks covering a change after each task, and the full suite and build when AGENTS.md section 5 calls for them; builds against real services and anything touching real data only when authorized. Always against isolated test environments, never real data.

- Use the project's existing commands for tests, formatting, type checks and production builds. Filter to affected tests first, then widen.
- Make sure the environment runs the current source; a container built from an image may not see working-tree changes.
- Show that a new regression test fails without the fix where practical.
- Report formatting problems; don't auto-fix them unless authorized.
- A failure is examined before anything else: implementation, test or environment? Return it to the owner; don't fix it here.
- Flaky results are reported as flaky with the evidence, not rerun until green.

## 5. Tests under review

- A changed expectation needs a reason: an approved behavior change or a demonstrated test defect.
- Look for weakened assertions, removed or skipped tests, broadened mocks, sleeps instead of controlled time, and tests that would pass without the fix.
- New behavior has tests at the level the owning skill's rules ask for (unit, integration, UI).

## 6. Evidence

Confirmed (sufficient evidence); Observed (seen in source; impact uncertain); Inferred (reasoned, not confirmed); Potential risk (plausible failure path needing investigation); Unverified (insufficient evidence).

Never present inference as confirmation, or source reading as runtime proof.

## 7. Severity

Critical (credible severe breach, irreversible data loss, systemic integrity failure); High (material correctness, security, authorization, architectural or business-rule violation); Medium (bounded issue with demonstrated impact); Low (minor concrete violation); Observation (improvement or open concern; not a violation).

Severity reflects impact and exposure, not size or style. State evidence separately.

## 8. Finding format

```text
ID:                   <PREFIX>-NNN (e.g. TASK-NNN backlog, REVIEW-NNN review)
Severity / Evidence:  section 7 / section 6
Location:             path:lines - symbol
Rule:                 document and section, or approved behavior
Evidence:             what the source shows
Impact:               concrete consequence
Recommendation:       corrective outcome and owning skill
Status:               section 9
```

IDs are stable. Merge findings only on a shared root cause and fix, keeping merged IDs as references.

## 9. Task and finding status

`Pending`; `In progress`; `Blocked`; `Statically remediated`; `Test-verified` (its task tests and covering checks pass); `Deferred (user-approved)`; `Invalidated`

A task is complete only when its entry is removed from the backlog; `Test-verified` alone is not complete.

## 10. Reporting status

- Verification: Passed; Failed; Blocked; Not executed; Deferred; N/A
- Completion: Analysis complete; Implementation complete (only after the task tests pass, or with the reason they couldn't run); Review complete; Functionally verified; Awaiting approval; Complete
