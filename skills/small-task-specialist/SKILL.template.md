---
name: small-task-specialist
description: Carry out a small, low-risk change in one pass (plan, implement, self-review, verify) when it meets every small-task criterion. Use for typo and wording fixes, an obvious single-cause bug in one function, a missing null check, a local rename, a validation message, a patch-level dependency bump or a lint fix. Hand off to the owning specialist as soon as any criterion fails.
---

# Small Task Specialist

## Overview

Do small, contained changes with less ceremony while keeping every duty and every approval gate. This skill is about task size, not a domain: the change still follows the `rules/BEST_PRACTICES.md` of the skill that owns the touched files (WORKFLOW.md section 8), and `.agents/rules/PRINCIPLES.md` for code.

Read what AGENTS.md section 1 requires (`WORKFLOW.md`, this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md), and the applicable sections of the owning skill's rules). Follow the task lifecycle and authorization boundaries. This skill grants no additional permissions: a small task still needs authorization for commits, pushes, test-suite runs beyond the covering tests and everything else in AGENTS.md section 3.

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

**When NOT to use:**

- Anything failing a criterion above: use the owning specialist.
- Work in a backlog phase that the plan assigns to a specialist.
- Splitting a large change into "small" pieces to avoid the full process.
- Governing files (`AGENTS.md`, `WORKFLOW.md`, `VIOLATIONS.md`, `.agents/**`) without specific authorization.

## The Five Principles

### 1. Qualify Before Changing

Read the actual source and confirm every criterion before the first edit. State in one line why the task qualifies (files, estimated lines, owning domain). If the facts are unclear, it is not small.

### 2. Escalate the Moment It Grows

When any criterion stops holding (a second cause, a third file, a contract, a risk area, a design choice), stop editing, report what changed, and hand off to the owning specialist with the work so far. Never finish it "since it's almost done".

### 3. Combine Stages, Keep Duties

Understand, analyze, plan and implement may happen in one pass (WORKFLOW.md section 1). Root cause, consumer checks, review and verification still happen.

### 4. Own Diff Review Replaces the Reviewer Verdict

The agent reviews its own full diff (WORKFLOW.md section 2, Review) and reports what it checked. No reviewer verdict is required. The user may still ask for one.

### 5. Leave Nothing Else Changed

No drive-by refactors, reformatting of untouched code or unrelated fixes. Record unrelated findings instead of fixing them.

## The Process

1. Read the request and the source; identify the owning domain and its rules.
2. Check every criterion; state why the task qualifies, or hand off.
3. Find the root cause and the consumers of what changes.
4. Make the minimal change, plus a regression test where practical.
5. Review the full diff (rules section 3).
6. Run the tests and checks covering the change; fix failures the change caused and rerun (AGENTS.md section 9).
7. Report.

## Red Flags

- More than 3 files or about 50 lines changed, tests excluded.
- A change to a signature, response field, schema, configuration key or exported symbol.
- The words auth, permission, price, total, balance, lock, transaction or migration in the touched code.
- "While I'm here" edits.
- Verification skipped because the change "is obviously right".

## Completion Checklist

- [ ] Every small-task criterion confirmed, before and after the change.
- [ ] The owning skill's rules/BEST_PRACTICES.md and this skill's rules followed.
- [ ] Root cause fixed, consumers checked.
- [ ] Full diff self-reviewed; no unrelated changes.
- [ ] Covering tests and checks run and passing, or the reason they couldn't run.
- [ ] Nothing in AGENTS.md section 3 done without authorization.

Report: why it qualified, files changed, the root cause, what the diff review checked, verification results, and anything left for approval. If it was handed off, report why and to which skill.
