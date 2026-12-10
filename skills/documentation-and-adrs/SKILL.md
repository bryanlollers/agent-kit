---
name: documentation-and-adrs
description: Writes and checks project documentation and architecture decision records so they match the implemented system, including user guides, developer references, the README, changelog, release notes and ADRs. Use when the writing itself is the deliverable, an architecture or design decision needs recording, or documentation needs checking against the code.
---

# Documentation and ADRs

## Overview

Keep documentation truthful to the code and record significant decisions where later readers can find them. Documentation describes what is implemented; it never defines or changes behavior.

## Prerequisites

Read `references/BEST_PRACTICES.md` in full before proceeding.

## When to Use

- The action delivers or verifies documentation.
- The work writes or updates guides, references, README content, changelog entries or release notes.
- An architecture or design decision needs a new record, or an accepted record is superseded.
- A verified change leaves existing documentation inaccurate.

### When Not to Use

- The action adds or edits code comments, doc comments or docstrings.
- The action operates on repository state, cuts a release or changes a live environment.
- The action establishes requirements, identifies required tools or creates or refreshes the project profile.

## Process

1. Identify the affected documents, intended readers and authoritative sources.
2. Write or update the requested material against verified behavior. For release notes, follow **Release Notes**. For decision records, follow Best Practices section 8.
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

Published changelog entries, tags and accepted decision records are fixed. Follow the existing format. Never rewrite past entries except to fix formatting with authorization; supersede an accepted decision with a new record.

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
| A comment will explain this code | Code carries no comments; record the reasoning in documentation or a decision record |
| The decision is obvious, no record needed | The reasoning and rejected alternatives are what later readers lack |
| Small changelog fixes to old entries are harmless | Published history is fixed |

## Red Flags

- Numbers in docs that cannot be traced to a source file.
- References to documents that do not exist.
- Governing files edited without authorization.
- Renamed headings that break anchors or cross-links.
- Rewritten published changelog entries or accepted decision records.
- Code comments added as documentation.

## Verification

- [ ] Every changed statement verified against current source.
- [ ] Only existing documents changed, unless the task asked for new ones or a decision record.
- [ ] Links and anchors intact.
- [ ] No governing files changed without authorization.
- [ ] Code/docs discrepancies reported rather than silently resolved.
