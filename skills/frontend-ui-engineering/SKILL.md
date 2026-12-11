---
name: frontend-ui-engineering
description: Implements, corrects and refactors client application code and interfaces. Use when changing screens, components, forms, client state, routing, styling, accessibility or client behavior.
---

# Frontend UI Engineering

## Overview

Deliver maintainable client code and accessible interfaces that preserve feature ownership, visual integrity and service contracts.

## Prerequisites

- Read applicable guidance from `references/BEST_PRACTICES.md`.

## When to Use

- Implementing or changing client application code.
- Creating or correcting screens, components, interactions or interface states.
- Consuming an agreed service contract.
- Refactoring client code.

### When Not to Use

- Changing shared API contracts or third-party integrations.
- Changing server-side or client-server shared code.
- Delivering maintained tests or fixtures as a standalone result.

## Ownership

- Browser verification of changed client interactions and interface states.

## Constraints

- Do not conclude work on a changed browser flow until applicable browser checks have current results or a concrete blocker is recorded with the checks still outstanding.

## Process

1. Inspect affected features, components, interactions, dependencies and state ownership.
2. Confirm applicable service contracts, including validation, authorization and response shapes. Report missing or conflicting evidence.
3. Identify affected files and consumers. For new projects, establish feature directories before writing code.
4. For refactoring, establish the behavioral baseline using **Refactor Mode**.
5. Write covering tests where needed, then implement the change according to Best Practices.
6. Run covering checks and apply **Browser Verification** for changed browser flows.
7. Correct supported in-scope defects and rerun affected checks.
8. Complete **Verification** and report changes, observed behavior, actual results and remaining gaps.

## Diagnostic Signals

| Signal | Investigate |
|---|---|
| Derived values stored in state | Competing state ownership |
| Mutation triggered by an effect | Interaction lifecycle |
| Old response replaces new data | Request identity and lifetime |
| Stale UI after mutation | Data invalidation |
| Type assertion hides mismatch | Service contract |
| Shared code imports a feature | Dependency direction |
| Multiple features share one owner | Feature boundaries |
| Overlapping text or clipped controls | Sizing, wrapping and layout constraints |
| Countdown reaches zero | Authoritative completion state |

## Browser Verification

Use the project's available browser tools in an isolated local environment.

1. Open the affected route with representative test data.
2. Perform the changed interaction and compare the resulting state with acceptance criteria.
3. Inspect relevant requests, responses and console output.
4. Check affected layouts at supported viewport sizes.
5. For accessibility-sensitive changes, verify keyboard interaction, focus order and focus management.
6. Record the route, starting state, actions and observed results. Report unexecuted checks as outstanding.

## Refactor Mode

- Establish rendered output, interactions, requests, state transitions, accessibility and layout before editing.
- Trace consumers, dynamic imports and lazy routes before removing code.
- Preserve component contracts, synchronization, request order and navigation behavior.
- Compare the resulting behavior against the baseline.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The backend already validates it | The interface still needs accurate interaction states |
| A reload fixes stale data | Correct invalidation and synchronization |
| A cast makes the build pass | Establish the actual service contract |
| Removing semantic markup makes layout easier | Correct the layout without losing semantics |
| A new library would simplify this | Use established mechanisms |
| An extra control would help | Stay within approved UI scope |
| Shorter code is better | Preserve clarity and behavior |

## Red Flags

- Competing state ownership or duplicated server rules.
- Effects with missing dependencies or cleanup.
- Mutations triggered by rendering or unintended effect reruns.
- Stale responses updating the wrong resource.
- Overlapping content, clipped controls or inaccessible interactions.
- Unrequested controls or visual redesigns.
- Type suppression, invented response fields or silent failures.
- Unapproved dependencies or parallel API clients.

## Verification

- [ ] Diff follows established feature ownership.
- [ ] Affected service contracts and consumers are aligned.
- [ ] State, effects and asynchronous behavior are verified.
- [ ] Interface structure, layout and accessibility meet requirements.
- [ ] Refactored behavior matches the established baseline.
- [ ] Covering checks are executed and results recorded.
- [ ] Applicable browser observations and outstanding checks are recorded.
