---
name: security-and-hardening
description: Assesses security risks in code, configuration and dependencies. Use when a security audit is requested, a completed change touches security-sensitive areas, or a security fix needs verification evidence.
---

# Security and Hardening

## Overview

Identify security weaknesses, assess their impact and reachability, and evaluate evidence that implemented fixes close the affected security paths.

## Prerequisites

- Read `references/BEST_PRACTICES.md` in full before proceeding.

## When to Use

- Conducting a security audit, threat review or vulnerability assessment.
- Assessing security risks in code, configuration or dependencies.
- Reviewing completed changes affecting trust boundaries, access controls or sensitive data.
- Evaluating implemented security fixes and their verification evidence.

### When Not to Use

- The action implements a change or applies routine baseline security practices during implementation.
- The action gives a general engineering review verdict or runs shared verification.

## Process

1. Establish the assessment scope, affected assets, entry points and trust boundaries.
2. Inspect relevant source, configuration, dependencies, contracts and available verification evidence.
3. Establish or reassess the applicable threat model according to Best Practices section 6.
4. Assess affected paths against applicable security standards in Best Practices sections 1–4.
5. Trace suspected weaknesses from their entry points to affected assets. Establish reachability, impact and existing protections.
6. Inspect other paths sharing the same weakness. Identify whether the corrective outcome must address a shared enforcement boundary.
7. For implemented security fixes, assess the affected paths and current verification evidence according to Best Practices section 5. Record unprotected paths and verification gaps.
8. Classify findings by severity and reachability. Distinguish demonstrated vulnerabilities from potential risks.
9. Complete applicable **Verification** and report findings using **Finding Format**, including corrective outcomes, verification requirements, unexamined areas and outstanding blockers.

Do not implement corrective changes during the assessment.

Do not access live secrets, accounts, systems or production data to demonstrate vulnerabilities. Report required external actions without performing them.

## Finding Format

Record each finding using the following structure:

```text
Finding:
Severity:
Entry point:
Reaching input:
Weakness:
Affected asset:
Affected paths:
Evidence:
Reachability:
Impact:
Corrective outcome:
Required verification:
```

For an implemented fix, include the current verification evidence and any remaining gaps.

Distinguish observed evidence from inferred exposure. Mark findings without demonstrated reachability as potential risks.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| It is an internal endpoint | Assess the actual trust boundary and reachable paths |
| The frontend hides that action | Authorization must be enforced at the server boundary |
| Authentication will be added later | Assess the protection currently implemented |
| No one would guess that ID | Resource identifiers are not authorization controls |
| The framework handles it | Verify that the protection is enabled and covers the affected path |
| The scanner found nothing | Scanner results do not establish complete security coverage |
| This pattern looks vulnerable | Establish reachability before claiming a vulnerability |
| One affected endpoint was fixed | Inspect other paths sharing the weakness |
| The fix looks correct | Require evidence that the weakness is closed |
| Production is the only way to prove it | Use isolated verification and report remaining limitations |

## Red Flags

- Protected actions or resources reachable without appropriate authorization.
- Resource access without ownership or tenant enforcement.
- Untrusted input reaching sensitive operations without appropriate controls.
- Custom authentication, session handling or cryptography.
- Secrets or sensitive data exposed through source, logs or responses.
- Security controls assumed to exist without supporting evidence.
- Vulnerabilities reported without established reachability.
- Shared weaknesses assessed at only one affected entry point.
- Security fixes without evidence that the vulnerable behavior is prevented.
- Unauthorized access to live systems, accounts or data.
- Corrective changes implemented during an assessment.

## Verification

- [ ] Assessment scope, assets, entry points and trust boundaries are recorded.
- [ ] Applicable threats and security standards are assessed.
- [ ] Findings identify evidence, affected assets, reachability and severity.
- [ ] Demonstrated vulnerabilities are distinguished from potential risks.
- [ ] Paths sharing identified weaknesses are accounted for.
- [ ] Corrective outcomes and required verification are identified.
- [ ] For implemented fixes, affected paths and verification evidence are assessed.
- [ ] For implemented fixes, remaining weaknesses and verification gaps are reported.
- [ ] Unexamined areas, assumptions, blockers and limitations are disclosed.
- [ ] No corrective changes were implemented during the assessment.
- [ ] No live secrets, accounts, systems or production data were accessed to demonstrate vulnerabilities.
- [ ] Required external actions are reported.
