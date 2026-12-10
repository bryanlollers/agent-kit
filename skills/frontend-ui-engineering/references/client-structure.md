# Frontend Ui Engineering — client structure

## 3. Client structure

Follow the project's directory conventions. In a new project, use the frontend stack's conventions, including route directories where they own feature code. Where the stack leaves structure open, use a bootstrap entry, `app` for routing and shell, `features/<domain>` for feature code, and `shared` for domain-independent code. A starter template's single entry or root component file is a bootstrap point, not a feature convention; keep feature code out of it.

- When the user leaves feature boundaries unspecified, infer them from the distinct responsibilities in the request and existing frontend code. Give each feature its own directory for its UI and logic, even when it contains a single file. Inventory, Shipping and Profit Reporting each own a directory even in a single-screen app where they share data.
- Keep tabs, filters and related views of the same workflow within its feature. Keep small features flat inside their own directories. No barrel files.
- Colocate everything that belongs to one component beside it: its styles, tests, stories, private hooks, helpers and types, named after the component. Give a component its own directory once it has private parts of its own. Move code to `shared` only when a second feature uses it.
- Features may import shared code. Shared code must stay independent of features, and features must stay independent of the app shell. Cross-feature imports are explicit and acyclic.
- All HTTP goes through one shared client (errors, idempotency keys, cancellation); endpoints live in the owning feature.
