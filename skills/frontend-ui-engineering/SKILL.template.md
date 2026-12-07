---
name: frontend-ui-engineering
description: Implement, correct and refactor application code that runs only in the client or the interface it presents, including screens, components, forms, client state, routing, layout, styling, accessibility and interface states.
---

# Frontend UI Engineering

## Overview

Deliver correct, maintainable client code and a consistent, accessible interface that preserve the established feature architecture and visual language. The client presents authoritative server state; it does not define business rules.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The project's own documentation for the area, and applicable nested instructions.

## When to Use

- The action changes application code that runs only in the client or the interface it presents.
- The change affects screens, components, forms, client state or routing, layout, styling, accessibility, interface text or interface states.
- The client needs to consume an agreed service contract, or a failure has a supported cause in client application code.

### When Not to Use

- The action changes a shared API contract or implements or changes a third-party integration, including provider clients and webhook adapters.

- The action changes application code that runs outside the client. This includes code shared by the client and server.
- The action delivers a maintained test or fixture as a standalone result.

## Work Procedure

1. Trace the affected interaction and its state owner. If it consumes a service, check the agreed contract and any available covering evidence before wiring the screen. Match client types and the applicable loading, success and error states to the request, response and error cases. Resolve missing or conflicting evidence using WORKFLOW.md section 1.
2. Write any tests needed to cover the change, then implement the change.
3. Run the covering checks. For a changed browser flow, use **Browser Verification** under the VERIFY duties and verification limits in WORKFLOW.md section 1.
4. Resolve failures under WORKFLOW.md section 1 and record the states observed, checks run and any remaining verification gap.

## The Five Principles

### 1. Respect Feature Ownership

Use the client structure in Frontend Best Practices. Keep bootstrap and shell responsibilities distinct from feature behavior and domain-independent infrastructure and UI.

Before creating client files in a new project, list the features the request implies and the directory each one owns. Compare the list with the planned layout and add any missing feature directory before writing code. A request described as simple or small still gets one directory per feature.

Keep shared modules independent of features. Avoid cyclic cross-feature imports. Keep small features flat inside their own directories; extract only meaningful responsibilities. Inspect actual paths before creating files.

### 2. Derive, Do Not Duplicate

Keep local interaction state local. Use the existing server-data hooks and the shared HTTP client. Calculate derived values during rendering. Store stable resource identifiers when the underlying objects can change.

Do not reproduce server eligibility, scoring, pricing or progression formulas as competing client rules. Presentation-only calculations are permitted.

### 3. Use Effects for Synchronization

Effects synchronize with external systems, not ordinary derived values or user-triggered mutations. Declare dependencies, clean up resources and prevent stale asynchronous responses from updating the wrong entity.

Do not remove legitimate effects merely to reduce their number. Do not use remounts, reloads or state resets to conceal synchronization defects.

### 4. Preserve UI Integrity

Reuse established components, design tokens and layouts. Preserve semantic fieldsets, legends, labels, dialogs and keyboard interaction. Correct layout defects without redesigning unrelated UI. Handle loading, empty, error, success and locked states. Add no controls or messages the task does not name.

### 5. Respect Contracts and Scope

Before changing a service consumer, trace its validation, authorization and response contract. Do not suppress type errors or invent fallback data to conceal mismatches. Inspect backend dependencies as needed to verify the client contract.

## Diagnostic Signals

| Signal | Investigate | Preferred correction |
|---|---|---|
| Effect copies props into state | Competing state ownership | Derive during render when appropriate |
| Mutation runs from an effect | Interaction lifecycle | Invoke from the corresponding event handler |
| Old response replaces new data | Request identity and lifetime | Use existing cancellation or stale-response protection |
| UI remains stale after mutation | Missing invalidation | Refresh affected authoritative data |
| Type assertion hides mismatch | Actual API contract | Correct the contract or consumer within scope |
| Shared code imports a feature | Dependency direction | Keep domain behavior in its owner |
| One file or directory owns several distinct features | Feature responsibilities and directory ownership | Give each feature's UI and logic its own directory |
| Overlapping text or clipped controls | Sizing, wrapping, grid and flex constraints | Correct layout while preserving structure |
| Countdown reaches zero | Server completion state | Refetch and show processing until confirmed |

