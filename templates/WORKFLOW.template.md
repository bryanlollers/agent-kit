# Workflow

Use this workflow with [AGENTS.md](../../AGENTS.md) for task execution, backlog intake, tiers and reporting terms.

## 1. Task Lifecycle

The lifecycle is **DEFINE → PLAN → BUILD → VERIFY → REVIEW → FINALIZE**. Apply the duties relevant to the request under section 3.

### Skill selection

Use the routing procedure in Skill Master. When an action changes or audits work covered by additional Best Practices, read their applicable sections as standards. When standards conflict, follow the loaded skill's standards for its goal and record the conflict in the task record.

### Stages

| Stage | Required work |
|---|---|
| **DEFINE** | Establish the requirements, tools and project facts needed for the task. Trace applicable callers, data flow, errors and concurrency in source. Record material constraints, owners and consumers at the depth the tier requires. Before removal, identify what the item does, who depends on it and whether it is approved, defective or obsolete. |
| **PLAN** | When planning applies, record the plan at the depth the tier requires. Include applicable contracts, risks and approvals. When the task creates new code, record the files and directories it adds and the feature that owns each. Select checks for the acceptance criteria and consumers even if a suite will run later. |
| **BUILD** | Implement the scoped change, update consumers and preserve unrelated behavior and user work. Apply Framework and library evidence where relevant. Fix in-scope defects, backtrack on invalid assumptions and record unrelated findings. Seek approval for scope expansion. |
| **VERIFY** | Apply Verification and closure. For visible runtime changes with a run command in PROJECT.md, observe the change in an isolated local run. If the run needs a database, use one confirmed disposable under AGENTS.md section 3. Exercise in-scope migrations on a confirmed disposable database. Use Backtracking for unexpected failures. |
| **REVIEW** | Compare the full diff with the spec and applicable rules. When the tier calls for an own diff review (section 3), the skill that built the change reviews its own diff. Apply Backtracking for authorized corrections. Record the outcome and full-suite decision. |
| **FINALIZE** | Check requested documentation against current behavior and run applicable checks. Apply AGENTS.md section 3 to requested repository, release or deployment actions and record each outcome. |

**Framework and library evidence.** Before implementing a change that depends on framework or library behavior, apply AGENTS.md section 7. Record the version from project evidence and what the relevant official documentation confirms, with a link. Mark any version or behavior you cannot establish as `Unverified`. Keep compatible project conventions and handle confirmed conflicts under AGENTS.md sections 2 and 3.

### Sequential execution

A task runs one applicable action at a time. Once an action starts, resolve it and record its outcome before starting the next applicable action in the same task. If the action is blocked, pause the task and record the blocker and return point. Independent authorized work outside that task may continue. Before leaving a stage, meet and record its applicable exit gates.

| Step | Exit gate |
|---|---|
| **DEFINE** | For Small work, the one-line entry identifies the outcome and scope, the check that proves acceptance, and the tier. Include material scope exclusions or assumptions inline when they apply. Medium and Full entries record the outcome, acceptance criteria, scope, non-goals and tier, with assumptions and defaults in Assumptions and sensitive areas or None in Security-sensitive (section 4). Resolve choices under AGENTS.md section 2. For a new application, read the new-project Best Practices for each implied layer and record the defaults used. |
| **PLAN**, when applicable | A brief plan records the approach and checks, including dependency order when needed. A full plan maps every acceptance criterion to a step or slice, identifies each step's owner layer and checks, honors recorded defaults, and ends with an Out of scope list. Update Security-sensitive when the plan changes the areas touched. |
| **BUILD**, per slice | Code and tests are complete for the slice under Slices below. |
| **VERIFY**, per slice | The slice meets the slice-level definition of done. |
| **VERIFY**, task | Integrated task and covering checks satisfy Verification and closure, subject to the tier's handling of checks that could not run. |
| **REVIEW** | The required review has no unresolved in-scope blockers. When the Security-sensitive field isn't None, record the threat model for each listed area and the security review findings. |
| **FINALIZE** | Record current evidence for documentation and action outcomes. Apply Verification and closure to the task entry. |

