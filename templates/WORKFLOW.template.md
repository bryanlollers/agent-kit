# Workflow

Task lifecycle and shared classifications. Rules: [AGENTS.md](./AGENTS.md). Standards: each skill's `rules/BEST_PRACTICES.md` (section 8). These scales are the only ones used in reports, reviews, backlogs and [VIOLATIONS.md](./VIOLATIONS.md).

## 1. Lifecycle

| Task | Stages |
|---|---|
| Analysis / audit | Understand -> Analyze -> Report (no implementation) |
| Bug fix | Understand -> Analyze -> Design -> Implement -> Review -> Verify -> Report |
| Feature, refactor (behavior unchanged), remediation (phased, in a backlog), revamp (AGENTS.md section 7) | Full lifecycle |
| Documentation | Understand -> Analyze -> Write -> Review -> Report |

Small tasks may combine stages but not skip their duties; what counts as small is defined by the `small-task-specialist` skill (section 8, Task tiers). Go back a stage when evidence invalidates a decision. Proceed through routine stages; stop only at authorization boundaries or unresolved material risk. Task type never implies authorization.

## 2. Stages

- **Understand:** outcome, task type, scope, constraints, completion criteria; read the applicable docs and skill; resolve material ambiguity.
- **Analyze:** read the actual source; find the owner of the affected rule or data; trace callers, consumers, data flow, error paths and concurrency across layers. Before removing anything, establish what it does, what depends on it, and whether it is approved, defective or obsolete.
- **Design:** the simplest correct option, preferring framework-native -> existing mechanism -> targeted change -> extended abstraction -> new abstraction (only for a concrete need with clear ownership). Fix the root cause; name affected contracts and intentional breaking changes; state which data is persistent, server-owned, local, derived or a historical record, and how it refreshes.
- **Plan:** files, order (source before consumers), risks, authorizations, verification. Share the approach before substantial changes; large remediations use a phased backlog with stable IDs.
- **Implement:** dependency order; update consumers with their source; remove superseded code in scope; preserve unrelated behavior, UI, contracts and user changes. For async flows consider duplicates, ordering, stale responses, retries and invalidation. New findings: own defect -> fix; wrong assumption or design -> back to Analyze/Design; unrelated -> record; needed change out of scope -> ask; blocker -> stop and report.
- **Review:** the full diff against requirements, ownership, contracts, types, state sync, security, data integrity and removed code. Fix introduced defects before claiming completion.
- **Verify:** after each task (AGENTS.md section 9): run the tests and checks covering the change against the current source, fix failures the change caused, and rerun. Show that a new regression test fails without the fix where practical. When the authorized backlog is complete, offer a full-suite run (AGENTS.md section 9) and run it only if the user accepts.
- **Report:** AGENTS.md section 11 and the terms below.

## 3. Evidence

Confirmed (sufficient evidence); Observed (seen in source; impact uncertain); Inferred (reasoned, not confirmed); Potential risk (plausible failure path needing investigation); Unverified (insufficient evidence).

Never present inference as confirmation, or source reading as runtime proof.

## 4. Severity

Critical (credible severe breach, irreversible data loss, systemic integrity failure); High (material correctness, security, authorization, architectural or business-rule violation); Medium (bounded issue with demonstrated impact); Low (minor concrete violation); Observation (improvement or open concern; not a violation).

Severity reflects impact and exposure, not size or style. State evidence separately.

## 5. Finding format

```text
ID:                   <PREFIX>-NNN (e.g. TASK-NNN backlog, REVIEW-NNN review)
Severity / Evidence:  section 4 / section 3
Location:             path:lines - symbol
Rule:                 document and section, or approved behavior
Evidence:             what the source shows
Impact:               concrete consequence
Recommendation:       corrective outcome and owner (section 8)
Status:               section 6
```

IDs are stable. Merge findings only on a shared root cause and fix, keeping merged IDs as references.

## 6. Task and finding status

`Pending`; `In progress`; `Blocked`; `Statically remediated`; `Test-verified`; `Deferred (user-approved)`; `Invalidated`

User acceptance is recorded alongside the status (e.g. `Test-verified - <date>; Accepted by user <date>`).

## 7. Reporting status

- Verification: Passed; Failed; Blocked; Not executed; Deferred; N/A
- Completion: Analysis complete; Implementation complete; Review complete; Functionally verified; Awaiting approval; Blocked; Accepted (by user only)

Implemented, verified and accepted are three different states. A task is reported Implementation complete only after its covering checks pass, or with the reason they couldn't run; a full-suite run still awaiting authorization doesn't block it.

## 8. Domain skills

| Skill | Owns |
|---|---|
| `domain-rules-specialist` | Business rules, formulas, constants and reference data definitions |
| `backend-specialist` | Server code: endpoints, validation, use cases, persistence, migrations, jobs, configuration |
| `frontend-specialist` | Client code: screens, components, client state, styling, client build configuration |
| `docs-specialist` | User and developer documentation, README, changelog |
| `release-manager` | Version fields and the release branch; coordinates the release steps (outside the domain order) |
| `small-task-specialist` | Nothing of its own: small, low-risk changes that meet every criterion in its SKILL.md, under the owning skill's rules; hands off when a criterion fails |
| `reviewer` | Nothing (read-only): analysis, independent review, authorized full-suite runs (Verification Mode) |

Use only the skills for layers the project has. The session agent works one domain at a time with the owning skill; no orchestrator. Specialists use Refactor Mode for refactors. Skills supplement this workflow and grant no permissions.

Cross-domain tasks go in order, each finished first: **domain-rules -> backend -> frontend -> docs -> reviewer**.

- domain-rules writes a **rules handoff note**: changed definitions, persisted snapshot fields, rule versions, values the API must expose, docs to update.
- backend writes an **API contract note**: method and path, request and response fields with types, status and error codes, idempotency.

Notes go in the task's harness checkpoint (`.agents/harness/README.md`); the next domain starts from the note, not guesses.

### Task tiers

Every task that changes files gets a tier, stated in its start line with the reason. The tier sets who reviews it; every other duty and every approval gate apply to all tiers.

| Tier | When (every condition holds) | Done by | Review before Implementation complete |
|---|---|---|---|
| Small | Every criterion in `small-task-specialist` SKILL.md (one layer, at most 3 files and about 50 changed lines excluding tests, no contract or risk-area change) | `small-task-specialist`, under the owning skill's rules | The agent's own full diff review (section 2) |
| Medium | One domain; no change to a public API, schema, migration, configuration format or other contract; nothing about authentication, authorization, security, money, data integrity, concurrency or business rules; any size | The owning skill | The agent's own full diff review, once the covering tests and checks have run and passed. If they couldn't run, the reviewer gives a verdict |
| Full | Anything else: cross-domain work, a contract change, a risk area, or the user asks for a reviewer | The owning skills in domain order | Reviewer verdict |

When in doubt, use the higher tier. If a condition stops holding during the work, move up a tier, say so, and apply that tier's review; never move down mid-task. In lite mode the agent's own diff review is enough for every tier (AGENTS.md section 13).
