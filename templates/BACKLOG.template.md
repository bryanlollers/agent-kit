# Active Backlog

<!-- agent-kit-backlog-schema: 2 -->
<!-- agent-kit-backlog-package-version: {{PACKAGE_VERSION}} -->

This is the working register of outstanding tasks. It is not a changelog, an audit history, or a source of engineering policy.

## How to use this backlog

<!-- agent-kit-backlog-guidance: 4 -->

This file holds the register and its entry formats. The rules for intake, identity, readiness, classes, blockers and closure are in [TASK_LIFECYCLE.md](.agents/skills/skill-master/references/TASK_LIFECYCLE.md) section 1 and [BACKLOG_INTAKE.md](.agents/skills/backlog-management/references/BACKLOG_INTAKE.md) section 2. Authorization and verification limits are in [AGENTS.md](AGENTS.md). Use **backlog-management** for dedicated register work.

- Use the entry formats in **Active register** and include the detail needed for the scope, checks and handoff.
- For older entries, use the current workflow to decide what work applies. Preserve recorded decisions and evidence as history.
- Record unrelated findings that aren't tasks under **Observations (not tasks)**. Keep work recovered from older backlogs under **Recovered backlog entries for review** until the user approves it.
- Keep active entries in the register, including entries marked `Test-verified`. Before moving an entry to **Completed work**, record required review evidence and all other applicable evidence under **Closure requirements** in TASK_LIFECYCLE.md. Keep completion summaries to one line.
- This file grants no authorization.

## Active register

<!-- Entry format:

### TASK-001 - Short imperative title

```text
Entry UUID:            <stable UUID>
Class:                 DOCS | AUDIT | TEST | CHANGE | RELEASE | OPS
Status:                <current status>
Authorization:         <request or approval reference and scope>
Session claim:         <active session or None>
Current stage:         DEFINE | PLAN | BUILD | VERIFY | REVIEW | FINALIZE (the stage in progress; once a stage's exit gate is met, the next stage)
Next action:           <concrete action, with skill if useful>
Outcome and scope:     <acceptance criteria, affected locations, and limits>
Assumptions:           <defaults used and choices not confirmed by the user, each with its source, or None>
Security-sensitive:    <the sensitive areas the task touches (EVIDENCE_AND_REPORTING.md section 4), or None>
Plan:                  <approach, feature map, ordered steps or slices with checks, and exclusions when applicable; for a longer plan, "See Plan below">
Dependencies:          <prerequisite IDs and evidence needed before starting, or None>
Split from:            <original ID, when applicable>
Task checks:           <planned checks and acceptance coverage, when applicable>
Verification:          <checks run, results, source and outstanding work>
Review:                <engineering verdict and reviewed scope, or Pending while active if required and outstanding>
Full suite:            <recorded decision and reason, or Decide at REVIEW if pending; omit when inapplicable>
```

- For direct work, a one-line entry can carry the applicable fields.
- For a longer plan, use a `#### Plan` heading below the entry and set the Plan field to "See Plan below".

A finding uses `REVIEW-NNN`, starts as `Pending`, and records authorization as awaiting approval. Include these finding fields. Add execution fields when remediation is authorized and starts. Omit unused optional fields.

```text
Severity / Evidence:  EVIDENCE_AND_REPORTING.md section 4
Location:             path:lines - symbol
Rule:                 document and section, or approved behavior
Evidence:             what the source shows
Impact:               concrete consequence
Recommendation:       corrective outcome
Out of scope:         related changes that need separate approval
```

-->

### Observations (not tasks)

## Recovered backlog entries for review

## Completed work

<!-- One-line summaries of completed work, e.g.:
TASK-012 complete (Entry UUID: <uuid>). Fixed the login error wording. Covering check and review passed. -->
