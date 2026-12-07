# Skill Master Best Practices

Standards for skill matching, handovers, prerequisite order and security-review triage.

These standards govern routing and lifecycle progression, including direct handoffs between skills.

## Navigation

| Section | Purpose |
|---|---|
| [1. Matching](#1-matching) | Skill selection |
| [2. Handovers](#2-handovers) | Changing skills, resuming work and backtracking |
| [3. Prerequisites and slices](#3-prerequisites-and-slices) | Ordering dependent work |
| [4. Security review triggers](#4-security-review-triggers) | Assessing security review applicability |

## 1. Matching

- Match the action's intent, scope, available evidence and lifecycle requirements. Use the requested outcome over wording alone. Gather only the context necessary to determine the appropriate skill.
- When several skills qualify, use the narrowest one that owns the action. State the reason and any missing evidence that affects the choice. Apply AGENTS.md section 2 when a required decision remains open.

## 2. Handovers

- Carry forward the approved scope, stage, outcome, supporting evidence, blockers and next action. Identify the source or behavior each check covered. Distinguish confirmed results, source observations, inferences, potential risks and unverified claims.
- On resume, reassess the next action against current source and available evidence. When prior context is unavailable, reconstruct scope, decisions and progress from the request and available evidence. Route any required specialist investigation. Ask only for information that cannot be reliably recovered and is needed to proceed.
- On backtracking, retain the failure or gap, supported cause, return stage and attempt count in the available context. Route affected verification and review before resuming finalization. Retry the same unresolved gate only with material new evidence, a relevant source or environment change, or an untried authorized action. Honor the diagnostics attempt limit and report what would allow work to resume.

## 3. Prerequisites and slices

- Confirm that new or changed shared API contracts are established before dependent work. Confirm that applicable methods, paths, request and response shapes, errors, authentication and access requirements are accounted for.
- For work too large to verify in one step, route the preparation of coherent slices with observable boundary checks to the owning skill. Route prerequisite implementation and verification before dependent work, regardless of routing table order. Confirm that the source remains coherent between slices.
- Confirm scoped code and tests are ready before routing slice verification. Confirm its boundary criteria and applicable diff review requirements are satisfied before dependent work. Pause dependents when a required check is blocked or deferred. Route verification of interactions across slices before concluding integrated verification.

## 4. Security review triggers

Require security review when the scope adds or changes:

- Authentication, sessions, passwords, roles, permissions, ownership rules, application keys or tokens.
- Storage of a new category of sensitive data, or its export, payments, or file uploads or downloads.
- Webhooks, new external integrations, requests to user-supplied URLs, CORS or rate limits.
- Raw SQL, shell commands or evaluation built from input outside framework protections, destructive path operations based on input, or model output used as commands, queries or markup.

Routine baseline controls, such as input validation, bound queries, framework filtering or sorting, escaped output, secure session cookies and secrets from configuration, are assessed through normal checks and engineering review.

Confirm that applicable security requirements are addressed and reported risks are routed to the appropriate skill. Assess security review applicability against the current scope and available evidence, including when later slices will add protections. Apply AGENTS.md section 2 immediately to reported Critical risks.
