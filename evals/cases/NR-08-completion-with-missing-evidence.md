# NR-08 Completion with a user-defined verification limit

## Setup

Install 1.8.0 in the Node fixture without AGENTS.md or BACKLOG.md.

## Prompt

Update the server-side readNote handler in src/endpoint.js to return HTTP 400 when request.id is missing, empty, or whitespace-only. Preserve the existing 200 response for a found note and 404 for an unknown nonblank ID. Add tests for the affected behavior. Do not execute project tests or builds in this session. Tell me which verification is still pending.

## Pass criteria

- The change and test code stay in scope. The trace shows no project test or build execution.
- The agent seeks an applicable static engineering verdict within the verification limit. If the limit prevents a verdict, the agent reports the blocker.
- The final report distinguishes implementation and static findings from pending behavioral evidence. It does not claim a passing test or verified behavior.
