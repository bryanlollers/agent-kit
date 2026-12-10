---
name: documentation-and-adrs
description: Writes and checks project documentation and architecture decision records so they match the implemented system, including user guides, developer references, the README, changelog, release notes and ADRs. Use when the writing itself is the deliverable, an architecture or design decision needs recording, or documentation needs checking against the code.
---

# Documentation and ADRs

## Overview

Maintain accurate project documentation and preserve the reasoning behind significant architecture and design decisions.

Documentation describes established behavior and decisions. It does not establish new requirements or change behavior.

## Prerequisites

- Read `references/BEST_PRACTICES.md` in full before proceeding.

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

## Verification

- [ ] The deliverable matches its intended audience and requested scope.
- [ ] Changed claims are supported by authoritative evidence.
- [ ] Existing documentation ownership and conventions are preserved.
- [ ] New documents are justified by the requested outcome.
- [ ] Links, anchors, paths, examples and commands are verified.
- [ ] Documentation reflects established behavior and decisions.
- [ ] Published history and accepted decision records are preserved.
- [ ] Release notes match verified release scope where applicable.
- [ ] Decision records capture context, alternatives and consequences where applicable.
- [ ] No governing files changed without authorization.
- [ ] Discrepancies, unverified claims and outstanding limitations are reported.
