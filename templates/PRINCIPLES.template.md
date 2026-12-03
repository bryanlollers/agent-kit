# Shared Engineering Principles

Standards for all code, whatever its domain. Each code skill adds the rules specific to its layer.

## 1. Principles

KISS, DRY without premature abstraction, YAGNI, separation of concerns, and SOLID where it helps. Descriptive names, focused functions, guard clauses, named constants instead of magic numbers, and comments that explain *why*. Line count is not a quality measure.

**Single source of truth.** Every rule, formula, constant, data definition and contract has one owner in the codebase; consumers derive from it (stored reference data from its definition, API responses from the domain calculation, the client from API responses). Never duplicate rules, including in client code; never merge independent domains because their code looks alike.

**Root causes.** Fix the cause, not the symptom: no hardcoded exceptions, needless fallbacks, suppressed errors, disabled validation, duplicated logic or temporary workarounds.

## 2. Dependencies and conventions

Use existing dependencies and framework features first. Add a package only for a demonstrated need, and explain why. Keep lockfiles intact; no unrelated upgrades. Follow the project's formatter and linter configuration and the conventions already in the codebase.

Use the language's type system wherever meaningful: enums or union types for closed sets, referenced rather than repeated as literals; constants for fixed definitions. Avoid behavior-switching boolean flags, hidden side effects, needless casts and inheritance, and deprecated APIs.

## 3. Refactoring

A refactor preserves behavior: everything the owning skill's rules list as observable stays the same. Keep structural changes separate from behavior changes; a behavior change found during a refactor is classified and approved on its own. Replace obsolete code as below, not with compatibility shims.

**Replacing code.** Prefer the correct design over compatibility with obsolete data or code: no legacy adapters, fallbacks, identifier mappings or compatibility layers unless the user asks; remove what you replace; convert retired stored values with a one-time migration, not runtime translation. Historical records (audit logs, receipts, snapshots of past results) are not legacy code and must stay readable. An approved revamp builds the target in the authoritative source, removes what it supersedes, then fixes consumers; it covers no unrelated restructuring or destructive operations.

## 4. Testing

Test observable behavior, not implementation details. Use deterministic data and seeds and a controlled clock (no sleeps). Mock only external boundaries. Cover success, failure and edge cases, including just before, exactly at, and just after any deadline or threshold. The owning skill's rules say which kinds of tests its layer needs.

Tests that prove a task are new or updated tests for its acceptance criteria, of the kind and scope the change needs (unit, integration, end-to-end). A regression test for a fix fails without the fix where practical.
