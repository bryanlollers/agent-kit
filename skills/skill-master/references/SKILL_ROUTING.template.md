# Skill Master: SKILL ROUTING

## Skill Discovery

Start with the result the next action needs to produce. Find candidate rows in the Quick Reference from the current stage onward, using each skill's description to narrow the match. Confirm the match in the skill's **When to Use** and **When Not to Use** before loading it. Apply the same check when the user names a skill.

Check the evidence when a request can point to more than one action. For example, a failing check with an unknown cause calls for diagnosis. A confirmed defect with a standalone regression test requested calls for writing that test. Use Best Practices section 1 to resolve the match.

Use this diagram to find candidate skills by stage, then follow the Quick Reference in order and confirm each skill's selection criteria.

```text
Skill Master
├── DEFINE
│   ├── backlog-management # intake
│   ├── question-and-answer
│   └── specifications-and-requirements
├── PLAN
│   └── planning-and-task-breakdown
├── BUILD
│   ├── devops-and-configuration
│   ├── backend-engineering
│   ├── frontend-ui-engineering
│   └── api-and-integration
├── VERIFY
│   ├── test-driven
│   ├── debugging-and-diagnostics
│   └── performance-and-optimization
├── REVIEW
│   ├── code-review-and-quality
│   └── security-and-hardening
└── FINALIZE
    ├── documentation-and-comments
    ├── repository-and-release
    └── backlog-management # closure
```

## Lifecycle Sequence

Follow the stage order in TASK_LIFECYCLE.md section 1. Use the Quick Reference to select the applicable skill for each action.

Repeat BUILD and VERIFY for each slice under TASK_LIFECYCLE.md section 1. Use **Stage transitions** to select the next stage and resume at its first applicable row. Pass the applicable exit gates before advancing.

Route engineering review to **code-review-and-quality**. When VERIFY is blocked, use the workflow's **Blocked or deferred checks** rule.

Route early shared prerequisite checks to **code-review-and-quality** in the current stage. Resume the dependent action when the result unblocks it. If a release candidate has no current full-suite decision, route that decision to **code-review-and-quality** before **repository-and-release** verifies the candidate.

## Quick Reference

This table gives the full sequence for a complete feature. Each request follows the applicable rows in order. Use the same lifecycle for every request. Apply the actions whose conditions are met and record why a stage is inapplicable when its omission affects the route.

| Stage | Skill | Summary |
|---|---|---|
| DEFINE | **backlog-management** | Registers or matches required task records before clarification, with provisional intake when choices remain open. |
| DEFINE | **question-and-answer** | Answers standalone questions from project sources or resolves blocking choices before dependent work. |
| DEFINE | **specifications-and-requirements** | Establishes requirements and tooling, and creates or refreshes the project profile. |
| PLAN | **planning-and-task-breakdown** | Breaks the outcome into ordered, verifiable steps with dependencies, ownership and checks. |
| BUILD | **devops-and-configuration** | Sets up toolchains, environments, containers, CI and shared configuration as needed. |
| BUILD | **backend-engineering** | Implements first-party API handlers, business rules, persistence, jobs and other non-client application code. |
| BUILD | **frontend-ui-engineering** | Implements client behavior, screens and components, including accessibility and interface states. |
| BUILD | **api-and-integration** | Implements shared API contracts and third-party integrations as the last applicable BUILD skill within a slice. |
| VERIFY | **test-driven** | Adds or corrects maintained tests when they are the deliverable and records their results. |
| VERIFY | **debugging-and-diagnostics** | Reproduces unexpected behavior or failed checks, isolates the cause and records diagnostic evidence. |
| VERIFY | **performance-and-optimization** | Measures a baseline, investigates bottlenecks and checks changes against the performance target. |
| REVIEW | **code-review-and-quality** | Reviews file changes, evaluates verification evidence, and records a verdict. |
| REVIEW | **security-and-hardening** | Assesses reachable security risks and records findings from the audit or finished diff. |
| FINALIZE | **documentation-and-comments** | Writes or checks documentation and comments against the behavior they describe. |
| FINALIZE | **repository-and-release** | Checks current state and carries out authorized repository, release or deployment actions. |
| FINALIZE | **backlog-management** | Closes eligible backlog entries using recorded verification and review evidence. |

This table sets the order within each slice. Use TASK_LIFECYCLE.md section 1 **Slices** to resolve dependencies between slices. Each skill's selection criteria determine whether its row applies.
