# Planning and Task Breakdown Best Practices

Plan against established outcomes and acceptance criteria. Describe dependencies, expected evidence and approval boundaries. Requirements decisions, executing the plan and administering backlog records are separate work.

## 1. Scope and evidence

- Ground proposed changes in evidence of normal entry points and affected consumers. Preserve approved behavior and name any contract, data or authorization impact.
- Prefer framework-native or existing project mechanisms. Add an abstraction only for a demonstrated need. Document alternatives when their differences affect the outcome or implementation risk.
- Identify breaking contracts and distinguish server-owned, local, derived and historical data when a plan changes data behavior.
- Keep plans proportional to the work. Mark assumptions and revise the affected steps when source evidence changes.
- End each implementation plan with an **Out of scope** list: what the request might suggest but this plan defers, with the reason. Deferred work is listed, never silently dropped.

## 2. Steps and prerequisites

- Put changes to authoritative sources before dependent consumers. State what result or check allows dependent work to start.
- Size each implementation step around an observable result and leave the source coherent. Keep related steps under one task when they share an outcome.
- For each step, record its deliverable, applicable established acceptance criteria, expected check command, prerequisites and likely affected files.
- Split work by independently verifiable outcomes, distinct prerequisites or scheduling needs. Keep related changes together when they serve one coherent outcome. Specify individual and combined verification where applicable.

Illustrative plan step (adapt the presentation to the work):

```text
Deliverable: Display an empty state when the report list has no results.
Acceptance criterion: An empty result displays "No reports".
Expected check: npm test -- reports-view
Prerequisite: The agreed list contract defines an empty result.
Likely files: src/reports/view.js, test/reports-view.test.js
```

## 3. Verification and readiness

- Map each acceptance criterion to a check at the appropriate boundary. Include affected consumers and relevant failure paths.
- Identify blockers and approval boundaries where they affect the sequence. Record the first authorized action and where work resumes after a blocker.
- Size planning and verification to the scope, dependencies and acceptance criteria.

## 4. Feature map

For a new application or a request spanning several independently testable features, base the implementation order on a feature map.

| Feature | Depends on | Delivers | Check |
|---|---|---|---|
| project-setup | none | Running app, database container, CI | App starts; CI passes |
| authentication | project-setup | Sign-in, sign-out, current user | Protected route returns 401 without a session |
| contacts | authentication | Contacts API and screens | Feature tests for each endpoint |

- Give each feature a stable short name and list every feature the request implies, including accounts, setup and each resource.
- Dependencies point one way; a cycle means the features are split wrongly.
- The map establishes the planned implementation order from the demonstrated dependencies.
