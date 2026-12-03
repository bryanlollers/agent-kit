# Domain Rules Best Practices

Engineering standards for the project's authoritative business rules: formulas, calculations, thresholds, catalogs, reference data and rule versions.

## Navigation

| Read when | Sections |
|---|---|
| Any domain rules task | [1. Shared principles](#1-shared-principles), [2. Rule-code conventions](#2-rule-code-conventions), [3. Rules and definitions](#3-rules-and-definitions), [4. Determinism](#4-determinism), [5. Snapshots and rule versions](#5-snapshots-and-rule-versions), [6. Refactoring](#6-refactoring), [7. Testing](#7-testing) |

## 1. Shared principles

The shared principles for code apply in full: principles, dependencies and conventions, refactoring and testing. The sections below add what is specific to business rules.

## 2. Rule-code conventions

Rule code depends on as little as possible: no framework, database, HTTP or queue code inside it. Names match the business's own terms, and comments explain *why* a rule is what it is. Units are explicit in names or types. Use exact arithmetic where rounding matters (money, rates), with rounding applied where the approved rule says.

## 3. Rules and definitions

- Each formula, threshold and data definition lives in one place; stored copies and seed data derive from it. Preserve approved calculation order, rounding, caps and modifiers.
- Derived values (scores, totals, eligibility) come from their owner; persistence, API and presentation layers consume them and never recompute.
- Catalogs and reference data are data files or definitions in code, not values scattered through seeders, migrations or client code.

## 4. Determinism

Where results must be reproducible, computation is deterministic: explicit inputs (including any random seed and the current time) in, result out; no database, HTTP, queue, runtime-changeable configuration or clock access. Logging and recording never alter results or random draw order.

## 5. Snapshots and rule versions

- When a long-running process starts, freeze its inputs; completion uses only the snapshot.
- Never recompute historical results with current rules.
- Changing behavior for new work introduces a new rule version; a superseded version stays executable only while pending work uses it (backend-specialist adds the guard).

## 6. Refactoring

Observable behavior here is exact: inputs, evaluation order, random draw order and count, rounding, caps, outputs, identifiers and boundary behavior. Compare outputs for fixed inputs before and after.

## 7. Testing

In addition to the shared testing principles: unit tests for every rule and calculation, using golden fixtures where outputs are complex. Golden fixtures are the record of approved behavior: never rewrite them to make a change pass. Rule code has no external boundaries, so nothing inside it is mocked. Cover each rule version still executable.