## Technology-Specific Guidance

### Components and Types (React-style example)

```tsx
// Avoid redundant state when the value is purely derived.
const visibleItems = items.filter(item => item.name.includes(query));
```

Use typed API contracts, narrowing and explicit state variants where useful. Avoid `any`, unsafe assertions and suppressed dependency warnings. Use stable list keys and memoization only when justified.

### Component Patterns (React-style example)

```tsx
// Avoid: configuration props that pass content and toggle sections.
<Card title="Acme" subtitle="Customer" showFooter footerAction="edit" icon="building" />

// Prefer: parts that callers combine.
<Card>
  <Card.Header>
    <BuildingIcon />
    <Card.Title>Acme</Card.Title>
  </Card.Header>
  <Card.Body>{summary}</Card.Body>
  <Card.Footer>
    <Button onClick={onEdit}>Edit</Button>
  </Card.Footer>
</Card>
```

Keep shared state between parts inside the parent component. Callers choose which parts appear and in what order, so new uses need no new props.

### File Structure (illustrative)

```text
src/components/
  ContactList/
    ContactList.tsx   # component implementation
    ContactList.test.tsx
    contactsApi.ts
    contactTypes.ts
    ContactForm/
      ContactForm.tsx
      ContactForm.test.tsx
      useContactForm.ts
      contactFormSchema.ts
  contactsApi.ts
  contactTypes.ts
```

A single-file component stays flat beside its test and styles. `ContactForm` has private parts, so it gets a directory. Deleting a component removes everything that belongs to it.

### Layout

Start from the screen's main task. A contact list is a sortable table with search and a link to each record, not a grid of cards; a record view puts its fields and recent activity first. Add summary metrics only when the request names them and the API supplies them.

### Styling

```tsx
// Illustrative: allow a flex child to shrink and truncate.
<div className="flex min-w-0 items-center gap-2">
  <span className="min-w-0 flex-1 truncate">{name}</span>
  <span className="shrink-0">{label}</span>
</div>
```

Use existing component styles; truncation is appropriate only where the full value remains accessible when needed. Keep utility classes statically discoverable. Preserve fieldsets and other meaningful markup.

## API and Routing

Keep endpoint definitions in their owning features. Preserve session and CSRF integration. Align client routes with server entry routes where they depend on them. Preserve lazy loading and browser history. Never hardcode generated asset filenames.

## Browser Verification

Use the project's available browser tools and isolated local environment. Open the affected route with representative test data, perform the changed interaction, and compare the resulting screen and state with the acceptance criteria. Inspect the request and response when the flow calls a service, and the browser console when an error or warning is relevant.

For accessibility-sensitive changes, complete the interaction with a keyboard and check tab order, visible focus and where focus moves after the action. Record the route, starting state, action and observed results, including any relevant network or console evidence. If a required browser check cannot run, record its actual status and reason under WORKFLOW.md section 1.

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

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The backend already validates it | The UI still needs accurate interaction states; server validation remains authoritative |
| A reload fixes stale data | Correct invalidation and synchronization |
| A cast makes the build pass | Establish the actual response contract |
| Removing the fieldset makes layout easier | Fix the layout without losing semantics |
| A new state library would simplify this | Use established mechanisms unless a new architecture is approved |
| A small extra button would help | Add only UI the task names |
| It is shorter, so it is better | Evaluate clarity and behavioral equivalence |

## Red Flags

- Effects with missing dependencies or no cleanup.
- Mutations triggered by rendering or unintended effect reruns.
- Duplicated server-owned rules or stale resource identity.
- Unrequested controls, visual redesign, missing labels or inaccessible controls.
- Type suppression, invented response fields or silent error handling.
- Unapproved dependencies or parallel API clients.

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

## Reporting

For the final report, record changes, affected contracts, material decisions, limitations and verification status.
