# Backend Engineering: QUEUES AND COMPLETION

## Queues and Completion

```text
Read durable pending state -> compute from snapshot
-> acquire required locks -> recheck eligibility and status
-> atomically persist results and terminal state
-> commit -> publish dependent work when required
```

Illustrative sequence: follow the approved workflow and actual lock order. Duplicate delivery must be safe. Preserve durable recovery paths for lost or failed queue messages.
