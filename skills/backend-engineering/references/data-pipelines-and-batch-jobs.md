# Data pipelines and batch jobs

## A3. Data pipelines and batch jobs

Jobs that extract, transform and load data, on a schedule or on demand.

- **Idempotent runs:** re-running a job for the same input or time window produces the same result without duplicates. Upserts and partition replacement are example patterns; append-only designs require equivalent duplicate protection. Never append blindly.
- **Explicit run parameters:** each run takes its window or input set as parameters (e.g. a date), so any period can be backfilled or re-run. Never read "now" inside transformation logic; pass it in.

- **Validate at the edges:** check input schemas, row counts, nulls and value ranges before processing, and outputs before publishing. Fail loudly on contract violations instead of passing bad data downstream.
- **Atomic publishing:** consumers must never see partial output. Staging, validation and an atomic swap or commit are a suitable pattern.
- **Schema evolution:** version schema changes and preserve downstream compatibility unless an approved breaking change accounts for the affected consumers.
- **Lineage and reproducibility:** record each run's inputs, code version, parameters and output location. Pin dependency and tool versions so a past run can be reproduced.
- **Bounded resources:** process in chunks or partitions; don't load unbounded data into memory; set timeouts and retries with backoff on external sources.
- **Data protection:** handle personal and sensitive data according to the project's rules; never copy production data into development or test environments without explicit approval; mask or synthesize test data.
- **Observability:** log run start, end, row counts and durations; alert on failures and on unusual volumes.
- **Tests:** small, fixed fixture datasets with known expected output; tests for empty input, late or duplicate records, and schema drift.
