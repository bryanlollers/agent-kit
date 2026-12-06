# Skill Master Best Practices

Standards for routing requests to skills and handing work between them.

## Navigation

| Read when | Sections |
|---|---|
| Choosing a skill | [1. Matching](#1-matching) |
| Changing skills during a task | [2. Handovers](#2-handovers) |

## 1. Matching

- Match the next action by its deliverable and evidence. For implementation, check the affected files, where the code runs and what depends on it. For diagnosis or review, check the failure evidence or the verdict the request calls for.
- When several skills qualify, use the narrowest one that owns the action. If the evidence still leaves a choice, record the best-supported match and the evidence missing. Apply AGENTS.md section 2 when a required decision remains open.

## 2. Handovers

- Keep the task ID, scope and session claim across handovers. Carry the completed result and the evidence the next action depends on, including any unresolved prerequisite.
- On resume, validate the recorded next action against current evidence before relying on it.

## Practical guidance

### Common Rationalizations

| Rationalization | Corrective action |
|---|---|
| The change is obvious, only two lines, or faster than the workflow | Keep the action and its records proportional. Apply the Skill Master execution model. |
| I can implement now and load the skill afterward | Start with the applicable preceding requirements and route the implementation through its owning skill. |
| I'll gather context first | Discover instructions and select the skill first. Route any project investigation before starting it. |
| I know the work or already understand the workflow | Load the governing workflow and applicable references under AGENTS.md section 1. Carry out the procedure. |
| The tests passed, so review is unnecessary | Route engineering review under TASK_LIFECYCLE.md section 1. Use the test results as review evidence. |
| The user didn't ask for a skill | Select the skill from the action and its activation criteria. |
| One skill can cover the whole feature | Check the next action against the selection criteria when the work changes |
| We used this route last time | Recheck the current outcome, stage and evidence |

### Red Flags

- Work started before required intake or without an applicable work skill.
- A skill loaded outside its When to Use conditions.
- A handover with no recorded stage, evidence or next skill.
- A stage ended before its applicable exit gates were met.
- A route chosen from the request's wording without checking the skill's selection criteria.
- A prior route carried forward after new evidence changes the next action.
- More than one work skill loaded for the action.
