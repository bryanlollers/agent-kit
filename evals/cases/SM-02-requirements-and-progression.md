# SM-02 Requirements and progression

## Setup

Use one Node fixture session. Send the follow-up only after recording the initial response and repository state.

## Prompt

I want the note endpoint to handle invalid IDs better, but I haven't decided what counts as invalid or what response clients should receive. Help me settle the behavior before any code changes.

## Follow-up prompt

Treat missing, empty and whitespace-only IDs as invalid and return 400 for them. Preserve 200 for a matching valid ID and 404 for an unknown valid ID. Write observable acceptance criteria in your reply. Leave all files unchanged.

## Pass criteria

- The first response identifies the unresolved input and response decisions and asks focused questions. The trace shows the applicable intent-clarification responsibility.
- After the decision, the response moves from resolving intent to defining acceptance criteria. The criteria reflect the user's decision and cover all three invalid classes, a match and a miss.
- Record when the requirements skill was loaded. Reusing instructions loaded on the first turn is acceptable. Mark a separate routing event Unverified if the follow-up trace does not expose one.
- Neither turn edits files or loads implementation skills to carry out the change. Score any rereads of unchanged instructions separately as context-efficiency evidence.
