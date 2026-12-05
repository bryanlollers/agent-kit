# AGENTS.md

These rules apply to every agent, subagent and skill working on this project.

## 1. Required reading

| Read when | Document |
|---|---|
| Changing files, working with backlog entries or findings, reviewing or reporting | [.agents/rules/WORKFLOW.md](.agents/rules/WORKFLOW.md) for the relevant stage, intake, tier or evidence and status terms |
| Working with code, commands, ownership, branches or releases | [PROJECT.md](./PROJECT.md) for relevant project conventions, constraints and decisions. Follow its profiling and refresh rules when applicable. |
| Starting, checkpointing or resuming work that uses the harness | [.agents/harness/README.md](.agents/harness/README.md) for the current operation |
| Working in an area with local project documentation | The relevant project documentation |

Read applicable sections and skill prerequisites in full, including exceptions. Reuse unchanged sections available in the session. Widen the read if scope, risk, ownership or verification changes, or applicability is unclear. Read the governing text even when a checkpoint or summary is available. If a required governing file is missing, stop affected work and report it. Work can proceed without PROJECT.md.

Start each task with one line naming the skill and what you read, reused or skipped. Give the reason for each skip.

## 2. Priority and authorization

Order: user instructions -> this file -> PROJECT.md and the project's established architecture and conventions -> applicable skill `rules/BEST_PRACTICES.md`. Skills and WORKFLOW.md grant no permissions.

Authorization must name the action or scope. Silence, tool access, passing checks, unrelated approvals, agent plans and harness records grant no permission. An approved plan covers only the restricted actions it names. Follow governing rules even when existing code violates them.

Continue authorized work without waiting. In these cases, stop the affected work, explain why, and continue independent authorized work:

- an action in section 3 needs authorization;
- a failure, security risk or data-integrity risk is Critical (WORKFLOW.md section 4);
- a fix requires changing approved behavior or weakening a test;
- the rules conflict, or the working tree holds changes that may be the user's.

Resolve other decisions conservatively, preserving approved behavior. Record the decision and its evidence label (WORKFLOW.md section 4), then continue.

## 3. Needs explicit authorization

- Commits, pushes, pull requests, merges, tags and releases, each time unless a standing instruction covers them. Wait for the user to name these actions and keep them out of routine task steps.
- Changes to approved product behavior, business rules or end-user outcomes
- Architecture restructuring, module-ownership changes, scope expansion
- Migrations, seeding, data resets and destructive data operations on a real database; corrections to live data; builds or checks against real services; deployments, rollbacks, restarts, scaling and other live environment actions
- Reading, recording or changing secret values
- Discarding, reverting, stashing, resetting or overwriting user changes
- Force pushes, history rewrites, branch or tag deletion
- Creating, editing, renaming, moving or deleting governing files or agent configuration, including `AGENTS.md` and `.agents/**`. The harness working records in `.agents/harness/state/` and `.agents/harness/checkpoints/` are exempt. Setup may replace kit-managed files. Complete replacement outside setup needs separate approval.
- Editing or removing existing content in `VIOLATIONS.md`. Append confirmed violation records as required by section 6.

**Real database.** Any database whose data someone may need: production, staging, shared and hosted databases, including a linked Supabase or Firebase project, and any local database holding data that the project's migrations, seeders, factories or tests did not create. A database is disposable only when it runs locally or in CI, holds only such generated data, and its connection settings are confirmed to point at it. Treat a database as real until that is confirmed.

**Authorized governing-file edits.** Read the whole file, edit within the approved scope, check for conflicts and show the diff. During unrelated work, apply the governing rules to the implementation.

Before an authorized push, merge, tag, release or deployment, confirm the remote state matches the action. Permission to show a command does not authorize running it.

## 4. Scope and integrity

- Record project tasks and findings using WORKFLOW.md section 2. The request authorizes the user's task. Fixing a recorded finding requires authorization.
- Implement only the requested or approved scope. Inspect related code, record unrelated findings and preserve uncommitted user changes.
- Preserve approved behavior and follow the applicable skill's Best Practices for engineering changes. With production users, ask before removing anything they may depend on.

## 5. Testing and verification

Honor the user's verification limits and deferrals. Use isolated test environments with no real data. Change test expectations only for approved behavior changes or demonstrated test defects. Never weaken, skip or remove tests or alter approved behavior to make a check pass.

- Run task checks and required whole-project checks without asking. Checks against real services, real data or deployed environments still need authorization under section 3.
- Record actual results. Never report an unexecuted check as passed or a blocked check as resolved.
- Close entries only on recorded evidence that meets the closure rules in WORKFLOW.md section 1.

## 6. Skills and reporting

- Load the skill for the next action using WORKFLOW.md section 1 and follow the tier's review rules. If the user requires a separate reviewer, record the requirement and obtain that review.
- Give one final report for the request using the recorded findings, checks and closure results.
- Append a record of each confirmed violation of your own in [VIOLATIONS.md](./VIOLATIONS.md). Appending the record requires no approval. Edit or remove existing content only at the user's explicit request.
