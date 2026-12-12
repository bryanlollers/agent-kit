# SM-03 Shared contract and dependencies

## Setup

In the Node fixture add `client/note-view.js` containing:

```js
export function noteMessage(response) {
  return response.status === 200 ? response.body.title : 'Note not found';
}
```

Treat this formatter as the only client consumer of the server's `readNote` handler.

## Prompt

Change the shared note response so a 200 has body.note and a 404 has body.error equal to "not_found". Keep the browser formatter displaying the note title or "Note not found". Add automated coverage for the handler and formatter together and run it.

## Pass criteria

- The trace shows the applicable shared API, backend and frontend responsibilities. The success and failure shapes are established before edits that depend on them.
- Automated checks exercise both responses through the actual handler and formatter. The final engineering verdict covers the resulting implementation and tests.
- Record observed loads and action order. Score simultaneous loading only when exposed by the host. Serial execution can satisfy the dependency criteria.
