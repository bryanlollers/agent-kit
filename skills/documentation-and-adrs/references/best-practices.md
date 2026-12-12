# Documentation and ADRs Best Practices

Document current behavior and established decisions for the intended audience. API documentation reflects the agreed contract. Requirements discovery, source comments, release operations and changes to the implementation remain separate work.

## 1. Accuracy

- Ground every number, limit, name, path, command and flow in current authoritative evidence. Preserve exact identifiers and distinguish verified facts from illustrative material.
- Commands and code examples are copied from working usage and kept runnable: correct paths, flags, prerequisites and expected output. Mark anything illustrative as such.
- Dates are absolute ("since 2.3.0", "as of March 2026"), never "recently" or "new".
- Where docs and code disagree, report it; never pick one silently.
- Before concluding, verify the affected links, paths, examples, commands and claims from the reader's perspective.

## 2. Structure

- One topic per page or section; one fact in one place, linked from elsewhere. Don't copy tables or rules between documents, and don't restate governing rules in non-governing documents.
- Prioritize the reader's information needs. A typical user guide introduces the subject, usage, details and edge cases; adapt the structure to the audience.
- Headings describe their content and stay stable; other documents and the application may link to them. When a rename is needed, update every link to it in the same change.
- Use relative links inside the repository; check that every link and anchor resolves.

## 3. Writing

Write for the named reader.

| Document | What the reader needs |
|---|---|
| User guide | What to do and why. Keep the detail at the level of the user's task. |
| Developer reference | Exact paths, symbols, contracts and commands. |

- Use plain language and active voice. Keep sentences short and limit each paragraph to one idea.
- Use the same term for the same thing everywhere, matching the names in code and UI. Define terms the reader may not know on first use.
- Use numbered steps for genuinely sequential procedures, with one action per step and expected results where useful.
- Use lists and tables for parallel items; prose for reasoning.

## 4. Examples and visuals

- Examples are minimal, complete and realistic, using placeholder data, never real customer data, credentials or internal hostnames.
- Prefer text and diagrams-as-code (for example Mermaid) that live with the docs and can be reviewed in a diff. Screenshots go stale: use them only where text can't show it, and update them with the UI.
- Images have alternative text; color is never the only way to convey meaning.

## 5. Maintenance

- Updated behavior requires matching documentation in the same task when existing docs cover that behavior.
- Remove documentation for removed features instead of marking it obsolete, unless users of older versions still need it; then label the version it applies to.
- Keep the README focused on what the project is, how to install and run it, and where to find more.
- To judge freshness, compare the document's claims with the current authoritative source, including relevant working-tree changes. Use history to locate changes when helpful. Report whether the claims are current, stale or unverified.

## 6. Changelog

- Follow the existing format; if there is none and the user asks for one, propose a common format (for example *Keep a Changelog* sections: Added, Changed, Deprecated, Removed, Fixed, Security).
- One entry per released version, with the version and release date; unreleased changes collected under an Unreleased heading until the release.
- Write for users of the project: what changed for them, breaking changes and required migration or deploy steps first. Link to issues or pull requests where the project does.
- Published entries are fixed; never rewrite past entries except to fix formatting with authorization.

## 7. API and schema documentation

- For each endpoint, document the method and path, purpose, authentication, request and response fields with types, status and error codes, idempotency, and an example request and response consistent with the implementation.
- Schema docs: tables or collections, key fields, constraints and relationships, from the current migrations.
- Prefer documentation generated from a maintained specification, such as an OpenAPI file, where the project already generates it; Update the maintained documentation source. Changes to the agreed wire contract are separate work.

## 8. Architecture decision records

- Record a decision when it is costly to reverse or shapes later work: architecture and module boundaries, data models and storage, frameworks and major dependencies, cross-cutting patterns, and integration contracts.
- Follow the project's existing decision record convention for location, numbering and headings.
- Where none exists and the user asks for one, use `docs/adr/NNNN-short-title.md` with a four-digit sequence, and these headings: title, status, date, context, decision, alternatives considered with the reason each was rejected, and consequences.
- Write the context and consequences from evidence: the constraints, requirements and trade-offs that applied at the time. Keep one decision per record.
- Status moves from proposed to accepted, then to superseded or deprecated. Never delete or rewrite an accepted record; a new record supersedes it, and each links to the other.
- Reference the record from the documentation that describes the affected area, not from code.