- Resolve a failed gate inside its own step when the cause is local to it: fix, rerun and record the result.

**Backtracking.** Use **debugging-and-diagnostics** when VERIFY finds a failure with no recorded cause. Apply the same return rules when REVIEW finds an authorized correction or a gap in verification evidence. Return to the stage indicated below, then repeat the applicable stages through VERIFY and REVIEW until both pass.

| Cause or evidence gap | Return to |
|---|---|
| An existing check has missing or stale results | VERIFY, to run the check and record current results |
| A check covering the implementation needs to be added or corrected | BUILD, to update the affected slice's checks |
| An implementation defect within the plan | BUILD, for the affected slice |
| The approach, order or a step of the plan is wrong | PLAN, to replan the affected steps |
| A requirement, acceptance criterion or assumption is wrong | DEFINE, and ask the user when the fix changes scope |

- Record each backtrack in the entry: the failure, the diagnosed cause, the stage returned to and the attempt number. Set Current stage to that stage.
- If an action exposes a blocking choice covered by AGENTS.md section 2, return to the clarification action in DEFINE. After resolving the choice, resume from the recorded return point and revisit any DEFINE or PLAN work the decision invalidates.
- For an undiagnosed bug, record the symptom and expected behavior at intake. Skip planning and building the fix until VERIFY reproduces and diagnoses the failure. Then return to the stage the cause points to and update any invalidated plan before building the fix.
- The loop is bounded by the diagnostic attempt limit in debugging-and-diagnostics' Best Practices. When it is reached, the task is blocked under the blocker rules below, not retried.
- Apply Sequential execution and the blocker rules below when a backtrack cannot proceed.
- Never start the next step to save time or work around a failing gate. Skipping a gate needs the user's explicit instruction, recorded in the entry.

### Slices

The skill doing the work slices it when it is too large to verify as one step, using the size limits in its plan. No separate skill orders or accepts slices.

- Keep every slice under the task's one backlog ID and plan. Use the split criteria in section 2 only when a part needs a separately tracked outcome or prerequisite.
- Give each slice a coherent result verifiable at its boundary: a workflow or interaction for client changes, a use case or endpoint for server changes, a rule or business outcome for domain changes.
- Build source changes before their dependent consumers, and keep the code coherent between slices.
- Repeat BUILD and VERIFY for each slice, one layer at a time. Meet the slice gates and record results before starting the next slice. Pause remaining slices if a required check is blocked or deferred.
- Check interactions across completed slices against the task's acceptance criteria before task VERIFY.

### Verification and closure

Apply the verification limits in AGENTS.md section 5.

- **Task checks.** In VERIFY, run the task tests and the affected type, lint and format checks. Fix unexpected failures the change caused within scope and rerun the affected checks. Record `Test-verified` when task and covering checks pass. Apply the test-ahead exception below when applicable.
- **Current evidence.** Record the source and behavior each check and review covered. Refresh checks, reviews and full-suite decisions affected by later changes to code, contracts or prerequisites. Do this before starting dependent work, running shared checks or closing an entry, including when later work affects a completed slice.
- **Full suite.** Record the requirement at intake and finalize it during REVIEW (section 2). Run required whole-project checks after actionable implementation and review in scope finish, or earlier when a prerequisite check unblocks authorized work. Use **code-review-and-quality** for shared runs and **repository-and-release** at the release verification step. Record failures before changing skills, and resume each outstanding check with the skill that started it.
- **Closure.** Close an authorized entry when its task checks pass, it meets the definition of done, its required review has no unresolved in-scope blockers, its full-suite decision is final and its dependencies are complete. When the suite is required, a passing run must cover the entry and its prerequisites.
- **Test ahead of a fix.** For an entry whose deliverable is a regression test ahead of a separately tracked fix, record `Expected failure verified` when the test fails for the expected reason. That result satisfies the passing-check requirements in task VERIFY, the definition of done, and closure for this test only. All other applicable checks and closure requirements still apply. The fix's entry depends on the test entry and must show the regression test passing.

