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

- Keep the task ID, scope and session claim across handovers. Pass the owning skill's recorded result and supporting evidence to the next skill, with any unresolved prerequisite.
- On resume, validate the recorded next action against current evidence before relying on it.
