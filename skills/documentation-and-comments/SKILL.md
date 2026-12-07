---
name: documentation-and-comments
description: Write and check documentation and code comments so they match the implemented system, including user guides, developer references, the README, changelog, release notes, doc comments and docstrings. Use when the writing itself is the deliverable or documentation needs checking against the code.
---

# Documentation and Comments

## Overview

Keep documentation and code comments truthful to the code. Both describe what is implemented; they never define or change behavior.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [references/BEST_PRACTICES.md](references/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The existing documents you will change, including any release or contribution conventions they describe.

## When to Use

- The action delivers or verifies documentation or code comments.
- The work writes or updates guides, references, README content, changelog entries, release notes, doc comments or docstrings.
- A verified change leaves existing documentation or comments inaccurate.

### When Not to Use

- The action operates on repository state, cuts a release or changes a live environment.
- The action establishes requirements, identifies required tools or creates or refreshes the project profile.

## Work Procedure

1. Identify the affected documents, intended readers and authoritative sources.
2. Write or update the requested material against verified behavior. For release notes, follow **Release Notes**.
3. Check the result against the source and verify affected links, anchors, examples and commands.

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

## Release Notes

1. During release preparation, review changes since the last release tag (commits, merged pull requests, documentation diffs, migrations, data changes).
2. Agree scope and version with the user before writing.
3. Write the entry from verified changes only, in the changelog's existing format; list required migration, seeding or deploy steps.
4. After tagging, use the changelog entry from the tagged commit for the hosting platform's release notes.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| I remember how this works | Memory drifts from code; verify against source |
| A new page is cleaner than editing the old one | Two pages on one fact diverge |
| The comment explains what the code does | Comments explain why; the code already says what |
| Small changelog fixes to old entries are harmless | Published history is fixed |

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

For the final report, record documents changed, sources verified against, discrepancies found and anything left for approval.
