# Documentation and ADRs Best Practices

Standards for the project's user guides, developer references, README, changelog and architecture decision records.

## Navigation

| Read when | Sections |
|---|---|
| Any documentation task | [1. Accuracy](#1-accuracy), [2. Structure](#2-structure), [3. Writing](#3-writing), [4. Examples and visuals](#4-examples-and-visuals), [5. Maintenance](#5-maintenance) |
| The project keeps a changelog | [6. Changelog](#6-changelog) |
| The project documents an API or schema | [7. API and schema documentation](#7-api-and-schema-documentation) |
| Recording an architecture or design decision | [8. Architecture decision records](#8-architecture-decision-records) |

## 1. Accuracy

- Every number, limit, name, path, command and flow is checked against the current source before it is written, and quoted from code, not memory or older docs.
- Commands and code examples are copied from working usage and kept runnable: correct paths, flags, prerequisites and expected output. Mark anything illustrative as such.
- Dates are absolute ("since 2.3.0", "as of March 2026"), never "recently" or "new".
- Where docs and code disagree, report it; never pick one silently.
- Before concluding, verify the affected links, paths, examples, commands and claims from the reader's perspective.

## 2. Structure

- One topic per page or section; one fact in one place, linked from elsewhere. Don't copy tables or rules between documents, and don't restate governing rules in non-governing documents.
- Lead with what the reader needs most: what this is, then how to use it, then details and edge cases.
- Headings describe their content and stay stable; other documents and the application may link to them. When a rename is needed, update every link to it in the same change.
- Use relative links inside the repository; check that every link and anchor resolves.

## 3. Writing

- Plain, direct language in active voice. Short sentences; one idea per paragraph.
- Write for the named reader. User guides: what to do and why, without implementation detail. Developer references: exact paths, symbols, contracts and commands.
- Use the same term for the same thing everywhere, matching the names in code and UI. Define terms the reader may not know on first use.
- Steps are numbered, one action each, with the expected result where it helps.
- Use lists and tables for parallel items; prose for reasoning.

## 4. Examples and visuals

- Examples are minimal, complete and realistic, using placeholder data, never real customer data, credentials or internal hostnames.
- Prefer text and diagrams-as-code (for example Mermaid) that live with the docs and can be reviewed in a diff. Screenshots go stale: use them only where text can't show it, and update them with the UI.
- Images have alternative text; color is never the only way to convey meaning.

## 5. Maintenance

- Docs change in the same task as the behavior they describe, never later "when there's time".
- Remove documentation for removed features instead of marking it obsolete, unless users of older versions still need it; then label the version it applies to.
- Keep the README focused on what the project is, how to install and run it, and where to find more.
- To judge freshness, compare the document's claims with the current authoritative source, including relevant working-tree changes. Use history to locate changes when helpful. Report whether the claims are current, stale or unverified.

## 6. Changelog

- Follow the existing format; if there is none and the user asks for one, propose a common format (for example *Keep a Changelog* sections: Added, Changed, Deprecated, Removed, Fixed, Security).
- One entry per released version, with the version and release date; unreleased changes collected under an Unreleased heading until the release.
- Write for users of the project: what changed for them, breaking changes and required migration or deploy steps first. Link to issues or pull requests where the project does.
- Published entries are fixed; never rewrite past entries except to fix formatting with authorization.

## 7. API and schema documentation

- For each endpoint, document the method and path, purpose, authentication, request and response fields with types, status and error codes, idempotency, and an example request and response. Verify the details against the code.
- Schema docs: tables or collections, key fields, constraints and relationships, from the current migrations.
- Prefer documentation generated from a maintained specification, such as an OpenAPI file, where the project already generates it; edit the specification, not the output.

## 8. Architecture decision records

- Record a decision when it is costly to reverse or shapes later work: architecture and module boundaries, data models and storage, frameworks and major dependencies, cross-cutting patterns, and integration contracts.
- Follow the project's existing decision record convention for location, numbering and headings.
- Where none exists and the user asks for one, use `docs/adr/NNNN-short-title.md` with a four-digit sequence, and these headings: title, status, date, context, decision, alternatives considered with the reason each was rejected, and consequences.
- Write the context and consequences from evidence: the constraints, requirements and trade-offs that applied at the time. Keep one decision per record.
- Status moves from proposed to accepted, then to superseded or deprecated. Never delete or rewrite an accepted record; a new record supersedes it, and each links to the other.
- Reference the record from the documentation that describes the affected area, not from code.
