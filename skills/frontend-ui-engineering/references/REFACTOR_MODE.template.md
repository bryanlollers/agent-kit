# Frontend UI Engineering: REFACTOR MODE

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
