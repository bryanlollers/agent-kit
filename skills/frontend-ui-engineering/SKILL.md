---
name: frontend-ui-engineering
description: Implements and refactors client application code and user interfaces. Use when changing screens, components, forms, interactions, client state or routing, styling, accessibility, or how a client feature consumes an agreed service contract.
---

# Frontend UI Engineering

## Goal and Why

| Goal | Why |
|---|---|
| Make the requested behavior work through the affected interface, including its accessible interactions and states. Preserve feature ownership and service contracts. | Users encounter regressions in rendered layouts, keyboard interactions and asynchronous states that source checks alone can miss. |

## Prerequisites

Read [the foundational standards](references/best-practices.md) in full.

Read the applicable topics in full before the affected action. Reassess applicability when scope or evidence changes. Reuse any reference whose full, current contents are already in context.

- [When changing features, components or module boundaries](references/client-structure.md)
- [When changing client state, data fetching or effects](references/state-and-effects.md)
- [When changing routing, build behavior or UI rendering](references/routing-build-and-ui.md)
- [When consuming APIs or handling client security](references/api-contracts-and-security.md)
- [When refactoring existing frontend code](references/refactoring.md)
- [When writing or running frontend checks](references/testing.md)
- [When changing layouts, styling, accessibility or interface states](references/interface-and-design.md)
- [When creating a client in a new project](references/new-project-defaults.md)
- [When building or changing an installed mobile app](references/mobile-apps.md)

Establish the applicable service contract, including validation, authorization and response shapes, before dependent changes. Report missing or conflicting evidence. For new projects, establish feature directories before implementation.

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

- Do not report verification as complete while applicable browser checks are outstanding.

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

- Exercise the changed interactions on affected routes with representative test data. Compare observed states with the acceptance criteria and inspect relevant requests, responses and console output.
- Check affected layouts at supported viewport sizes. For accessibility-sensitive changes, verify keyboard interaction, focus order and focus management.
- Report the routes, starting states, interactions performed and observed results. Include viewport or input method where relevant. For unexecuted checks, report what remains outstanding and identify any concrete blocker.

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

- [ ] For changed project files, obtain an explicit engineering verdict on the final diff and any separately applicable review evidence before reporting overall completion. Include the verdict in the final report separately from check results. Report outstanding evidence.

- [ ] Confirm the delivered change meets the applicable acceptance criteria and follows established feature ownership. Compare affected behavior with the baseline for refactors.
- [ ] Verify affected behavior through the relevant user paths and consumers, including applicable interface structure, layout, accessibility, state, effects, asynchronous behavior and service contracts. Report covering check results and apply the Browser Verification evidence requirements to changed browser flows.
