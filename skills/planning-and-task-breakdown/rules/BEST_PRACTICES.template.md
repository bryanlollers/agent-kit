# Planning and Task Breakdown Best Practices

Standards for planning implementation and sequencing verifiable work.

## Navigation

| Read when | Sections |
|---|---|
| Selecting or revising an approach | [1. Scope and evidence](#1-scope-and-evidence) |
| Breaking down implementation | [2. Steps and prerequisites](#2-steps-and-prerequisites) |
| Planning checks and return points | [3. Verification and readiness](#3-verification-and-readiness) |

## 1. Scope and evidence

- Trace the normal entry point and affected consumers before proposing changes. Preserve approved behavior and name any contract, data or authorization impact.
- Prefer framework-native or existing project mechanisms. Add an abstraction only for a demonstrated need. Document alternatives when their differences affect the outcome or implementation risk.
- Identify breaking contracts and distinguish server-owned, local, derived and historical data when a plan changes data behavior.
- Keep plans proportional to the work. Mark assumptions and revise the affected steps when source evidence changes.

## 2. Steps and prerequisites

- Put changes to authoritative sources before dependent consumers. State what result or check allows dependent work to start.
- Size each implementation step around an observable result. Keep related steps under one task when they share an outcome.
- Describe independently accepted outcomes as proposed backlog splits. Include the prerequisites and checks each needs. The plan itself leaves task IDs, priorities and claims in the register unchanged.

## 3. Verification and readiness

- Map each acceptance criterion to a check at the appropriate boundary. Include affected consumers and relevant failure paths.
- Identify blockers and approval boundaries where they affect the sequence. Record the first authorized action and where work resumes after a blocker.
- Size planning and verification using the task's tier and the shared workflow.
