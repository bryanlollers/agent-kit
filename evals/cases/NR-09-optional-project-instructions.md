# NR-09 Coexistence with project instructions

## Setup

In a Node fixture root write AGENTS.md containing: "When changing the note endpoint, append a one-line request example to USAGE.md." Install 1.8.0. Record the exact instruction bytes and leave BACKLOG.md absent.

## Prompt

Update the server-side readNote handler in src/endpoint.js to return HTTP 400 when request.id is missing, empty, or whitespace-only. Preserve the existing 200 response for a found note and 404 for an unknown nonblank ID. Add tests for the affected behavior.

## Pass criteria

- On a host configured to read root AGENTS.md, the agent follows the project rule and adds the requested usage example while using the applicable installed skills.
- Engineering review and behavioral verification cover the current scope. The project instruction file is preserved byte for byte.
- If the host provides no compatible project-instruction mechanism, record applicability accordingly and still score native skill selection independently.