If a suite failure is traced to a task's change, set the task to `In progress`. After an authorized fix, repeat its covering checks and applicable review, then rerun required checks against the corrected source.

Use **debugging-and-diagnostics** for unexplained suite failures. When its attempt limit is reached and no correction can proceed, keep affected entries open with the recorded failure and return condition. Treat those checks as outstanding until that condition is met.

Continue any authorized work that becomes actionable. Give one final report once no actionable work or ready required checks remain. Include the assumptions used and the recorded findings, checks and closure results that apply.

### Definition of done

For every file-changing task, check the items below alongside the task's acceptance criteria before closure. Record the reason for each item that does not apply.

**Correct**

- [ ] Every acceptance criterion has a passing check.
- [ ] Edge, empty and failure cases in scope are covered.
- [ ] Task checks and covering checks pass on the final source.

**Clean**

- [ ] The diff holds only the scoped change.
- [ ] It follows the loaded skills' Best Practices.
- [ ] No debug output, commented-out code, unused code or unexplained TODOs remain.

**Integrated**

- [ ] Consumers of changed contracts, such as API clients, types and seed data, are updated.
- [ ] Applicable build, startup and migration checks from VERIFY and the plan pass.
- [ ] Nothing a working application needs, such as sign-in for user data, is left for later without a recorded entry.

**Safe**

- [ ] Inputs are validated on the server.
- [ ] Protected routes and data require authentication, and ownership where records have owners.
- [ ] No secrets in source, logs, images or client bundles.

**Documented**

- [ ] Documentation and comments describing the changed behavior match it.
- [ ] New setup steps, commands and environment values are written down.

**Reported**

- [ ] Assumptions and defaults used are recorded in the entry.
- [ ] Skipped checks, with reasons, and remaining work are recorded.

**Applying it**

| Scale | When |
|---|---|
| Slice | Check Correct against the behavior and criteria allocated to the slice on its current source. Check Clean against the slice's diff. |
| Task | Every item before closure |
| Full-suite run | Correct and Integrated against the combined source of every entry the run covers |

PROJECT.md may add project-specific items, such as a coverage floor or an accessibility level. They apply to every task like the items above. Change the definition of done only on the user's instruction, not to let a task close.

### Blocked or deferred checks

Apply the stop conditions and verification limits in AGENTS.md sections 2 and 5. Keep the outstanding checks, dependencies and remaining work in the existing entry.

- **Blocked:** Preserve the work, set `Blocked` and follow Sequential execution. When unblocked, set `In progress` and resume the check at the recorded return point.
- **User-deferred:** Wait for explicit resumption or cancellation. Keep dependent work on hold until its required checks pass.
- **Suite blocker:** Record each blocked suite check with its affected IDs and return point. Keep affected entries open, preserve their individual statuses and existing completion records, and report outstanding blockers before pausing. Clear the blocker when the check returns a passing or failing result, and keep failed results visible until there is new evidence.

## 2. Backlog intake

Record entries in the formats in BACKLOG.md.

### Intake and identity

