---
name: documentation-and-adrs
description: Writes and verifies project documentation and architecture decision records. Use when the deliverable is a README, guide, reference, changelog, release note or ADR, or when existing documentation needs to reflect verified behavior or a recorded decision.
---

# Documentation and ADRs

## Overview

Maintain accurate project documentation and preserve the reasoning behind significant architecture and design decisions.

Documentation describes established behavior and decisions. It does not establish new requirements or change behavior.

## Prerequisites

- Read `references/best-practices.md` in full.

## When to Use

- Creating, updating or verifying project documentation.
- Writing guides, references, README content, changelog entries or release notes.
- Recording significant architecture or design decisions.
- Superseding an accepted decision record.
- Reconciling documentation with verified implementation changes.

### When Not to Use

- The action adds or edits code comments, doc comments or docstrings.
- The action operates on repository state, cuts a release or changes a live environment.
- The action establishes requirements, identifies required tools or creates or refreshes the project profile.

## Process

1. Identify the requested deliverable, intended readers and affected documentation.
2. Inspect authoritative sources, established decisions and existing documentation conventions.
3. Identify inaccurate, missing, obsolete or conflicting information. Report unresolved discrepancies without silently choosing an interpretation.
4. Identify the documents that own the affected information and their dependent references. Update existing documents rather than creating new ones unless requested or required for a decision record.
5. Write or update the requested material according to applicable Best Practices. For documentation reviews, report findings without modifying files unless requested.
6. For release notes, follow **Release Notes**. For architecture decision records, follow Best Practices section 8.
7. Verify changed claims, paths, links, anchors, examples and commands against their authoritative sources. Correct supported documentation defects within scope and repeat affected checks.
8. Complete applicable **Verification** and report the documents, supporting evidence, discrepancies and outstanding limitations.

## Release Notes

1. Identify the previous release tag and intended release scope.
2. Inspect changes since the previous release, including commits, merged pull requests, documentation, migrations and data changes.
3. Confirm the release scope and version with the user before writing.
4. Prepare the changelog entry from verified changes according to Best Practices section 6. Include breaking changes and required migration, seeding or deployment steps.
5. For release notes associated with an existing tag, use the changelog entry from the tagged commit.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| I remember how this works | Verify claims against authoritative sources |
| A new page is cleaner than editing the old one | Update the document that owns the information |
| The existing documentation must be correct | Reconcile its claims with current evidence |
| The example is probably still valid | Verify examples and commands or disclose limitations |
| A comment will explain this code | Record significant reasoning in the appropriate documentation |
| The decision is obvious | Preserve the context, alternatives and consequences |
| Small changes to published history are harmless | Preserve published entries and accepted decision records |
| The documentation should describe planned behavior | Distinguish established behavior from proposals |

## Red Flags

- Claims, numbers or commands without authoritative evidence.
- Proposed behavior presented as implemented behavior.
- Duplicated facts or governing rules across documents.
- References to documents that do not exist.
- Broken links, anchors or outdated examples.
- Unresolved discrepancies between documentation and source.
- Rewritten published changelog entries or accepted decision records.
- Governing files changed without authorization.
- Code comments added as documentation.

## Governing instruction edits

Obtain explicit authorization to create, edit, move or delete governing instructions or agent configuration. Read the affected instructions in full, preserve unrelated rules, check for conflicts and show the diff. Obtain separate authorization for a complete replacement outside setup.

## Verification

- [ ] For changed project files, obtain an explicit engineering verdict on the final diff and any separately applicable review evidence before reporting overall completion. Include the verdict in the final report separately from check results. Report outstanding evidence.

- [ ] Confirm the deliverable serves its intended audience and requested outcome, follows established document ownership and conventions, and justifies any new document.
- [ ] Verify affected claims, links, anchors, paths, examples and commands against authoritative evidence. Apply release-note or decision-record requirements where relevant and preserve published history and accepted decisions.
- [ ] Confirm authorization for any governing file changes. Report discrepancies, unverified claims and outstanding limitations.
