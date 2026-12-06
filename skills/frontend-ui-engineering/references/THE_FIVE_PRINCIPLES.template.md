# Frontend UI Engineering: THE FIVE PRINCIPLES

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