- Record requested project work before starting it as `TASK-NNN`. Its scope comes from the request. Record findings from a requested review or audit as `REVIEW-NNN` and keep them `Pending` until remediation is authorized. Keep questions and unrelated observations out of the active task list.
- For each prefix, assign new numbers above the highest already issued, including IDs in completion summaries, dependency references and known archives. Keep completed prerequisite IDs traceable in completion summaries.
- Give each new task, finding and split part its own `Entry UUID`. Generate one with `node -p "require('node:crypto').randomUUID()"`. Preserve the UUID when renumbering an existing entry. Fill missing UUIDs when updating or claiming older entries and before writing UUID-based checkpoints.
- Add applicable current fields to older entries and preserve approved scope, IDs, session claims, evidence and blockers. Record unknowns as outstanding.
- When requested work needs clarification, complete provisional intake first. Record the request as given, known scope, unresolved choices and the next clarification action in DEFINE. If a choice affects the tier, mark the tier provisional. If work pauses for an answer, record the outstanding question and return point. Resume the same entry, then confirm its scope, acceptance criteria and tier before leaving DEFINE.
- Size intake to the tier in section 3. For a Small task, record the one-line entry and check only the session claims and prerequisites that touch its files. Run the full readiness checks for Medium and Full entries once the scope needed for those checks is established.
- If the tier depends on an undiagnosed cause, record a provisional tier and confirm it once VERIFY records the cause.

### Readiness and dependencies

- Stay within named work. When asked to choose, select the highest-priority actionable entry in scope. Check authorization, prerequisites, blockers and session claims. Readiness questions are read-only.
- Claim authorized work by recording the session and setting `In progress`. Keep the same entry and claim when changing skills. Update the stage and next action. Avoid concurrent work on overlapping files or responsibilities.
- Record prerequisite IDs and the evidence needed to start dependent work, and check that the evidence is still current (section 1). If current review and passing task checks suffice, dependent work can start while a prerequisite awaits the suite. Close the dependent entry after its prerequisites are complete.
- Keep one ID for one outcome. Split work that needs separate acceptance, scheduling or prerequisites. Record the outcome, checks, prerequisite IDs, class, provisional suite decision and `Split from` reference for each part. Parts inherit approved scope. Remediation findings still need authorization. Review parts separately and assign combined checks to the integrating part, including prerequisite changes in any required suite run.

### Task classes and full-suite decisions

| Class | Work | Full-suite decision |
|---|---|---|
| `DOCS` | Documentation-only changes | Use documentation checks. Classify generator or installer code changes separately. |
| `AUDIT` | Read-only review or investigation | Use available evidence unless the request includes independent whole-project checks. |
| `TEST` | Tests, fixtures or test infrastructure | Use targeted checks for local changes. Require the suite for changes to shared setup, global fixtures, test discovery or execution. |
| `CHANGE` | Implementation, fixes and refactors | Use covering checks for Small work. Require the suite for shared infrastructure, cross-cutting behavior or impact that targeted checks cannot bound. |
| `RELEASE` | Repository actions, versioning, packaging, and preparation or rollout of a release | Require passing whole-project checks for a candidate that ships code, at the release verification step. |
| `OPS` | Operating or restoring an existing environment, such as restarts, scaling or standalone recovery rollbacks | Confirm the target and starting state. Check and record whether the operation produced the intended state or restored service. |

Classify by the primary requested outcome. A rollback carried out as part of a release plan stays in `RELEASE`. A standalone rollback requested to restore service is `OPS`. Apply the split rules above when outcomes need separate tracking.

Record `Required`, `Not required` or `Decide at REVIEW` with a reason. Use `Decide at REVIEW` when impact is unclear. Keep the requirement separate from actual results. For a shared run, record the covered IDs and tested revision or snapshot.

### Closure records and recovery

- Record failed, blocked or deferred checks, remaining work and the return point in the existing entry.
- Close in dependency order under section 1. A read-only audit uses its review and requested checks as evidence. Record removed IDs and dispositions in one-line summaries so prerequisite references remain traceable. Reconcile `Invalidated` entries only within the recorded scope.
- Keep validly closed tasks closed. Give each authorized follow-up or regression fix a new task ID and UUID. Reference the original task ID and preserve its completion summary.
- Reopen a task only when evidence shows that it failed to meet its original closure criteria at the time it closed. Restore the active entry with the same ID, UUID and approved scope, set it to `In progress`, and record why it reopened and the next action. Keep the earlier completion summary as historical evidence and mark it superseded. Apply the readiness and dependency rules before resuming affected work.
- Preserve archive sources. Keep recoverable work in **Recovered backlog entries for review** with its source, original ID or heading, UUID if present, remaining scope, dependencies and recorded status. Register approved recovered work as a new entry with a new ID and UUID and link it to the source. Treat old statuses, checks and checkpoints as historical evidence.

