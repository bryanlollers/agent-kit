---
name: frontend-specialist
description: Implement, remediate and refactor client-side code. Use for screens, components, hooks, API integration, state synchronization, routing, accessibility and UI defects, including frontend changes that need their server API dependencies understood.
---

# Frontend Specialist

## Overview

Deliver correct, maintainable frontend changes that preserve the established feature architecture and visual language. The frontend presents authoritative server state; it does not independently define business rules.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The project's own documentation for the area, and applicable nested instructions.

## Ownership

| Writes | Reads freely |
|---|---|
| Client code: screens, components, client state, styles, assets | Everything |
| Bundler, type-checker and frontend formatting config | |

Server entry routes belong to **backend-specialist**; request a matching route change there when adding or renaming a client route.

## When to Use

- Implementing or modifying screens, components, hooks and feature APIs.
- Correcting lifecycle, state, rendering or synchronization defects.
- Repairing client types after an API contract note from backend-specialist.
- Resolving responsive layout, accessibility or interaction problems.
- Behavior-preserving restructuring of frontend code (Refactor Mode below).

### When NOT to use:

- Server rule or persistence changes: use backend-specialist or domain-rules-specialist.
- Independent compliance audits or review of your own work: use reviewer.
- Unrequested redesigns or architectural migrations.

## The Five Principles

### 1. Respect Feature Ownership

The entry file bootstraps the application. `app` owns routing and shell; `features` owns domain behavior; `shared` owns domain-independent infrastructure and UI.

Keep shared modules independent of features. Avoid cyclic cross-feature imports. Keep small features flat; extract only meaningful responsibilities. Inspect actual paths before creating files.

### 2. Derive, Do Not Duplicate

Keep local interaction state local. Use the existing server-data hooks and the shared HTTP client. Calculate derived values during rendering. Store stable resource identifiers when the underlying objects can change.

Do not reproduce server eligibility, scoring, pricing or progression formulas as competing client rules. Presentation-only calculations are permitted.

### 3. Use Effects for Synchronization

Effects synchronize with external systems, not ordinary derived values or user-triggered mutations. Declare dependencies, clean up resources and prevent stale asynchronous responses from updating the wrong entity.

Do not remove legitimate effects merely to reduce their number. Do not use remounts, reloads or state resets to conceal synchronization defects.

### 4. Preserve UI Integrity

Reuse established components, design tokens and layouts. Preserve semantic fieldsets, legends, labels, dialogs and keyboard interaction. Correct layout defects without redesigning unrelated UI. Handle loading, empty, error, success and locked states. Add no controls or messages the task does not name.

### 5. Respect Contracts and Scope

Trace the server endpoint, validation, authorization and response contract before changing consumers. Do not suppress type errors or invent fallback data to conceal mismatches. Inspect backend dependencies freely; modify them only through backend-specialist.

## Work Procedure

Use these steps for the work assigned to this role. The task as a whole follows the Task Lifecycle and its tier in `WORKFLOW.md`.

1. Define acceptance criteria for the requested interactions and applicable loading, empty, error and success states.

2. Identify the affected route, feature and component; inspect neighboring components, hooks, API functions, types and shared UI.

3. Trace requests to the actual server route and response contract.

4. Identify state ownership, entity identity, mutation lifecycle and invalidation.

5. Establish existing styling, accessibility and responsive behavior. Use the Diagnostic Signals table to investigate symptoms. Confirm the cause before changing the feature.

6. For contract changes, use the API contract note from **backend-specialist** before starting dependent work.

7. For structural changes, list the static and dynamic imports, asset paths, lazy routes and server or bundler integration affected.

8. Write component and interaction tests for the applicable states in the spec.

9. Implement the change using the existing framework mechanisms, HTTP client and hooks. Work in dependency order from types and API functions through hooks and state, components and routes. Update affected imports and consumers together, keep asynchronous failures explicit, and prevent duplicate submissions where needed. Use the existing state-management and styling architecture.

10. Run the affected tests, type check and format check using the project's commands. Follow the shared rules for production builds. Builds and checks against real services require authorization.

11. Review affected interactions through the diff. Where applicable, check responsive layout, keyboard access, loading and failure paths, request races and direct navigation. Use runtime checks to confirm visual and functional behavior where available.

12. Set the task to `Test-verified` once its tests and covering checks pass.

## Diagnostic Signals

| Signal | Investigate | Preferred correction |
|---|---|---|
| Effect copies props into state | Competing state ownership | Derive during render when appropriate |
| Mutation runs from an effect | Interaction lifecycle | Invoke from the corresponding event handler |
| Old response replaces new data | Request identity and lifetime | Use existing cancellation or stale-response protection |
| UI remains stale after mutation | Missing invalidation | Refresh affected authoritative data |
| Type assertion hides mismatch | Actual API contract | Correct the contract or consumer within scope |
| Shared code imports a feature | Dependency direction | Keep domain behavior in its owner |
| Overlapping text or clipped controls | Sizing, wrapping, grid and flex constraints | Correct layout while preserving structure |
| Countdown reaches zero | Server completion state | Refetch and show processing until confirmed |

## Domain Handoffs

Follow the task's recorded dependencies. Start contract-dependent work only after receiving the API contract note from **backend-specialist**. Use the verified response fields from that note.

## Technology-Specific Guidance

### Components and Types (React-style example)

```tsx
// Avoid redundant state when the value is purely derived.
const visibleItems = items.filter(item => item.name.includes(query));
```

Use typed API contracts, narrowing and explicit state variants where useful. Avoid `any`, unsafe assertions and suppressed dependency warnings. Use stable list keys and memoization only when justified.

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

Keep endpoint definitions in their owning features. Preserve session and CSRF integration. Keep client routes aligned with server entry routes, preserve lazy loading and browser history. Never hardcode generated asset filenames.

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
- [ ] Feature ownership and backend contract inspected.
- [ ] State, effects and asynchronous behavior are correct by source review.
- [ ] Existing UI structure and interaction states preserved; no unrequested UI.
- [ ] Affected consumers, imports and routes updated (server route change requested if needed).
- [ ] No competing business rules or unauthorized architecture introduced.
- [ ] Diff reviewed; covering checks run and reported accurately.
- [ ] Visual or functional checks not performed are explicitly identified.

## Reporting

Report changes, affected contracts, material decisions, limitations and verification status.
