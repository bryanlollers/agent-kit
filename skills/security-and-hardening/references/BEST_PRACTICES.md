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
| Establishing or reassessing threat scope, starting an audit or securing a new feature | [6. Threat model](#6-threat-model) |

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
- Assess severity from impact and exposure. Use Critical for a credible severe breach, irreversible data loss or systemic integrity failure, High for a material security or authorization violation, Medium for bounded demonstrated impact, Low for a minor concrete violation, and Observation for an improvement or open concern. Distinguish observed evidence from inferred exposure.
- Set urgency by reachability. Verify authorized fixes on reachable application paths and record the security verification evidence. Record findings outside the authorized scope or confined to development tooling, tests or unused code, and explain why any remaining work is deferred.
- Prove each fix with a test or check that fails against the vulnerable version. Keep the proof in the project's normal checks.
- Never demonstrate a vulnerability against live systems, real accounts or real data.
- Identify the affected responsibility and owner of each reported security risk. Do not treat planned or deferred security controls as established protections.

## 6. Threat model

An audit or a feature that adds an entry point requires a threat model covering the following.

- **Trust boundaries.** Identify where data crosses from less trusted to more trusted contexts, such as from a browser to a server or from a third-party callback into the application.
- **Assets.** Identify what needs protection, such as accounts, personal data, money, secrets and availability.
- **Threats per boundary.** Describe applicable threats and controls.

| Threat | Question | Typical control |
|---|---|---|
| Spoofing | Can someone act as another user or service? | Authentication, signed tokens |
| Tampering | Can data be changed in transit or at rest? | Validation, integrity checks, authorization on writes |
| Repudiation | Can an action be denied later? | Audit logs of security events |
| Information disclosure | Can data leak to the wrong party? | Owner-scoped reads, minimal responses, encryption |
| Denial of service | Can the service be exhausted? | Rate limits, size limits, timeouts, pagination |
| Elevation of privilege | Can a user gain rights they lack? | Deny by default, server-side role checks |

Audit coverage identifies which modeled boundaries and threats were examined and which remain unexamined.
