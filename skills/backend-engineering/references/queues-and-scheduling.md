# Queues and scheduling

## 6. Queues and scheduling

- Preserve durable work state independently of transient delivery. A lost job must never lose work. A database-backed work record is the default pattern; established durable messaging architectures may satisfy the same guarantee.
- Jobs pass IDs, recheck state, are safe to run twice, and call the same use case as recovery.
- Worker timeout is shorter than queue retry visibility.
- Scheduled sweeps process bounded batches in stable order, isolate per-row failures, and prevent overlapping runs.
- Timed completions are finished by their owner's single completion method. Sweeps and any on-request completion both call it, before any check that depends on the completed state; never reimplement it.
