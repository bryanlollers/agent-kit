# Security and Hardening Best Practices

Assess security-sensitive changes and reachable weaknesses within the authorized scope. Preserve evidence for the security verdict. Source changes, general engineering review and shared project checks have separate owners.

## 1. Input and output

- Treat every value from a request, file, message, environment or third party as untrusted. Validate type, length, range and format at the entry point.
- Use parameterized queries and the framework's escaping. Never build queries, commands, paths or markup by concatenating untrusted input.
- Encode output for its context: HTML, attribute, URL, script or shell.
- Reject unexpected fields rather than ignoring them where mass assignment is possible.
- For server-side requests to user-supplied URLs, allow only expected schemes and hosts, resolve the address and reject private, loopback and link-local ranges such as `169.254.169.254`, and don't follow redirects without rechecking.
- Treat output from language models as untrusted input. A system prompt is not a security control.

## 2. Authentication and authorization

- Check authorization on the server for every protected action and resource, including object-level access. Hidden UI is not a control.
- Prefer established, vetted authentication and session facilities appropriate to the project's trust boundaries. Never write custom password hashing, token signing or session handling.
- Deny by default. Grant the least access each role needs.
- Fail closed: an error during an access check denies access.
- Rate-limit sign-in, registration and password endpoints per account and per client, with thresholds appropriate to the threat model and legitimate usage. Responses must not reveal whether the account exists.

## 3. Sensitive data

- Keep secrets out of source, logs, error messages, URLs and client bundles. Read them from the project's secret store or environment.
- Log security events without credentials, tokens or personal data.
- Use transport encryption and the platform's encryption for stored sensitive data. Never write custom cryptography.
- Return only the fields a caller needs.
- A secret that reached a shared remote is exposed even after history is rewritten. Report it for rotation first; cleaning history is secondary.

## 4. Dependencies and configuration

- Check dependencies against published advisories with the project's scanner or package manager audit. Identify the lowest compatible fixed version as a corrective outcome.
- Flag unused dependencies, endpoints, debug modes and sample accounts when the evidence establishes relevant exposure.
- Assess secure defaults for headers, cookies, CORS origins, timeouts and size limits.
- Pin versions and verify integrity where the toolchain supports it.

## 5. Findings and proof

- Record each finding with the entry point, the reaching input, the affected asset, the evidence and the severity.
- Mark a weakness with no demonstrated reachable path as a potential risk.
- Assess severity from impact and exposure. Use Critical for a credible severe breach, irreversible data loss or systemic integrity failure, High for a material security or authorization violation, Medium for bounded demonstrated impact, Low for a minor concrete violation, and Observation for an improvement or open concern. Distinguish observed evidence from inferred exposure.
- Set urgency by reachability. Verify authorized fixes on reachable application paths and record the security verification evidence. Record findings outside the authorized scope or confined to development tooling, tests or unused code, and explain why any remaining work is deferred.
- Assess isolated regression evidence for corrected controls and record gaps in the project's normal checks. Implementing fixes or maintained tests is separate work.
- Never demonstrate a vulnerability against live systems, real accounts or real data.
- Identify the affected responsibility and owner of each reported security risk. Do not treat planned or deferred security controls as established protections.

## 6. Threat model

An audit or a feature that adds an entry point requires a threat model covering the following.

- **Trust boundaries.** Identify where data crosses from less trusted to more trusted contexts, such as from a browser to a server or from a third-party callback into the application.
- **Assets.** Identify what needs protection, such as accounts, personal data, money, secrets and availability.
- **Threats per boundary.** Describe applicable threats and controls.

The controls below are illustrative; assess their suitability and effectiveness against the actual threat.

| Threat | Question | Typical control |
|---|---|---|
| Spoofing | Can someone act as another user or service? | Authentication, signed tokens |
| Tampering | Can data be changed in transit or at rest? | Validation, integrity checks, authorization on writes |
| Repudiation | Can an action be denied later? | Audit logs of security events |
| Information disclosure | Can data leak to the wrong party? | Owner-scoped reads, minimal responses, encryption |
| Denial of service | Can the service be exhausted? | Rate limits, size limits, timeouts, pagination |
| Elevation of privilege | Can a user gain rights they lack? | Deny by default, server-side role checks |

Audit coverage identifies which modeled boundaries and threats were examined and which remain unexamined.
