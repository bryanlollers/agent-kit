# Planning and Task Breakdown Best Practices

Standards for planning implementation and sequencing verifiable work.

## Navigation

| Read when | Sections |
|---|---|
| Selecting or revising an approach | [1. Scope and evidence](#1-scope-and-evidence) |
| Breaking down implementation | [2. Steps and prerequisites](#2-steps-and-prerequisites) |
| Planning checks and return points | [3. Verification and readiness](#3-verification-and-readiness) |
| Planning a new application or a request spanning several features | [4. Feature map](#4-feature-map) |

## 1. Scope and evidence

- Trace the normal entry point and affected consumers before proposing changes. Preserve approved behavior and name any contract, data or authorization impact.
- Prefer framework-native or existing project mechanisms. Add an abstraction only for a demonstrated need. Document alternatives when their differences affect the outcome or implementation risk.
- Identify breaking contracts and distinguish server-owned, local, derived and historical data when a plan changes data behavior.
- Keep plans proportional to the work. Mark assumptions and revise the affected steps when source evidence changes.
- End each plan with an **Out of scope** list: what the request might suggest but this plan defers, with the reason. Deferred work is listed, never silently dropped.

## 2. Steps and prerequisites

- Put changes to authoritative sources before dependent consumers. State what result or check allows dependent work to start.
- Size each implementation step around an observable result. Keep related steps under one task when they share an outcome.
- Write each step with: what it delivers, its acceptance criteria, the command that checks it, the steps it depends on, and the files it likely touches.
- Split a step that touches eight or more files, has more than three acceptance criteria, or needs "and" in its title to describe it.
- Describe independently accepted outcomes as proposed backlog splits. Include the prerequisites and checks each needs. The plan itself leaves task IDs, priorities and claims in the register unchanged.

## 3. Verification and readiness

- Map each acceptance criterion to a check at the appropriate boundary. Include affected consumers and relevant failure paths.
- Identify blockers and approval boundaries where they affect the sequence. Record the first authorized action and where work resumes after a blocker.
- Size planning and verification to the scope, dependencies and acceptance criteria.

## 4. Feature map

Before ordering steps for a new application, or for a request spanning several independently testable features, map the features first.

| Feature | Depends on | Delivers | Check |
|---|---|---|---|
| project-setup | none | Running app, database container, CI | App starts; CI passes |
| authentication | project-setup | Sign-in, sign-out, current user | Protected route returns 401 without a session |
| contacts | authentication | Contacts API and screens | Feature tests for each endpoint |

- Give each feature a stable short name and list every feature the request implies, including accounts, setup and each resource.
- Dependencies point one way; a cycle means the features are split wrongly.
- Build in dependency order. The map becomes the slice order for the plan.

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| The task is simple, no plan needed | Size the plan to the dependencies, risks and checks |
| We'll figure out the details while building | Undecided contracts surface as rework across both sides |
| The user didn't mention it, so it's out | Record what the request implies and mark assumptions for confirmation |
| The plan is written, so it stays | Replan when evidence invalidates a step |

### Red Flags

- Steps with no observable result or check.
- A dependency order with cycles, or steps that need work scheduled later.
- A new application plan that omits accounts, contracts or a resource the request implies.
- Assumptions that affect scope recorded nowhere.
