# Frontend UI Engineering: WORKFLOW

## Work Procedure

1. Trace the affected interaction and its state owner. If it consumes a service, check the agreed contract and any available covering evidence before wiring the screen. Match client types and the applicable loading, success and error states to the request, response and error cases. Resolve missing or conflicting evidence using TASK_LIFECYCLE.md section 1.
2. Write any tests needed to cover the change, then implement the change.
3. Run the covering checks. For a changed browser flow, use **Browser Verification** under the VERIFY duties and verification limits in TASK_LIFECYCLE.md section 1.
4. Resolve failures under TASK_LIFECYCLE.md section 1 and record the states observed, checks run and any remaining verification gap.

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Frontend diff matches the planned feature directories and ownership.
- [ ] Client types and interaction states match affected service contracts where applicable.
- [ ] State, effects and asynchronous behavior are correct by source review.
- [ ] Existing UI structure and interaction states preserved; no unrequested UI.
- [ ] Affected consumers, imports and routes updated (server route change requested if needed).
- [ ] No competing business rules or unauthorized architecture introduced.
- [ ] Covering checks run and reported accurately, with the diff ready for review.
- [ ] Applicable browser observations and unrun checks are recorded.
