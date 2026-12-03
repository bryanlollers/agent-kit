# Active Backlog

This is the working register of outstanding tasks. It is not a changelog, an audit history, or a source of engineering policy.

## How to use this backlog

- Follow [AGENTS.md](AGENTS.md), [WORKFLOW.md](WORKFLOW.md) and the applicable domain skill and its `rules/BEST_PRACTICES.md` before working.
- Select the highest-priority actionable task whose dependencies are satisfied. Follow the domain handoff order in WORKFLOW.md.
- Claim a task by changing its status to In progress and recording the active owner/session. Do not work concurrently on overlapping files or responsibilities.
- Inspect current source before implementing. Audit candidates are not confirmed defects; record evidence and severity using WORKFLOW.md before remediation.
- Preserve stable IDs. Update scope, dependencies, status, and blockers as evidence changes. Split distinct findings into separate entries when needed.
- Remove completed or invalidated entries once their acceptance criteria and applicable review requirements are satisfied, leaving a one-line summary in the register. If verification is deferred, retain only the outstanding verification task, with its scope and dependencies.
- Keep deferred tasks until explicitly resumed or cancelled. Do not use this file as authorization for protected changes, commits, pushes, tests, builds, migrations, or deployment.

## Active register

<!-- One-line summaries of completed work, e.g.:
REVIEW-001 to REVIEW-005 are complete (Test-verified <date>: <checks>) and removed per the rules above. -->

<!-- Entry format:

### REVIEW-001 - Short imperative title

```text
Severity / Evidence:  WORKFLOW section 4 / WORKFLOW section 3
Location:             path:lines - symbol
Rule:                 document and section, or approved behavior
Evidence:             what the source shows
Impact:               concrete consequence
Recommendation:       corrective outcome
Out of scope:         related changes that need separate approval
Owner:                domain-rules / backend / frontend / docs / cross-domain
Dependencies:         IDs that must finish first, or none
Verification:         Not executed; tests to write or run
Status:               Pending - recorded <date>; do not start until the user authorizes
```
-->

### Observations (not tasks)

<!-- Unrelated findings recorded during work; not authorized for remediation. -->
