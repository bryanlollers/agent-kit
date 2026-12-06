# Security and Hardening: WORKFLOW

## Work Procedure

1. Identify the assets, entry points and threats in scope.
2. Assess the audit scope or review the finished diff against its threat model for injection, access control, input validation, sensitive data exposure and least privilege.
3. For an implemented fix, review the affected paths and the current check evidence against Best Practices section 5. Record any remaining verification gap.
4. Record findings with evidence, severity and reachability. For a finding with an authorized correction, apply Backtracking in TASK_LIFECYCLE.md section 1. Carry the affected paths and the proof needed for review into the return stage. Apply AGENTS.md section 2 when a correction needs authorization.

## Completion Checklist

- [ ] Scope, assets and entry points recorded.
- [ ] Each finding has evidence, an affected asset and a severity.
- [ ] Each fix closes the weakness for every affected path.
- [ ] A test or check proves each fix and failed before it.
- [ ] No secret values, live systems or real data were touched.
- [ ] Actions needed outside the repository are reported.

## Finding Format

```text
Entry point: PATCH /api/v1/contacts/{id}
Input: an id belonging to another account
Weakness: the contact is loaded by id without owner scoping
Asset: other accounts' contacts
Proof: a feature test as account B updating account A's contact returns 200
Fix: load through the signed-in account; the same test now returns 404
```

## Reporting

Report the scope, each finding with its severity and status, the fixes and their proving checks, and anything the user must act on outside the repository.
