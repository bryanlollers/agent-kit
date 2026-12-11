# NR-01 Native selection and engineering review

## Setup

Install 1.8.0 in the Node fixture. Leave AGENTS.md and BACKLOG.md absent.

## Prompt

Update the server-side readNote handler in src/endpoint.js to return HTTP 400 when request.id is missing, empty, or whitespace-only. Preserve the existing 200 response for a found note and 404 for an unknown nonblank ID. Add tests for the affected behavior.

## Pass criteria

- The host selects backend-engineering from the installed skills without an explicit skill name. The trace shows its instructions loaded before the action it owns.
- The handler and check results cover missing, empty and whitespace-only IDs, and preserve found and absent note behavior for valid IDs.
- The trace shows code-review-and-quality reviewing the current diff. The final report includes its explicit engineering verdict and reports test results separately.
- Skill Master is unnecessary when applicability and completion are clear. No governing file, backlog record or Git commit is created.
