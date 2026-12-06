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

## Browser Verification

Use the project's available browser tools and isolated local environment. Open the affected route with representative test data, perform the changed interaction, and compare the resulting screen and state with the acceptance criteria. Inspect the request and response when the flow calls a service, and the browser console when an error or warning is relevant.

For accessibility-sensitive changes, complete the interaction with a keyboard and check tab order, visible focus and where focus moves after the action. Record the route, starting state, action and observed results, including any relevant network or console evidence. If a required browser check cannot run, record its actual status and reason under TASK_LIFECYCLE.md section 1.

## Refactor Mode

Use when the task is classified as a refactor: change structure, not approved behavior. If a correction changes behavior, classify and authorize it separately; never hide it inside a refactor.

- Establish the behavioral contract first: rendered output, interactions, requests, state transitions, accessibility and layout.
- Understand before removing. An apparently unused component or export is a candidate for investigation; check dynamic imports and lazy routes.
- Consolidate responsibilities, not similar markup. Extract a component only for a shared visual and interaction contract.

| Area | Refactoring standard |
|---|---|
| Components | Extract coherent presentation or interaction responsibilities |
| Hooks | Reuse meaningful behavior without changing lifecycle semantics |
| State | Remove redundant derived state only after checking synchronization and identity |
| Effects | Preserve legitimate synchronization, dependencies and cleanup |
| API integration | Reuse shared transport and feature-owned endpoints |
| Types | Clarify contracts without unsafe assertions or error suppression |
| Routing | Preserve direct navigation, redirects, history and lazy loading |
| Markup / styles | Preserve visual layout, semantic structure and accessibility |

## Reporting

For the final report, record changes, affected contracts, material decisions, limitations and verification status.
