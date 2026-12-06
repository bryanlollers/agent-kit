# Evidence and Reporting

## 4. Evidence, severity and status

### Evidence

Confirmed means sufficient evidence. Observed means seen in source with uncertain impact. Inferred means reasoned from available evidence. Potential risk means a plausible failure path needing investigation. Unverified means insufficient evidence. Distinguish source observations from runtime results. A cause is recorded when the task record cites the evidence that locates it, such as a reproduction, a source location or a log.

### Severity

Use Critical for a credible severe breach, irreversible data loss or systemic integrity failure. Use High for a material correctness, security, authorization, architectural or business-rule violation. Use Medium for a bounded issue with demonstrated impact, Low for a minor concrete violation, and Observation for an improvement or open concern. Record the evidence separately.

### Baseline security

Every slice follows the baseline as it is built: input validated at the entry point, queries through the ORM or query builder with bound values, output escaped by the framework, secure session cookies, secrets read from configuration, and no secrets or personal data in logs. The building skill's Best Practices and the definition of done's Safe items cover it, and the slice's own checks and code review confirm it. Baseline work never makes a task security-sensitive.

### Security-sensitive change

A task is security-sensitive when its scope adds or changes one of these:

- sign-in, session or password flows;
- roles, permissions or record-ownership rules;
- storage of a new category of sensitive data, such as personal, payment or health data, or its export;
- issuing or storing the application's own keys or tokens;
- payments;
- file upload or download;
- webhooks or new external integrations, or server requests to user-supplied URLs;
- CORS or rate-limit configuration;
- raw SQL, shell commands or code evaluation built from input, bypassing the framework's binding or escaping;
- delete, move or overwrite operations on paths built from input;
- model output used as a command, query or markup.

Not security-sensitive: ORM or query-builder queries with bound values, filters and sorting through the framework's API, and reading secrets from environment configuration. Formal security review covers the finished diff in REVIEW. Record reachable risks as they are found and apply AGENTS.md section 2 to Critical risks immediately.

### Security risk

A security risk is a weakness with evidence: a reachable entry point, the input that reaches it and the asset it exposes. Assess reachability against the current application, including unfinished code and controls scheduled for later slices. Keep unfinished work and planned controls in BUILD when the relevant entry point is unreachable. A plausible weakness with no demonstrated reachable path is a potential risk. Record a security risk as a finding with its severity.

### Task and finding status

Use `Pending`, `In progress`, `Blocked`, `Statically remediated`, `Test-verified`, `Expected failure verified`, `Deferred (user-approved)` or `Invalidated`. `Test-verified` means task tests and covering checks passed. Use `Expected failure verified` only under the test-ahead exception in TASK_LIFECYCLE.md section 1. Close entries under TASK_LIFECYCLE.md section 1.

### Reporting

Size the report to the changes, evidence and outstanding actions. State what was checked and record blockers under TASK_LIFECYCLE.md section 1. For verification use Passed, Failed, Blocked, Not executed, Deferred or N/A. For the work outcome use Analysis complete, Implementation complete, Review complete, Functionally verified, Awaiting approval or Complete as applicable. Report implementation complete after passing task checks, or state which task checks could not run and why. Follow BACKLOG.md for the finding fields.

## Skill Master reporting

Report the route when it helps explain the outcome. Include any skipped stage or route change that affected the work, and the next action if work remains.
