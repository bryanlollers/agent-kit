# Skill Master Best Practices

Standards for routing decisions, handoff evidence, dependency readiness and security-review applicability.

## Navigation

| Read when | Sections |
|---|---|
| Selecting the owning skill | [1. Matching](#1-matching) |
| Handing off work, resuming, backtracking, assessing blockers or finalization readiness | [2. Handoffs](#2-handoffs) |
| Assessing prerequisite readiness, dependent work, shared API contract changes or implementation slices | [3. Prerequisites and slices](#3-prerequisites-and-slices) |
| Assessing project changes for required security review | [4. Security review triggers](#4-security-review-triggers) |

## 1. Matching

- A routing decision identifies the narrowest applicable owner based on the requested outcome, scope, evidence and lifecycle requirements. Record the reason and missing evidence that affects the choice. Gather only the context needed to establish the route.

## 2. Handoffs

- Handoff evidence identifies approved scope, current phase, outcome, supporting evidence, blockers and next action. Identify the source or behavior each check covered and distinguish confirmed results, source observations, inferences, potential risks and unverified claims.
- Resumed work relies on scope, decisions and progress supported by the request, current source and available evidence. User clarification addresses required information that cannot be recovered from those sources.
- Backtracking evidence records the failure or gap, supported cause, return phase and attempt count. Reassessment of an unresolved gate requires material new evidence, a relevant source or environment change, or an untried authorized action. Applicable diagnostic attempt limits still apply.
- Finalization requires current verification and review evidence for affected work. A blocked handoff identifies what would allow work to resume.

## 3. Prerequisites and slices

- A changed shared API contract establishes applicable methods, paths, request and response shapes, errors, authentication and access requirements before dependent work.
- A slice leaves the source coherent and has observable boundary criteria. Slice verification requires the scoped code and tests to be ready. Dependent work requires applicable prerequisite implementation, verification and diff review evidence. Blocked or deferred required checks leave that dependency unresolved.
- Integrated verification covers interactions across slices.

## 4. Security review triggers

Require security review when the scope adds or changes:

- Authentication, sessions, passwords, roles, permissions, ownership rules, application keys or tokens.
- Storage of a new category of sensitive data, or its export, payments, or file uploads or downloads.
- Webhooks, new external integrations, requests to user-supplied URLs, CORS or rate limits.
- Raw SQL, shell commands or evaluation built from input outside framework protections, destructive path operations based on input, or model output used as commands, queries or markup.

Routine baseline controls, such as input validation, bound queries, framework filtering or sorting, escaped output, secure session cookies and secrets from configuration, are assessed through normal checks and engineering review.

Assess applicability from current scope and evidence, including protections planned for later slices. Review evidence accounts for applicable security requirements and identifies the owner of reported risks. Apply the governing stop conditions immediately to reported Critical risks.
