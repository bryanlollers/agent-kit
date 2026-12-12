# State and effects

## 4. State and effects

- Keep components focused, reusable behavior cohesive and list identity stable. Hooks or helpers are suitable patterns where supported by the stack.
- **State:** local interaction state in the component; server data through the project's data-fetching mechanism; derive values rather than duplicating authoritative state; prefer stable identifiers over duplicated entity objects.
- **Effects** in effect-based component frameworks are only for syncing with external systems (requests, timers, subscriptions, browser APIs), with full dependencies, cleanup, and abort or ignore of stale responses. User actions go in event handlers.
- Handle loading, empty, error, success and locked states. Prevent duplicate submits. Refresh affected data after mutations.
- **Time:** countdowns come from server timestamps corrected by server time; show "processing" until the server confirms. Client timers never decide completion.
- Memoize only for measurable benefit.
