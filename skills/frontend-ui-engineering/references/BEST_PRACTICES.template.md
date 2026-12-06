# Frontend UI Engineering Best Practices

Engineering standards for client code: screens, components, client state, styling and client build configuration.

A UI component library published for other projects treats its public API as a contract: define it explicitly, version it semantically and deprecate before removing.

## Navigation

| Read when | Sections |
|---|---|
| Any frontend task | [1. Client design](#1-client-design), [2. Client conventions](#2-client-conventions), [7. Refactoring](#7-refactoring), [8. Testing](#8-testing) |
| Scaffolding or changing features, components, routes or navigation | [3. Client structure](#3-client-structure) |
| The affected client areas | [4. State and effects](#4-state-and-effects), [5. Routing, build and UI](#5-routing-build-and-ui), [6. API contracts and security](#6-api-contracts-and-security) |
| Changing layout, styling or interface states | [9. Interface and design](#9-interface-and-design) |
| Creating the client in a new project | [10. New-project defaults](#10-new-project-defaults) |
| Mobile apps | [A4. Mobile apps](#a4-mobile-apps) |

<a id="1-shared-principles"></a>

## 1. Client design

- Keep feature responsibilities separate. Use descriptive names, focused components and hooks, guard clauses and comments that explain constraints. Extract reusable behavior when its purpose and consumers are clear.
- Use one authoritative source for each value or contract. Fix defects at the affected state, event or contract boundary. Preserve error handling instead of hiding mismatches with exceptions or fallback values.

## 2. Client conventions

For unspecified or uncertain client behavior, check official framework or web platform documentation. Verify compatibility across the project's supported browsers when behavior depends on a browser API or CSS feature.

No new state-management, styling or data-fetching libraries without approval, except the new-project defaults in section 10. Focused components; no behavior-switching boolean props; rendering has no side effects.

Prefer composition over configuration. Let callers pass content and parts as children or named slots, and build variants from small parts that work together. When a component grows props that only pass content, toggle sections or pick one of several layouts, split it into parts that callers combine.

Use existing dependencies and framework APIs first. Explain the need for any new package and preserve the lockfile without unrelated upgrades. Follow project formatting and lint rules. Use named constants and closed types for component variants and states. Avoid needless casts, inheritance and deprecated APIs.

## 3. Client structure

Follow the project's directory conventions. In a new project, use the frontend stack's conventions, including route directories where they own feature code. Where the stack leaves structure open, use a bootstrap entry, `app` for routing and shell, `features/<domain>` for feature code, and `shared` for domain-independent code. A starter template's single entry or root component file is a bootstrap point, not a feature convention; keep feature code out of it.

- When the user leaves feature boundaries unspecified, infer them from the distinct responsibilities in the request and existing frontend code. Give each feature its own directory for its UI and logic, even when it contains a single file. Inventory, Shipping and Profit Reporting each own a directory even in a single-screen app where they share data.
- Keep tabs, filters and related views of the same workflow within its feature. Keep small features flat inside their own directories. No barrel files.
- Colocate everything that belongs to one component beside it: its styles, tests, stories, private hooks, helpers and types, named after the component. Give a component its own directory once it has private parts of its own. Move code to `shared` only when a second feature uses it.
- Features may import shared code. Shared code must stay independent of features, and features must stay independent of the app shell. Cross-feature imports are explicit and acyclic.
- All HTTP goes through one shared client (errors, idempotency keys, cancellation); endpoints live in the owning feature.

## 4. State and effects

- Focused components; reusable behavior in hooks or helpers; stable list keys.
- **State:** local interaction state in the component; server data through the project's data-fetching mechanism; derive values during render; store IDs, not entity objects.
- **Effects** only for syncing with external systems (requests, timers, subscriptions, browser APIs), with full dependencies, cleanup, and abort or ignore of stale responses. User actions go in event handlers.
- Handle loading, empty, error, success and locked states. Prevent duplicate submits. Refresh affected data after mutations.
- **Time:** countdowns come from server timestamps corrected by server time; show "processing" until the server confirms. Client timers never decide completion.
- Memoize only for measurable benefit.

## 5. Routing, build and UI

- Where client routes depend on server entry routes, keep them in sync. Remove retired paths entirely and migrate stored links to their replacements. Keep lazy chunks lazy.
- Use the bundler integration only: no hardcoded asset names, no editing build output.
- Reuse existing design tokens and component styles. Statically discoverable utility classes, explicit variant maps, minimal `!important`.
- Accessibility: semantic elements, buttons for actions and links for navigation, labels and fieldsets, keyboard and focus support, dialog focus management, state never shown by color alone.
- No overlapping or clipped text, horizontal overflow, or unrequested redesigns.
- Add no UI elements or functions (buttons, controls, panels, messages, interactions) that the task or an approved backlog item doesn't name. A fix that seems to need new UI is a scope expansion.

## 6. API contracts and security

- Use strict types for API contracts and domain shapes. Keep them aligned with verified server responses. No guessed fields, `any`-style escapes, unsafe assertions or suppressions to silence errors.
- Never copy server formulas, eligibility or pricing into the client; display the values the API returns. Presentation-only calculations are fine.
- Client guards and disabled controls are for usability, not security; the server stays authoritative.
- Keep the project's session and CSRF handling; never store secrets or tokens where scripts or other sites can read them unless the project's auth design says so.

## 7. Refactoring

Observable behavior here: rendered output, interactions, requests, state transitions, accessibility and layout. Moving state or effects can change timing, identity or request order; check them.

Separate behavior changes from refactors and obtain approval for changed behavior. For an approved replacement, update the owning feature and its consumers, remove obsolete routes and code, and preserve access to historical records. Add transitional adapters only when requested or required by the applicable project-type add-on.

## 8. Testing

Test rendered output, user interactions and requests, using the network as the mocked boundary. Use deterministic fixtures and a controlled clock. Cover loading, empty, error, success and locked states, duplicate submits, stale responses, and the behavior before, at and after countdown boundaries. Where practical, show a regression test failing before the fix.

---

## 9. Interface and design

- Use the project's design system, tokens and existing components before adding new styles or components. Keep spacing, type, color and motion consistent with them.
- Lay out for the supported screen sizes and input methods. Check the smallest and largest supported widths.
- Derive each layout from the users' tasks and data, not from a generic template. A CRM needs dense, scannable lists and a fast path from list to record. Avoid default layouts and decoration nobody asked for: marketing hero sections in an application, rows of metric cards with invented numbers, uniform card grids for data that belongs in a table, decorative gradients, glass effects, emoji used as icons, and placeholder copy.
- Give every data-driven view its loading, empty, error and partial states.
- Keep interface text consistent in tone and terms, and route it through the project's localization layer where one exists.
- Meet the project's accessibility level: semantic elements, labels, focus order, keyboard use and sufficient contrast. Where the project sets none, use WCAG 2.2 AA: contrast at least 4.5:1 for text and 3:1 for large text and interface controls, and pointer targets at least 24 by 24 CSS pixels or spaced apart.
- Check new screens with a keyboard-only pass: every action reachable, focus visible and in reading order, dialogs trapping and returning focus. Report anything not checked as untested, never as accessible.
- Fix accessibility with native elements first; add ARIA only where no native element fits.

## 10. New-project defaults

Use these when the request and the stack's own conventions leave a choice open. Record each default used as an assumption the user can change. They count as approved for a new project; any library beyond them needs approval under section 2.

| Concern | Default |
|---|---|
| Language and build | TypeScript in strict mode, with the stack's standard build tool, such as Vite for React |
| Structure | The layout in section 3: bootstrap entry, `app` shell, `features/<domain>`, `shared` |
| Routing | The stack's standard router, such as React Router, with one route module per feature |
| Server data | Calls through the shared HTTP client in section 3. For lists, caching or refetching, the stack's standard data-fetching library, such as TanStack Query |
| Client state | Component state first; a global store only for state several features share |
| Forms | Controlled forms that show the server's validation errors per field |
| Styling | The project's design system if one exists; otherwise CSS modules or the stack's standard utility CSS, with design tokens for color, spacing and type |
| Authentication | The server's session or token design. For a same-site SPA, cookie sessions with CSRF handled by the shared client; no tokens in browser storage |
| States | Loading, empty, error and success states for every data view (section 4) |
| Accessibility | WCAG 2.2 AA (section 9) |
| Tests | The stack's standard unit and component test runner, such as Vitest with Testing Library, with the network mocked at the HTTP boundary |
| Checks | Formatter, linter and type check wired into the project's commands and CI |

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
- **Store releases are slow and permanent.** Use feature flags and staged rollouts for risky changes because a shipped version can't be recalled.
- **Tests:** unit tests for logic, UI tests on the oldest and newest supported operating system versions and on small and large screens, and tests for offline, slow network and process-death recovery.

## API and Routing

Keep endpoint definitions in their owning features. Preserve session and CSRF integration. Align client routes with server entry routes where they depend on them. Preserve lazy loading and browser history. Never hardcode generated asset filenames.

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

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| The backend already validates it | The UI still needs accurate interaction states; server validation remains authoritative |
| A reload fixes stale data | Correct invalidation and synchronization |
| A cast makes the build pass | Establish the actual response contract |
| Removing the fieldset makes layout easier | Fix the layout without losing semantics |
| A new state library would simplify this | Use established mechanisms unless a new architecture is approved |
| A small extra button would help | Add only UI the task names |
| It is shorter, so it is better | Evaluate clarity and behavioral equivalence |

### Red Flags

- Effects with missing dependencies or no cleanup.
- Mutations triggered by rendering or unintended effect reruns.
- Duplicated server-owned rules or stale resource identity.
- Unrequested controls, visual redesign, missing labels or inaccessible controls.
- Type suppression, invented response fields or silent error handling.
- Unapproved dependencies or parallel API clients.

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
