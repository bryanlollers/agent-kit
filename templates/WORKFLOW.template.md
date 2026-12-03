# Workflow

Task lifecycle and shared classifications. Rules: [AGENTS.md](../../AGENTS.md). Evidence, severity, finding format and status terms: the reviewer rules, sections 6-10.

## 1. Task Lifecycle

Every task moves through five stages, each with one responsibility: DEFINE -> PLAN -> BUILD -> VERIFY -> REVIEW. These stages apply to the task as a whole, including work that passes between specialists. Each specialist follows the procedure in its SKILL.md for its assigned work. Each stage's output is sized by tier (section 3).

| Stages | Task |
|---|---|
| **DEFINE** | Write the spec before any change: the outcome, acceptance criteria that tests can check, scope and non-goals, constraints, and the owners and consumers it touches, traced from the actual source (callers, data flow, error paths, concurrency). Before removing anything, establish what it does, what depends on it, and whether it is approved, defective or obsolete. Resolve ambiguity from the repository, or take the most conservative reading and record it in the spec. The spec goes in the backlog entry.
| **PLAN** | Choose the simplest correct approach: framework-native -> existing mechanism -> targeted change -> extended abstraction -> new abstraction (only for a concrete need with clear ownership). Fix the root cause; name affected contracts, breaking changes, and which data is persistent, server-owned, local, derived or historical. Break work into small steps, source before consumers, and split large tasks (section 2). For behavior changes, choose and record tests that prove the acceptance criteria and existing checks for affected areas and consumers. Match coverage to the tier (section 3) and the testing principles. Select task checks even when the full suite will run later. Note risks and authorizations; wait only for a required approval.
| **BUILD** | One step at a time: write the test that proves it and see it fail, make the smallest change that passes, then the next step. Keep every step passing. Update consumers with their source; remove superseded code in scope; preserve unrelated behavior, UI, contracts and user changes. For async flows consider duplicates, ordering, stale responses, retries and invalidation. New findings: own defect -> fix; wrong assumption -> back to DEFINE or PLAN; unrelated -> record; needed out-of-scope change -> ask.
| **VERIFY** | Run the task tests and covering checks. Reproduce failures, isolate the root cause, fix and rerun. Code defects and wrong test expectations stay with the owning skill. Send shared test setup, CI and environment failures to **devops-specialist**. When a step can't pass, undo that step and return to PLAN. Apply the stop conditions in AGENTS.md section 2. Record other unresolved failures as `Blocked` in BACKLOG.md and continue independent authorized work.
| **REVIEW** | Review the full diff against the spec's acceptance criteria, ownership, contracts, types, state sync, security, data integrity, removed code and the owning skill's rules; send defects back to BUILD and VERIFY. Then the last skill on the work, `reviewer` or `small-task-specialist`, writes the report with the terms below.

An analysis or audit runs DEFINE then REVIEW, recording findings in the backlog instead of implementing. For documentation, keep planning brief and combine it with DEFINE where practical. After writing, verify the applicable links, paths, examples, commands and factual claims before setting the task to `Test-verified`. Review the result from the reader's perspective. Go back a stage when evidence invalidates a decision. Proceed through every stage, and from one authorized task to the next, without waiting; stop only for the listed stop conditions. Task type never implies authorization.

## 2. Backlog intake

Add work to BACKLOG.md yourself; never wait to be told.

- A task the user gives that concerns this project (code, tests, documentation, configuration or releases) goes in before work starts as `TASK-NNN`. The request authorizes it.
- Every finding from a review or audit the user asks for goes in as `REVIEW-NNN`, `Pending`. Recording a finding doesn't authorize fixing it.
- Questions, explanations and unrelated requests are not added.

**Split large tasks.** A task that spans domains, can't be implemented and tested in one session, or has parts verifiable on their own is split before starting. Each part gets its own ID, one domain where possible, its own task tests, the backlog IDs of its prerequisites, and names the task it was split from. Parts of a user task are authorized by the request; parts of a `REVIEW` finding still need authorization. Splitting never widens scope. Work on prerequisites before dependent steps. A specialist can hand off dependent work and resume when the result is ready for verification. Record both the handoff and the return point in the backlog.

## 3. Task tiers

Every task that changes files gets a tier, stated with its reason in its start line. Take the steps its tier lists and no more; approval gates and stage duties apply to every tier.

| Step | Small | Medium | Full |
|---|---|---|---|
| When | Every criterion in `small-task-specialist` SKILL.md | One domain; no contract change (API, schema, migration, configuration format); no risk area (auth, security, money, data integrity, concurrency, business rules); any size | Anything else, or the user asks for a reviewer |
| Done by | `small-task-specialist` | The owning skill | The owning skills in dependency order |
| Review | Own full diff review | Own full diff review after task tests pass; reviewer verdict if they couldn't run | Reviewer verdict |
| Backlog entry (BACKLOG.md) | One line | Short entry | Full entry |
| Stages (section 1) | DEFINE to BUILD in one pass | All; PLAN in a few lines | All |
| Harness checkpoint | Only if the session ends mid-task | Only if the task spans sessions | Yes |
| Task tests | The covering tests, plus one regression test for a fix where practical | Tests that prove it, plus regression tests for the areas it affects | Tests that prove it, plus regression tests for every consumer it reaches |
| Full suite and build | Not for Small tasks alone | When the authorized tasks are done | When the authorized tasks are done |
| Report | Two or three lines | Short | Full |

When in doubt, use the higher tier. If a condition stops holding, move up a tier, say so, and take that tier's steps from then on; never move down mid-task. In lite mode the agent's own diff review is enough for every tier.