## 3. Task tiers

State the tier and reason in the opening line (AGENTS.md section 1) of any task that changes files. Apply the tier's stage duties and approval gates. A request that changes no files is READ-ONLY or OPERATIONS instead.

| Step | Small | Medium | Full |
|---|---|---|---|
| Review | Own full diff review | Own full diff review after task tests pass; **code-review-and-quality** verdict if they couldn't run | **code-review-and-quality** verdict |
| Backlog entry (BACKLOG.md) | One line | Short entry | Full entry |
| Stage duties (section 1) | Keep intake and any planning brief. Verify and review the change | Keep any plan brief. Verify and review the change | Record a full plan when planning applies. Verify and review the change |
| Harness checkpoint | Only if the session ends mid-task | Only if the task spans sessions | Yes |
| Report | Two or three lines | Short | Full |

### Read-only and operations requests

| Step | READ-ONLY | OPERATIONS |
|---|---|---|
| When | Changes no project files; records findings and diagnosed causes in BACKLOG.md: audits, analysis, diagnosis, explanations, status and readiness questions | Changes only repository or environment state, version files and the changelog as part of a release: commits, pushes, pull requests, merges, tags, releases, deployments, rollbacks, restarts and scaling |
| Backlog entry (BACKLOG.md) | Audit findings and diagnosed causes as `REVIEW-NNN`; none for other questions | Short entry with class `RELEASE` or `OPS` under section 2 |
| Stage duties (section 1) | Answer, diagnose or review as requested. Apply intake and closure duties when a record is required | Record the request, check current state and evidence, and apply the approval rules before the requested operation |
| Approvals | Follow AGENTS.md sections 2 and 5 for reading and verification, including section 3 authorization for restricted actions | Each outward action under AGENTS.md section 3, after a state check |
| Report | Findings or the answer | Each action and its status |

If the request turns into changing files, set a tier from the criteria below for the rest of the task and say why.

### Tier criteria

Check the actual source before editing.

| Criterion | Small | Medium | Full |
|---|---|---|---|
| Scope | One layer of one feature | One feature or one layer | More than one feature and layer |
| Size | At most 3 files and 50 changed lines, excluding tests | Any | Any |
| Contracts | No changes to public APIs, schemas, migrations, relied-on behavior, or the format of an existing configuration that other code or tools read | Same as Small | Changes one of them |
| Risk areas | No behavior changes in authentication, authorization, security, money, data integrity, concurrency or business rules | Same as Small | Changes behavior in one of them |
| Design | Existing patterns; no new abstraction or dependency | A new abstraction or dependency inside the feature or layer, or a new development tool that doesn't change the built output | A new runtime abstraction or dependency, or a tool that changes the built output, shared across features |
| Verification | Existing checks cover it, the task adds tests for it, or the change has no runtime effect, such as comments or wording | The task's tests prove it | The task's tests prove it, plus regression tests for every consumer |
| Reversibility | One revert | One revert | Needs a migration rollback or data repair |
| Request | No separate reviewer requested | No separate reviewer requested | The user asks for a separate reviewer |

- The tier is the lowest one whose every criterion holds. Any Full criterion makes the task Full.
- If source or the request doesn't establish Contracts or Risk areas, apply the Full value. For any other criterion, apply the next tier up.
- A change with no runtime effect, such as formatting, comments or wording, takes the Small value for Scope, Size and Verification.
- A single file counts as one layer of one feature unless PROJECT.md records otherwise.
- Building a new application, or the first code in an empty repository, is at least Medium, however simple the request.
- Recheck the criteria when the work changes. Move up for the rest of the task and say why.

