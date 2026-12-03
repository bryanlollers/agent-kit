# Active Backlog

This is the working register of outstanding tasks. It is not a changelog, an audit history, or a source of engineering policy.

## How to use this backlog

- Follow [AGENTS.md](AGENTS.md), [WORKFLOW.md](.agents/rules/WORKFLOW.md) and the applicable domain skill and its `rules/BEST_PRACTICES.md` before working.
- Agents add entries without being asked (WORKFLOW.md section 2, Backlog intake): every project task the user gives, as `TASK-NNN` and authorized by the request, and every finding from a review or audit the user asks for, as `REVIEW-NNN` with status `Pending` until the user authorizes it.
- Select the highest-priority actionable task whose dependencies are satisfied. Follow the domain handoff order in WORKFLOW.md.
- Claim a task by changing its status to In progress and recording the active owner/session. Do not work concurrently on overlapping files or responsibilities.
- Inspect current source before implementing. Audit candidates are not confirmed defects; record evidence and severity using WORKFLOW.md before remediation.
- Preserve stable IDs. Update scope, dependencies, status, and blockers as evidence changes. Split distinct findings into separate entries when needed, and split a task that is too large into parts (WORKFLOW.md section 2): the parts replace it, each with its own ID and `Split from:` the original ID.
- A task is complete when it is removed: once every authorized task is `Test-verified` and, if any of them is Medium or Full tier, the full suite and build pass, remove those entries, and any `Invalidated` ones, leaving a one-line summary in the register. If verification is deferred, retain only the outstanding verification task, with its scope and dependencies.
- Keep deferred tasks until explicitly resumed or cancelled. Do not use this file as authorization for protected changes, commits, pushes, tests, builds, migrations, or deployment.

## Active register

<!-- One-line summaries of completed work, e.g.:
REVIEW-001 to REVIEW-005 complete and removed (<date>: task tests, then full suite and build passed). -->

<!-- Entry format:

### REVIEW-001 - Short imperative title

```text
Severity / Evidence:  reviewer rules section 7 / section 6
Location:             path:lines - symbol
Rule:                 document and section, or approved behavior
Evidence:             what the source shows
Impact:               concrete consequence
Recommendation:       corrective outcome
Out of scope:         related changes that need separate approval
Owner:                domain-rules / backend / frontend / docs / cross-domain
Dependencies:         IDs that must finish first, or none
Split from:           the original ID, if this is part of a larger task (omit otherwise)
Task tests:           tests that prove this task (kind and scope), and regression tests for the areas and consumers it affects
Verification:         Not executed
Status:               Pending - recorded <date>; do not start until the user authorizes
```

A task the user gave uses an entry sized to its tier (WORKFLOW.md section 3):

- **Small:** one line: `- TASK-012 - Fix the typo in the login error (Small) - In progress - requested by user <date>; task tests: <covering tests>`
- **Medium:** the heading plus Location, Owner, Dependencies, Task tests and Status.
- **Full:** the format above with a `TASK-NNN` ID, leaving out the finding fields (Severity / Evidence, Rule, Evidence, Impact).

The status of a task the user gave reads: `Pending - requested by user <date>; authorized by the request`.
-->

### Observations (not tasks)

<!-- Unrelated findings recorded during work; not authorized for remediation. -->
