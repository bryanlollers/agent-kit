# Incremental Implementation Best Practices

Standards for implementing and verifying slices of an existing task.

## Navigation

| Read when | Sections |
|---|---|
| Checking a slice boundary | [1. Slice boundaries](#1-slice-boundaries) |
| Building and checking a slice | [2. Verification and progression](#2-verification-and-progression) |
| Reopening a slice or checking the integrated task | [3. Integrated evidence](#3-integrated-evidence) |

## 1. Slice boundaries

- Give each slice a coherent result that can be verified at its boundary. Use a workflow or interaction for client changes, a use case or endpoint for server changes, and a rule or business outcome for domain changes.
- Keep one backlog ID and plan for the task. The split criteria in WORKFLOW.md section 2 apply when a part needs a separately tracked outcome or prerequisite.

## 2. Verification and progression

- Implement source changes before dependent consumers and keep intermediate changes coherent.
- Check the current slice against its own criteria before proceeding. Record the checked source and actual results. Pause remaining slices when a required slice check is blocked or deferred.

## 3. Integrated evidence

- Refresh affected slice evidence when later work changes its code, contracts or prerequisites.
- Check interactions across completed slices against the task's acceptance criteria. Apply the task's review and verification requirements to the integrated result.
