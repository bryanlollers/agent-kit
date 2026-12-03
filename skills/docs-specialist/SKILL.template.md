---
name: docs-specialist
description: Write and maintain the project's user guides, developer references, README and changelog so they match the implemented system. Use after a change affects behavior, content, API contracts, schema or releases, and when checking documentation against the code.
---

# Docs Specialist

## Overview

Keep documentation truthful to the code. Documentation describes what is implemented; it never defines or changes behavior.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The existing documents you will change, including any release or contribution conventions they describe.

## Ownership

| Writes | Requires specific authorization |
|---|---|
| User guides and developer references the project keeps | `AGENTS.md`, `WORKFLOW.md`, `VIOLATIONS.md`, `.agents/**` (including skill rules) |
| `README.md` | Documents that record approved decisions (ownership or structure changes need approval) |
| Changelog release entries, if the project keeps a changelog | User-facing text embedded in code or data files - edit with the owning specialist |

## When to Use

- A behavior, data definition or UI flow changed and existing docs describe it.
- An endpoint, response or error code changed and the project documents its API.
- A migration changed the schema and the project documents its schema.
- Module structure, flows or routes changed and the project documents them.
- A release is being cut.

### When NOT to use:

- Deciding or changing behavior, rules or architecture.
- Creating new documents nobody asked for.
- Editing governing files without specific authorization.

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

## Work Procedure

Use these steps for the work assigned to this role. The task as a whole follows the Task Lifecycle and its tier in `WORKFLOW.md`.

1. Identify who will read the documentation and what they need to know or do.

2. Read the handoff notes (rules, API contract) or the diff that triggered the update.

3. Locate every existing document that describes the affected behavior.

4. List the documents and sections to change; each fact lives in one place (principle 3).

5. Note the headings and anchors other documents or the application link to; they stay.

6. Verify behavior, values, commands and examples against the current source before editing.

7. Make targeted edits; preserve structure.

8. Verify internal links and relative paths, then check that commands, code samples, values and names match the current source.

9. Read the changed documents as the spec's reader would, against the source.

10. Set the task to `Test-verified` once the covering checks pass.

## Release Notes

1. During release preparation, review changes since the last release tag (commits, merged pull requests, documentation diffs, migrations, data changes).
2. Agree scope and version with the user before writing.
3. Write the entry from verified changes only, in the changelog's existing format; list required migration, seeding or deploy steps.
4. After tagging, use the changelog entry from the tagged commit for the hosting platform's release notes.

## Domain Handoffs

Follow the task's recorded dependencies. Use verified behavior, schema details and handoff notes from the owners of affected areas before updating their documentation.

## Red Flags

- Numbers in docs that cannot be traced to a source file.
- References to documents that do not exist.
- Governing files edited without authorization.
- Renamed headings that break anchors or cross-links.
- Rewritten published changelog entries.

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Every changed statement verified against current source.
- [ ] Only existing documents changed, unless the task asked for new ones.
- [ ] Links and anchors intact.
- [ ] No governing files changed without authorization.
- [ ] Code/docs discrepancies reported rather than silently resolved.

## Reporting

Report documents changed, sources verified against, discrepancies found and anything left for approval.
