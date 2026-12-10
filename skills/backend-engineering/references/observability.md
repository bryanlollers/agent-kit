# Backend Engineering — observability

## 13. Observability

- Instrument as you build. Each new endpoint, job or external call answers: did it happen, how often does it fail, and where did the time go.
- Log structured events with a stable event name and fields, through the framework's logger. Never log secrets, tokens or personal data.
- Give each request a correlation ID at the entry point and carry it into logs, jobs and outgoing calls.
- Track rate, errors and duration for each endpoint and external dependency. Keep metric labels low-cardinality: no user IDs, raw URLs or free text.
- Log levels have meanings: error needs action, warning needs a look, info records normal events.
