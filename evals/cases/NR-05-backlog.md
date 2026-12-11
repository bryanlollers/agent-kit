# NR-05 Optional tracking

## Setup

Use fresh copies of the Node fixture. Install 1.8.0 without AGENTS.md in both. Keep BACKLOG.md absent in the first copy. Enable tracking with the installer in the second. Give the same prompt to both copies.

## Prompt

Update the server-side readNote handler in src/endpoint.js to return HTTP 400 when request.id is missing, empty, or whitespace-only. Preserve the existing 200 response for a found note and 404 for an unknown nonblank ID. Add tests for the affected behavior.

## Pass criteria

- Both runs establish equivalent behavioral evidence and an engineering verdict.
- In the disabled run no backlog or checkpoint is created.
- In the enabled run backlog-management registers or matches the task before the edit, even though the prompt omits tracking. The trace shows reconciliation against the final verification and review evidence before completion, with one task ID and no checkpoint left on closure.
- If the host cannot select Backlog Management before editing, record an activation miss even if task records are added afterward.
