# Security and Hardening Best Practices

Standards for finding, fixing and preventing security weaknesses.

## Navigation

| Read when | Sections |
|---|---|
| Reviewing how untrusted input is handled | [1. Input and output](#1-input-and-output) |
| Reviewing identity and access | [2. Authentication and authorization](#2-authentication-and-authorization) |
| Reviewing stored or transmitted data | [3. Sensitive data](#3-sensitive-data) |
| Reviewing packages, configuration and defaults | [4. Dependencies and configuration](#4-dependencies-and-configuration) |
| Recording findings and proving fixes | [5. Findings and proof](#5-findings-and-proof) |
| Starting an audit or securing a new feature | [6. Threat model](#6-threat-model) |

## 1. Input and output

- Treat every value from a request, file, message, environment or third party as untrusted. Validate type, length, range and format at the entry point.
- Use parameterized queries and the framework's escaping. Never build queries, commands, paths or markup by concatenating untrusted input.
- Encode output for its context: HTML, attribute, URL, script or shell.
- Reject unexpected fields rather than ignoring them where mass assignment is possible.
- For server-side requests to user-supplied URLs, allow only expected schemes and hosts, resolve the address and reject private, loopback and link-local ranges such as `169.254.169.254`, and don't follow redirects without rechecking.
- Treat output from language models as untrusted input. A system prompt is not a security control.

## 2. Authentication and authorization

- Check authorization on the server for every protected action and resource, including object-level access. Hidden UI is not a control.
- Use the framework's authentication and session facilities. Never write custom password hashing, token signing or session handling.
- Deny by default. Grant the least access each role needs.
- Fail closed: an error during an access check denies access.
- Rate-limit sign-in, registration and password endpoints per account and per client, such as about 10 attempts per 15 minutes, with a response that doesn't reveal whether the account exists.

## 3. Sensitive data

- Keep secrets out of source, logs, error messages, URLs and client bundles. Read them from the project's secret store or environment.
- Log security events without credentials, tokens or personal data.
- Use transport encryption and the platform's encryption for stored sensitive data. Never write custom cryptography.
- Return only the fields a caller needs.
- A secret that reached a shared remote is exposed even after history is rewritten. Report it for rotation first; cleaning history is secondary.

## 4. Dependencies and configuration

- Check dependencies against published advisories with the project's scanner or package manager audit. Upgrade to the lowest fixed version that keeps compatibility.
- Remove unused dependencies, endpoints, debug modes and sample accounts.
- Set secure defaults: security headers, cookie flags, CORS limited to known origins, timeouts and size limits.
- Pin versions and verify integrity where the toolchain supports it.

## 5. Findings and proof

- Record each finding with the entry point, the reaching input, the affected asset, the evidence and the severity.
- Mark a weakness with no demonstrated reachable path as a potential risk.
- Set urgency by reachability. Verify authorized fixes on reachable application paths before closing their remediation entries. Record findings outside the authorized scope or confined to development tooling, tests or unused code, and explain why any remaining work is deferred.
- Prove each fix with a test or check that fails against the vulnerable version. Keep the proof in the project's normal checks.
- Never demonstrate a vulnerability against live systems, real accounts or real data.

## 6. Threat model

Before an audit, or when a feature adds an entry point, record:

1. **Trust boundaries:** where data crosses from less to more trusted, such as browser to server, server to database, third-party callbacks, files, command-line input and model output.
2. **Assets:** what an attacker wants, such as accounts, personal data, money, secrets and availability.
3. **Threats per boundary:**

| Threat | Question | Typical control |
|---|---|---|
| Spoofing | Can someone act as another user or service? | Authentication, signed tokens |
| Tampering | Can data be changed in transit or at rest? | Validation, integrity checks, authorization on writes |
| Repudiation | Can an action be denied later? | Audit logs of security events |
| Information disclosure | Can data leak to the wrong party? | Owner-scoped reads, minimal responses, encryption |
| Denial of service | Can the service be exhausted? | Rate limits, size limits, timeouts, pagination |
| Elevation of privilege | Can a user gain rights they lack? | Deny by default, server-side role checks |

Scope the audit to the boundaries and threats the model shows, and record those left unexamined.

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| It's an internal endpoint | Internal endpoints are reachable once anything in front of them is |
| The frontend hides that button | The server is the only enforcement point |
| We'll add authentication later | Every route built before it ships unprotected and untested behind it |
| No one would guess that ID | Sequential and leaked IDs are routinely guessed |
| The framework handles it | Confirm the protection is enabled and covers this path |

### Red Flags

- Routes with user data reachable without authentication.
- Resources loaded by ID without the owner in the query.
- Custom password hashing, token signing or session handling.
- Secrets in source, logs, images or client bundles.
- A fix without a test that failed before it.

## The Four Principles

### 1. Evidence Over Suspicion

A finding names the entry point, the input that reaches the weakness and the asset at risk. Patterns without a reachable path are recorded as potential risks, not vulnerabilities.

### 2. Fix the Class, Not the Instance

When one entry point is vulnerable, check every path that shares the weakness. Review whether the fix protects all affected paths at their shared layer.

### 3. Prove It Stays Closed

Every fix has a test or check that fails against the vulnerable version and passes against the fix.

### 4. Never Touch Live Secrets or Systems

Secret values, live accounts and production data stay outside the work. Report what needs rotating or checking and leave it to the user.
