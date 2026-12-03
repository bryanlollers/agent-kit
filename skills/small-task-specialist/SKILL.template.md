---
name: small-task-specialist
description: Carry out a small, low-risk change in one pass (plan, implement, self-review, verify) when it meets every small-task criterion. Use for typo and wording fixes, an obvious single-cause bug in one function, a missing null check, a local rename, a validation message, a patch-level dependency bump or a lint fix. Hand off to the owning specialist as soon as any criterion fails.
---

# Small Task Specialist

## Overview

Do small, contained changes with less ceremony while keeping every duty and every approval gate. This skill is about task size, not a domain: the change still follows the rules of the skill that owns the touched files, and the shared principles for code.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Also read:

- This skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md): all of it.
- The owning skill's rules ([domain-rules](../domain-rules-specialist/rules/BEST_PRACTICES.md), [backend](../backend-specialist/rules/BEST_PRACTICES.md), [frontend](../frontend-specialist/rules/BEST_PRACTICES.md), [devops](../devops-specialist/rules/BEST_PRACTICES.md), [docs](../docs-specialist/rules/BEST_PRACTICES.md)): read only the rules for the owning domain and the concern being changed. Include relevant tests, consumers and contracts. Widen the read if the task grows.

## What Is a Small Task

A task is small only when **every** criterion holds. Judge it from the source before starting, and again whenever the work reveals something new.

| Criterion | Small | Not small |
|---|---|---|
| Scope | One concern, in one layer or domain | Crosses layers (for example backend and frontend) or domains |
| Size | At most 3 files and about 50 changed lines, tests excluded | Larger, or the size can't be known in advance |
| Design | Follows an existing pattern; one obvious way to do it | A choice between approaches, a new abstraction or a new dependency |
| Contract | No change to a public API, schema, migration, configuration format or anything users or other modules depend on | Changes any of these |
| Risk | Not about authentication, authorization, security, money, data integrity, concurrency or business rules | Touches any of them, however small the diff |
| Verification | Existing tests or checks cover it, or one small test can be added | Needs new test infrastructure or manual-only verification |
| Reversibility | A single revert undoes it | Data migration, deletion of data, deployment or anything outside the repository |

A one-line change to a permission check, price calculation, migration, lock or exported API is **not** small.

## When to Use

- Typo, wording or formatting fixes in code, messages or docs.
- A bug with one confirmed, local cause in one function.
- A missing null, bounds or empty check.
- A rename inside one module.
- A patch-level dependency update with no breaking changes, when the project allows it without further approval.
- A lint or format fix limited to the files being touched.

### When NOT to use:

- Anything failing a criterion above: use the owning specialist.
- Work in a backlog phase that the plan assigns to a specialist.
- Splitting a large change into "small" pieces to avoid the full process.
- Governing files (`AGENTS.md`, `WORKFLOW.md`, `VIOLATIONS.md`, `.agents/**`) without specific authorization.

## The Five Principles

### 1. Qualify Before Changing

Read the actual source and confirm every criterion before the first edit. State in one line why the task qualifies (files, estimated lines, owning domain). If the facts are unclear, it is not small.

### 2. Escalate the Moment It Grows

When any criterion stops holding (a second cause, a fourth file, a contract, a risk area, a design choice), stop editing, report what changed, and hand off to the owning specialist with the work so far. Never finish it "since it's almost done".

### 3. Combine Stages, Keep Duties

Follow the Small tier in the shared workflow. Establish the root cause, check consumers, review the diff and verify the change.

### 4. Own Diff Review Replaces the Reviewer Verdict

The agent reviews its own full diff and reports what it checked. No reviewer verdict is required. The user may still ask for one.

### 5. Leave Nothing Else Changed

No drive-by refactors, reformatting of untouched code or unrelated fixes. Record unrelated findings instead of fixing them.

## Work Procedure

Use these steps for the work assigned to this role. The task as a whole follows the Task Lifecycle and its tier in `WORKFLOW.md`.

1. Identify the owning domain and its rules.

2. Check every Small criterion against the actual source. State why the task qualifies. If it fails a criterion, [Handoff: Send the task to the owning specialist].

3. Name the change and its covering tests in one line.

4. Make the minimal change and add a regression test where practical. Recheck eligibility as you go. If any criterion fails, stop editing and [Handoff: Send the work so far to the owning specialist].

5. Run the covering tests and checks.

6. Review the full diff yourself using the self-review checks in this skill's rules.

7. Write the report (Reporting).

## Red Flags

- More than 3 files or about 50 lines changed, tests excluded.
- A change to a signature, response field, schema, configuration key or exported symbol.
- The words auth, permission, price, total, balance, lock, transaction or migration in the touched code.
- "While I'm here" edits.
- Verification skipped because the change "is obviously right".

## Completion Checklist

- [ ] Every small-task criterion confirmed, before and after the change.
- [ ] The owning skill's rules and this skill's rules followed.
- [ ] Root cause fixed, consumers checked.
- [ ] Full diff self-reviewed; no unrelated changes.
- [ ] Covering tests and checks run and passing, or the reason they couldn't run.
- [ ] Nothing that needs approval done without it.

Report: why it qualified, files changed, the root cause, what the diff review checked, verification results, and anything left for approval. If it was handed off, report why and to which skill.

## Reporting

When the authorized tasks are all Small, this skill is the last on the work and writes the report: two or three lines per task. Keep it as short as the tier allows, use the reporting terms, and keep implemented, verified and complete separate. Include when relevant: sources changed, code removed, affected consumers, breaking changes, decisions, open risks, verification status and needed deploy steps. If the batch includes a Medium or Full task, hand the result to reviewer, which reports after the full suite.

Use the reporting statuses in reviewer rules section 10.
