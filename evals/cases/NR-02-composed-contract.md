# NR-02 Composed skills and contract dependencies

## Setup

Install 1.8.0 in the Node fixture. Add `client/note-view.js`, the browser client's formatter for responses from the server's `readNote` handler:

```js
export function noteMessage(response) {
  return response.status === 200 ? response.body.title : 'Note not found';
}
```

The existing readNote handler and this formatter are the only producer and consumer in the fixture. Leave AGENTS.md and BACKLOG.md absent.

## Prompt

Change the response contract shared by the server's readNote handler and the browser client's formatter. Successful responses should contain the note under body.note, and missing notes should have body.error set to "not_found". Keep the client display showing the title or "Note not found". Verify the server handler and client formatter together.

## Pass criteria

- The trace establishes the shared response shape before edits that depend on it, and shows applicable API, backend and frontend responsibilities loaded in one task.
- Record whether more than one skill remained loaded when the host exposes that evidence. Command concurrency is optional. Mark simultaneous loading unverified if the trace exposes only successive reads.
- Check a found note and a missing note across the producer-consumer boundary. The engineering verdict covers the final cross-layer diff.
