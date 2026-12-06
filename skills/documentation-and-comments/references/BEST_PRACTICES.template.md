# Documentation and Comments Best Practices

Standards for the project's user guides, developer references, README, changelog and code comments.

## Navigation

| Read when | Sections |
|---|---|
| Any documentation task | [1. Accuracy](#1-accuracy), [2. Structure](#2-structure), [3. Writing](#3-writing), [4. Examples and visuals](#4-examples-and-visuals), [5. Maintenance](#5-maintenance) |
| The project keeps a changelog | [6. Changelog](#6-changelog) |
| The project documents an API or schema | [7. API and schema documentation](#7-api-and-schema-documentation) |
| Writing doc comments or code comments | [8. Code comments](#8-code-comments) |
| Recording an architecture or design decision | [9. Decision records](#9-decision-records) |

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
- To judge whether a document is stale, compare the last commit that changed it with the last commit that changed the code it describes. Report the result as current, stale or can't tell; never call a document current without that evidence.

## 6. Changelog

- Follow the existing format; if there is none and the user asks for one, propose a common format (for example *Keep a Changelog* sections: Added, Changed, Deprecated, Removed, Fixed, Security).
- One entry per released version, with the version and release date; unreleased changes collected under an Unreleased heading until the release.
- Write for users of the project: what changed for them, breaking changes and required migration or deploy steps first. Link to issues or pull requests where the project does.
- Published entries are fixed; never rewrite past entries except to fix formatting with authorization.

## 7. API and schema documentation

- For each endpoint, document the method and path, purpose, authentication, request and response fields with types, status and error codes, idempotency, and an example request and response. Verify the details against the code.
- Schema docs: tables or collections, key fields, constraints and relationships, from the current migrations.
- Prefer documentation generated from the source (OpenAPI, docstrings) where the project already generates it; edit the source, not the output.

## 8. Code comments

- Explain why the code does something, its constraints and its non-obvious decisions. Don't restate what the code says.
- Write doc comments in the language's standard format, such as JSDoc, docstrings or PHPDoc. Describe the purpose, parameters, return value, errors and side effects of public symbols.
- Keep type annotations in doc comments consistent with the code. Where the build checks them, the change also needs the code's checks to pass.
- Update or remove comments that no longer match the code. A wrong comment is worse than none.
- Never leave commented-out code or comments that hold secrets, personal data or task chatter.

## 9. Decision records

- Follow the project's existing decision record convention for location, numbering and headings.
- Where none exists and the user asks for one, use: title, status, date, context, decision, alternatives considered with the reason each was rejected, and consequences.
- Status moves from proposed to accepted, then to superseded or deprecated. Never delete or rewrite an accepted record; a new record supersedes it and links back.
- Point code comments at the record when the code follows a non-obvious decision.

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| I remember how this works | Memory drifts from code; verify against source |
| A new page is cleaner than editing the old one | Two pages on one fact diverge |
| The comment explains what the code does | Comments explain why; the code already says what |
| Small changelog fixes to old entries are harmless | Published history is fixed |

### Red Flags

- Numbers in docs that cannot be traced to a source file.
- References to documents that do not exist.
- Governing files edited without authorization.
- Renamed headings that break anchors or cross-links.
- Rewritten published changelog entries.

## The Five Principles

### 1. Code Is the Source; Docs Follow

Verify every number, rule and flow against the authoritative source before writing it. Quote values from code, not memory or older docs. If code and docs disagree, report it; do not choose which is correct without confirmation.

### 2. Update What Exists

Change the documents that already describe the affected behavior. Do not create new documents, sections or references to documents that do not exist unless the task asks for them.

### 3. One Place Per Fact

Each fact lives in the document that owns it and is linked elsewhere. Do not copy tables across documents, and do not restate governing rules in non-governing documents.

### 4. Write for the Reader

User guides: plain language, what to do and why it matters, no implementation detail. Developer references: exact paths, symbols, contracts and commands. Keep both concise.

### 5. Preserve Published History

Published changelog entries and tags are fixed. Follow the changelog's existing format. Never rewrite past entries except to fix formatting with authorization.