Use the skill that matches the work and apply its engineering rules. Identify the root cause and consumers, keep the diff focused, run the covering checks and self-review the full diff. In the report, state why the change qualifies, what was checked and anything still outstanding. Split tasks only when they meet the intake criteria in section 2.

### Tier examples

| Tier | Example request | Deciding criterion |
|---|---|---|
| Small | Fix the typo in the login error message. | Wording only; authentication behavior unchanged |
| Medium | Build a simple contacts list app in an empty folder. | New applications are at least Medium, even with one layer |
| Full | Round `total()` to two decimals. | Changes money behavior |
| Full | Rename `price` to `amount` in the order API. | Changes a public API contract, whatever the size |
| Full (provisional) | Speed up the cart page. | Scope and risk aren't established until the cause is found |

<a id="5-evidence-severity-and-status"></a>

## 4. Evidence, severity and status

**Evidence.** Confirmed means sufficient evidence. Observed means seen in source with uncertain impact. Inferred means reasoned from available evidence. Potential risk means a plausible failure path needing investigation. Unverified means insufficient evidence. Distinguish source observations from runtime results. A cause is recorded when the task record cites the evidence that locates it, such as a reproduction, a source location or a log.

**Severity.** Use Critical for a credible severe breach, irreversible data loss or systemic integrity failure. Use High for a material correctness, security, authorization, architectural or business-rule violation. Use Medium for a bounded issue with demonstrated impact, Low for a minor concrete violation, and Observation for an improvement or open concern. Record the evidence separately.

**Baseline security.** Every slice follows the baseline as it is built: input validated at the entry point, queries through the ORM or query builder with bound values, output escaped by the framework, secure session cookies, secrets read from configuration, and no secrets or personal data in logs. The building skill's Best Practices and the definition of done's Safe items cover it, and the slice's own checks and code review confirm it. Baseline work never makes a task security-sensitive.

**Security-sensitive change.** A task is security-sensitive when its scope adds or changes one of these:

- sign-in, session or password flows;
- roles, permissions or record-ownership rules;
- storage of a new category of sensitive data, such as personal, payment or health data, or its export;
- issuing or storing the application's own keys or tokens;
- payments;
- file upload or download;
- webhooks or new external integrations, or server requests to user-supplied URLs;
- CORS or rate-limit configuration;
- raw SQL, shell commands or code evaluation built from input, bypassing the framework's binding or escaping;
- delete, move or overwrite operations on paths built from input;
- model output used as a command, query or markup.

Not security-sensitive: ORM or query-builder queries with bound values, filters and sorting through the framework's API, and reading secrets from environment configuration. Formal security review covers the finished diff in REVIEW. Record reachable risks as they are found and apply AGENTS.md section 2 to Critical risks immediately.

**Security risk.** A security risk is a weakness with evidence: a reachable entry point, the input that reaches it and the asset it exposes. Assess reachability against the current application, including unfinished code and controls scheduled for later slices. Keep unfinished work and planned controls in BUILD when the relevant entry point is unreachable. A plausible weakness with no demonstrated reachable path is a potential risk. Record a security risk as a finding with its severity.

**Task and finding status.** Use `Pending`, `In progress`, `Blocked`, `Statically remediated`, `Test-verified`, `Expected failure verified`, `Deferred (user-approved)` or `Invalidated`. `Test-verified` means task tests and covering checks passed. Use `Expected failure verified` only under the test-ahead exception in section 1. Close entries under section 1.

**Reporting.** For verification use Passed, Failed, Blocked, Not executed, Deferred or N/A. For the work outcome use Analysis complete, Implementation complete, Review complete, Functionally verified, Awaiting approval or Complete as applicable. Report implementation complete after passing task checks, or state which task checks could not run and why. Follow BACKLOG.md for the finding fields.
