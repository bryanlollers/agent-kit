# Shared Engineering Principles

Standards for all code, whatever its domain. Each code skill's `rules/BEST_PRACTICES.md` (domain-rules, backend, frontend) builds on this file and adds what is specific to its layer; read both. Rules and authorization: AGENTS.md. Process: WORKFLOW.md.

## 1. Principles

KISS, DRY without premature abstraction, YAGNI, separation of concerns, and SOLID where it helps. Descriptive names, focused functions, guard clauses, named constants instead of magic numbers, and comments that explain *why*. Line count is not a quality measure.

## 2. Dependencies and conventions

Use existing dependencies and framework features first. Add a package only for a demonstrated need, and explain why. Keep lockfiles intact; no unrelated upgrades. Follow the project's formatter and linter configuration and the conventions already in the codebase.

Use the language's type system wherever meaningful: enums or union types for closed sets, referenced rather than repeated as literals; constants for fixed definitions. Avoid behavior-switching boolean flags, hidden side effects, needless casts and inheritance, and deprecated APIs.

## 3. Refactoring

A refactor preserves behavior: everything the owning skill's rules list as observable stays the same. Keep structural changes separate from behavior changes; a behavior change found during a refactor is classified and approved on its own. Replace obsolete code through the AGENTS.md section 7 revamp rules, not compatibility shims.

## 4. Testing

Test observable behavior, not implementation details. Use deterministic data and seeds and a controlled clock (no sleeps). Mock only external boundaries. Cover success, failure and edge cases, including just before, exactly at, and just after any deadline or threshold. The owning skill's rules say which kinds of tests its layer needs.
