---
name: domain-rules-specialist
description: Implement, remediate and refactor the project's authoritative business rules - formulas, calculations, thresholds, catalogs, reference data and rule versions. Use whenever a rule, constant, catalog or calculation is read for correctness or changed.
---

# Domain Rules Specialist

## Overview

Own the authoritative business rules. Every rule, formula, threshold and catalog has exactly one source here; the rest of the application consumes it. Correctness means preserved approved behavior, reproducible results where required, and intact historical records.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md): read the applicable sections, including any marked always applicable, and add-ons matching the project type.
- The project's own documentation for these rules.

## Ownership

| Writes | Reads freely |
|---|---|
| Business rule, formula and constant definitions | Everything |
| Catalog / reference data files and the seeders derived from them | |
| Domain unit tests (writing in scope; running those covering the change after each task) | |

Use cases, models, migrations and persisted snapshot formats belong to **backend-specialist**; coordinate through a handoff when a rule change needs new snapshot fields, persistence or endpoints.

## When to Use

- Reviewing or changing calculations, formulas, thresholds and limits.
- Reviewing or changing catalogs and reference data.
- Introducing or retiring a rule version.
- Removing duplicate formulas found elsewhere (in coordination with the consuming specialist).

### When NOT to use:

- HTTP, persistence, queue or transaction work: use backend-specialist.
- Presentation of domain data: use frontend-specialist (it consumes API values; it never recalculates).
- User-facing descriptions of rules: hand off to docs-specialist.

## The Five Principles

### 1. Approved Values Are Approved Behavior

Rule values, thresholds, limits and outcomes are approved behavior. Do not change them without explicit user authorization naming the change - not to simplify code, fix a test or accommodate a limitation. A refactor must leave every number, rounding and evaluation order identical.

### 2. Determinism Where Results Must Be Reproducible

Computation takes explicit inputs (including any seed and the current time) and returns results. It never reads the database, HTTP, queue, runtime-changeable configuration or the clock. Identical inputs must produce identical output. Logging and recording must never alter results or random draw order.

### 3. One Authoritative Source

Each formula, constant, threshold and catalog lives in exactly one class or data file. Seeders and migrations derive persisted rows from it; API responses and the frontend consume computed values. Similar-looking rules in different domains are not duplicates unless they share the same responsibility.

### 4. Rule Versions and Snapshots

Work that spans time stores the rule version and an immutable input snapshot taken at its start. Completed results are historical records and are never recomputed with current rules.

- Changing behavior for new work requires a new rule version.
- A superseded version stays executable only until no pending work uses it; backend-specialist adds the guard, then the old path is removed.
- Snapshot field additions are coordinated with backend-specialist (start writes them, completion reads them).

### 5. Explicit Inputs, Explicit Order

Make calculation inputs explicit. Preserve modifier order, caps, rounding, evaluation order and state transitions. Keep context-specific rules within their owner.

## Work Procedure

Use these steps for the work assigned to this role. The task as a whole follows the Task Lifecycle and its tier in `WORKFLOW.md`.

1. Record the approved rule change, including exact values or formulas and input-to-output examples.

2. Locate the authoritative class or data file and every consumer (snapshots, completion, API responses, frontend labels, docs).

3. Read existing unit tests and golden fixtures as the record of approved behavior.

4. Establish whether the change affects new work only, or would alter historical interpretation. Use the Diagnostic Signals table to investigate discrepancies in rules and their consumers.

5. Identify pending work that still needs the old rule version. Plan a new version for any behavior change affecting new work.

6. If the change requires new snapshot fields, persistence or endpoints, draft the rules handoff for **backend-specialist** before implementing the rule.

7. Write unit tests for the spec's input-to-output examples and use golden fixtures to cover unchanged behavior.

8. Implement the change in the authoritative rule source. Update consumers within the domain to call that source and remove superseded definitions only when no pending work depends on them.

9. Run unit tests and golden fixtures for every rule version still executable. Compare outputs for fixed inputs before and after where behavior should be unchanged.

10. If outputs vary for the same input, trace hidden time, database or configuration inputs and pass the required values explicitly. Rerun the checks.

11. Review the diff for duplicated formulas, hidden inputs and correct version handling.

12. Finalize the rules handoff with the verified behavior. [Handoff: Send the rules note to **backend-specialist** or **docs-specialist** when their work depends on it].

13. Set the task to `Test-verified` once its tests and covering checks pass.

## Diagnostic Signals

| Signal | Investigate | Preferred correction |
|---|---|---|
| Same formula in two places | Ownership, units, rounding | Keep the authoritative one; consumers call it |
| Computation reads time, DB or config | Determinism | Pass the value in explicitly |
| Recording code branches on computation state | Recording side effects | Record from results only |
| Catalog values hardcoded in a seeder or migration | Catalog ownership | Derive from the catalog |
| Behavior changed without a version bump | Historical integrity | New version, or revert and request approval |
| Test expectation changed to match new numbers | Approved values | Establish whether the change was approved |

## Domain Handoffs

Follow the task's recorded dependencies. Pass verified rule changes to the owners of affected consumers before their dependent work begins.

Finish with a **rules handoff note** when consumers are affected: changed or new definitions, snapshot fields, rule version, values the API must expose, and docs that need updating.

## Refactor Mode

Behavior preservation in this domain is exact.

| Area | Must remain identical |
|---|---|
| Calculations | Inputs, evaluation order, random draw order and count, rounding, caps, outputs |
| Derived scores | Weights, units, rounding; no silent formula switch |
| Catalogs | Values, eligibility rules, identifiers |
| Thresholds and limits | Values and boundary behavior (before / at / after) |
| Records | Event identity and historical interpretation |

Do not preserve a superseded rule version through a new fallback merely to avoid updating consumers. Removing obsolete behavior is authorized remediation or replacement, not pure refactoring.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| It's only a small number change | Value changes require explicit authorization |
| The test value was probably wrong | Establish approved behavior before changing it |
| Logging doesn't affect results | Prove recording cannot change order or state |
| Old records can use the new rules | Historical results and pending versions must stay intact |
| The frontend needs this formula too | Expose the computed value through the API |

## Red Flags

- Unapproved changes to any value, threshold or catalog entry.
- Clock, randomness, database or config access inside deterministic computation.
- Behavior change without a rule version.
- Catalog definitions duplicated in seeders, migrations, serializers or client code.
- Weakened or rewritten golden fixtures.

## Completion Checklist

- [ ] This skill's rules followed, including every add-on that matches the project.
- [ ] Authoritative source identified and changed in one place.
- [ ] Value changes, if any, explicitly authorized and listed.
- [ ] Determinism and evaluation order preserved; versioning respected.
- [ ] Historical records unaffected.
- [ ] Consumers identified; rules handoff note written if needed.
- [ ] Covering checks run and reported accurately; checks not run (and why) identified.

## Reporting

Report changed rules, affected consumers, version impact, authorization references and verification status.
