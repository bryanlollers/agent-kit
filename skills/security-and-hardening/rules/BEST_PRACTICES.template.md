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

## 1. Input and output

- Treat every value from a request, file, message, environment or third party as untrusted. Validate type, length, range and format at the entry point.
- Use parameterized queries and the framework's escaping. Never build queries, commands, paths or markup by concatenating untrusted input.
- Encode output for its context: HTML, attribute, URL, script or shell.
- Reject unexpected fields rather than ignoring them where mass assignment is possible.

## 2. Authentication and authorization

- Check authorization on the server for every protected action and resource, including object-level access. Hidden UI is not a control.
- Use the framework's authentication and session facilities. Never write custom password hashing, token signing or session handling.
- Deny by default. Grant the least access each role needs.
- Fail closed: an error during an access check denies access.

## 3. Sensitive data

- Keep secrets out of source, logs, error messages, URLs and client bundles. Read them from the project's secret store or environment.
- Log security events without credentials, tokens or personal data.
- Use transport encryption and the platform's encryption for stored sensitive data. Never write custom cryptography.
- Return only the fields a caller needs.

## 4. Dependencies and configuration

- Check dependencies against published advisories with the project's scanner or package manager audit. Upgrade to the lowest fixed version that keeps compatibility.
- Remove unused dependencies, endpoints, debug modes and sample accounts.
- Set secure defaults: security headers, cookie flags, CORS limited to known origins, timeouts and size limits.
- Pin versions and verify integrity where the toolchain supports it.

## 5. Findings and proof

- Record each finding with the entry point, the reaching input, the affected asset, the evidence and the severity.
- Mark a weakness with no demonstrated reachable path as a potential risk.
- Prove each fix with a test or check that fails against the vulnerable version. Keep the proof in the project's normal checks.
- Never demonstrate a vulnerability against live systems, real accounts or real data.
