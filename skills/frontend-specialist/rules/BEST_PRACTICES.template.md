# Frontend Best Practices

Engineering standards for client code: screens, components, client state, styling and client build configuration.

A UI component library published for other projects treats its public API as a contract: define it explicitly, version it semantically and deprecate before removing.

## Navigation

| Read when | Sections |
|---|---|
| Any frontend task | [1. Shared principles](#1-shared-principles), [2. Client conventions](#2-client-conventions), [7. Refactoring](#7-refactoring), [8. Testing](#8-testing) |
| The affected client areas | [3. Client structure](#3-client-structure), [4. State and effects](#4-state-and-effects), [5. Routing, build and UI](#5-routing-build-and-ui), [6. API contracts and security](#6-api-contracts-and-security) |
| Mobile apps | [A4. Mobile apps](#a4-mobile-apps) |

## 1. Shared principles

The shared principles for code apply in full: principles, dependencies and conventions, refactoring and testing. The sections below add what is specific to client code.

## 2. Client conventions

No new state-management, styling or data-fetching libraries without approval. Focused components; no behavior-switching boolean props; rendering has no side effects.

## 3. Client structure

Entry (bootstrap only); `app` (routing, shell, route guards, lazy chunks); `features/<domain>` (screens, components, hooks, API module, types); `shared` (API client, hooks, layouts, UI, utils), or the project's existing equivalent.

- Features may import `shared`; `shared` never imports features; nothing imports `app` except the entry. Cross-feature imports are explicit and acyclic.
- Extend an existing feature for related work. Stay flat until subfolders clearly help. No barrel files.
- All HTTP goes through one shared client (errors, idempotency keys, cancellation); endpoints live in the owning feature.

## 4. State and effects

- Focused components; reusable behavior in hooks or helpers; stable list keys.
- **State:** local interaction state in the component; server data through the project's data-fetching mechanism; derive values during render; store IDs, not entity objects.
- **Effects** only for syncing with external systems (requests, timers, subscriptions, browser APIs), with full dependencies, cleanup, and abort or ignore of stale responses. User actions go in event handlers.
- Handle loading, empty, error, success and locked states. Prevent duplicate submits. Refresh affected data after mutations.
- **Time:** countdowns come from server timestamps corrected by server time; show "processing" until the server confirms. Client timers never decide completion.
- Memoize only for measurable benefit.

## 5. Routing, build and UI

- Keep client routes in sync with the server entry routes (request route changes from backend-specialist). Retired paths are removed, with stored links rewritten by migration, not kept as redirects. Keep lazy chunks lazy.
- Use the bundler integration only: no hardcoded asset names, no editing build output.
- Reuse existing design tokens and component styles. Statically discoverable utility classes, explicit variant maps, minimal `!important`.
- Accessibility: semantic elements, buttons for actions and links for navigation, labels and fieldsets, keyboard and focus support, dialog focus management, state never shown by color alone.
- No overlapping or clipped text, horizontal overflow, or unrequested redesigns.
- Add no UI elements or functions (buttons, controls, panels, messages, interactions) that the task or an approved backlog item doesn't name. A fix that seems to need new UI is a scope expansion.

## 6. API contracts and security

- Strict types for API contracts and domain shapes, kept aligned with server responses; start from the backend's API contract note and never guess fields. No `any`-style escapes, unsafe assertions or suppressions to silence errors.
- Never copy server formulas, eligibility or pricing into the client; display the values the API returns. Presentation-only calculations are fine.
- Client guards and disabled controls are for usability, not security; the server stays authoritative.
- Keep the project's session and CSRF handling; never store secrets or tokens where scripts or other sites can read them unless the project's auth design says so.

## 7. Refactoring

Observable behavior here: rendered output, interactions, requests, state transitions, accessibility and layout. Moving state or effects can change timing, identity or request order; check them.

## 8. Testing

In addition to the shared testing principles: test the way a user meets the UI (rendered output, interactions, the requests made), with the network as the mocked boundary. Cover loading, empty, error, success and locked states, duplicate submits, stale responses, and countdowns the UI shows.

---

## Add-ons by project type

### A4. Mobile apps

Apps installed on phones and tablets, released through app stores.

- **Old versions stay in use:** users don't all update. Handle the server's minimum-supported-version signal and prompt for updates.
- **Offline and poor networks:** assume requests fail, stall or arrive out of order. Cache what users need, queue writes for retry with idempotency keys, show clear offline and retry states, and never lose user input.
- **Lifecycle:** the operating system can pause or kill the app at any time. Save state before backgrounding, restore it on return, and don't rely on in-memory state surviving.
- **Permissions:** request each permission only when its feature is used, explain why, and handle refusal gracefully.
- **Secure storage:** store tokens and secrets in the platform's secure storage (Keychain, Keystore), never in plain preferences or files; never embed server secrets in the app, since the binary can be inspected.
- **Performance and battery:** keep work off the main thread, avoid unnecessary background activity and polling, and size images for the device.
- **Platform conventions and accessibility:** follow each platform's navigation, gesture and design guidelines; support dynamic text sizes, screen readers and sufficient contrast (section 5).
- **Store releases are slow and permanent:** a shipped version can't be recalled. Use feature flags and staged rollouts for risky changes; a release follows the release-manager skill, and store submission needs explicit authorization.
- **Tests:** unit tests for logic, UI tests on the oldest and newest supported operating system versions and on small and large screens, and tests for offline, slow network and process-death recovery.
