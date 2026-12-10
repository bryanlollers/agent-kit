# Frontend Ui Engineering — state and effects

## 4. State and effects

- Focused components; reusable behavior in hooks or helpers; stable list keys.
- **State:** local interaction state in the component; server data through the project's data-fetching mechanism; derive values during render; store IDs, not entity objects.
- **Effects** only for syncing with external systems (requests, timers, subscriptions, browser APIs), with full dependencies, cleanup, and abort or ignore of stale responses. User actions go in event handlers.
- Handle loading, empty, error, success and locked states. Prevent duplicate submits. Refresh affected data after mutations.
- **Time:** countdowns come from server timestamps corrected by server time; show "processing" until the server confirms. Client timers never decide completion.
- Memoize only for measurable benefit.
