# Workflow

Use this workflow with [AGENTS.md](../../AGENTS.md) for task execution, backlog intake and reporting terms.

## 1. Task Lifecycle

The lifecycle is **DEFINE → PLAN → BUILD → VERIFY → REVIEW → FINALIZE**. For read-only and operations requests, see section 3.

### Skill selection

Use the routing procedure in Skill Master. When an action changes or audits work covered by additional Best Practices, read their applicable sections as standards. When standards conflict, follow the loaded skill's standards for its goal and record the conflict in the task record.

### Stages

| Stage | Required work |
|---|---|
| **DEFINE** | Establish the requirements, tools and project facts needed for the task. Trace applicable callers, data flow, errors and concurrency in source. Record material constraints, owners and consumers. Before removal, identify what the item does, who depends on it and whether it is approved, defective or obsolete. |
| **PLAN** | Plan work with dependent steps, multiple features or layers, or decisions about contracts, approvals or risks. For a direct change, record the scope, approach and covering check in the task entry. Include applicable contracts, risks and approvals. When the task creates new code, record the files and directories it adds and the feature that owns each. Select checks for the acceptance criteria and consumers even if a suite will run later. |
| **BUILD** | Implement the scoped change, update consumers and preserve unrelated behavior and user work. Apply Framework and library evidence where relevant. Fix in-scope defects, backtrack on invalid assumptions and record unrelated findings. Seek approval for scope expansion. |
| **VERIFY** | Apply **Verification**. For visible runtime changes with a run command in PROJECT.md, observe the change in an isolated local run. If the run needs a database, use one confirmed disposable under AGENTS.md section 3. Exercise in-scope migrations on a confirmed disposable database. Use Backtracking for unexpected failures. |
| **REVIEW** | For every file change, hand off the full diff and verification evidence for an engineering verdict against the spec and applicable rules. Apply security review under section 4 and any separate reviewer requirement under AGENTS.md. Use Backtracking for authorized corrections. Record the outcome and full-suite decision. |
| **FINALIZE** | Check requested documentation against current behavior and run applicable checks. Apply AGENTS.md section 3 to requested repository, release or deployment actions and record each outcome. |

**Framework and library evidence.** Before implementing a change that depends on framework or library behavior, apply AGENTS.md section 7. Record the version from project evidence and what the relevant official documentation confirms, with a link. Mark any version or behavior you cannot establish as `Unverified`. When the request and project sources leave a technical detail unspecified or you are unsure about it, check the applicable official documentation before choosing an implementation. Record direct links and what they support using the same evidence rules. Keep compatible project conventions and handle confirmed conflicts under AGENTS.md sections 2 and 3.

**Shared API contracts.** Record new or changed shared API contracts before dependent implementation, with methods and paths, request and response shapes, errors, authentication and access requirements.

### Sequential execution

A task runs one applicable action at a time. Once an action starts, resolve it and record its outcome before starting the next applicable action in the same task. If the action is blocked, pause the task and record the blocker and return point. Independent authorized work outside that task may continue. Before leaving a stage, meet and record its applicable exit gates.

| Step | Exit gate |
|---|---|
| **DEFINE** | Record the outcome, acceptance criteria, scope, material exclusions and assumptions, and security-sensitive areas or None (section 4). Resolve blocking choices under AGENTS.md section 2. For a new application, read the new-project Best Practices for each implied layer and record the defaults used. |
| **PLAN**, when applicable | Record the approach and checks. For a new application or work with dependent steps, map acceptance criteria to ordered steps or slices, with owner layers, checks and exclusions. Update Security-sensitive when the plan changes the areas touched. |
| **BUILD**, per slice | Code and tests are complete for the slice under Slices below. |
| **VERIFY**, per slice | The slice meets the slice-level definition of done. |
| **VERIFY**, task | Integrated task and covering checks satisfy **Verification**. |
| **REVIEW** | The required review has no unresolved in-scope blockers. When the Security-sensitive field isn't None, record the threat model for each listed area and the security review findings. |
| **FINALIZE** | Record current evidence for documentation and action outcomes. The skill handling the last applicable action before closure returns control and the recorded evidence to **Skill Master** for routing under **Closure** below. |

- Resolve a failed gate inside its own step when the cause is local to it: fix, rerun and record the result.

#### Checkpoints

Create a harness checkpoint for new applications, work with dependent slices or material recovery risk, and unfinished work that crosses a session, context or authorization boundary. Create it as soon as a condition applies.

#### Backtracking

- **Route the next action.** Use Skill Master's **Stage transitions** for failures, evidence gaps and authorized corrections. For an undiagnosed bug, record the symptom and expected behavior at intake. Plan and build the fix only after reproducing and diagnosing the failure. Revisit any plan the diagnosis invalidates. Resolve blocking choices and scope changes under AGENTS.md section 2.
- **Record and resume.** Log the failure or gap, known cause, return stage and attempt number. Update Current stage. If required verification evidence is invalidated, preserve the earlier results as history and set Status to `In progress` or `Blocked` as applicable. Repeat applicable VERIFY and REVIEW checks before resuming FINALIZE.
- **Stop repeated backtracks.** Return for the same unresolved gate only if material new evidence, a relevant source or environment change, or an untried authorized action could resolve it. Apply this across stage and skill changes, even if diagnostics or an individual check passed. If blocked, follow the blocker rules below and record what would allow work to resume.
- **Honor exit gates.** Skip a gate only on the user's explicit instruction and record it in the entry.

### Slices

The skill doing the work slices it when it is too large to verify as one step, using the size limits in its plan. No separate skill orders or accepts slices.

- Keep every slice under the task's one backlog ID and plan. Use the split criteria in section 2 only when a part needs a separately tracked outcome or prerequisite.
- Give each slice a coherent result verifiable at its boundary: a workflow or interaction for client changes, a use case or endpoint for server changes, a rule or business outcome for domain changes.
- Build source changes before their dependent consumers. If an artifact or adapter owned by a later BUILD skill blocks a consumer, put it in an earlier prerequisite slice. Verify that slice at its boundary and check the consumer once its slice is built. Keep the code coherent between slices.
- Repeat BUILD and VERIFY for each slice, one layer at a time. Meet the slice gates and record results before starting the next slice. Pause remaining slices if a required check is blocked or deferred.
- Check interactions across completed slices against the task's acceptance criteria before task VERIFY.

### Verification

Apply the verification limits in AGENTS.md section 5.

- **Task checks.** In VERIFY, run the task tests and the affected type, lint and format checks. Fix unexpected failures the change caused within scope and rerun the affected checks. Record task and covering check results as verification evidence. Apply the test-ahead exception below when applicable.
- **Current evidence.** Record the source and behavior each check and review covered. Refresh checks, reviews and full-suite decisions affected by later changes to code, contracts or prerequisites. Do this before starting dependent work, running shared checks or closing an entry, including when later work affects a completed slice.
- **Full suite.** Use the decision recorded by **code-review-and-quality**. Record the requirement separately from check results. Route shared checks to **code-review-and-quality** and release-candidate checks to **repository-and-release**. Record failures before changing skills, and resume outstanding checks with the skill that started them.
- **Test ahead of a fix.** For an entry whose deliverable is a regression test ahead of a separately tracked fix, record `Expected failure verified` when the test fails for the expected reason. That result satisfies the passing-check requirements in task VERIFY, the definition of done, and closure for this test only. All other applicable checks and closure requirements still apply. The fix's entry depends on the test entry and must show the regression test passing.

If a suite failure is traced to a task's change, set the task to `In progress`. After an authorized fix, repeat its covering checks and applicable review, then rerun required checks against the corrected source.

Use **debugging-and-diagnostics** for unexplained suite failures. When its attempt limit is reached and no correction can proceed, keep affected entries open with the recorded failure and return condition. Treat those checks as outstanding until that condition is met.

Continue any authorized work that becomes actionable. Give one final report once no actionable work or ready required checks remain. Include the assumptions used and the recorded findings, checks and closure results that apply.

### Closure

During FINALIZE, **Skill Master** determines readiness from current recorded evidence after all other applicable lifecycle requirements are satisfied. An authorized entry is ready when its task and covering checks pass, it meets the definition of done, its required review has no unresolved in-scope blockers, its applicable full-suite decision is final and its dependencies are complete. When the suite is required, a passing run on the final source must cover the entry and its prerequisites. Apply the test-ahead exception under **Verification** when applicable.

Once these prerequisites are met, **Skill Master** records `Ready for closure` and routes the closure action. Only **Backlog Management** closes backlog entries. If a prerequisite becomes outstanding before closure, return the entry to the applicable active status under section 4 and route the outstanding action.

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
- **Review while VERIFY is blocked.** If a required task check cannot run, record its blocker and VERIFY return point, then allow the required separate engineering review of available evidence. Keep verification and closure outstanding. Record the review verdict and refresh any review evidence affected when verification resumes.
- **User-deferred:** Wait for explicit resumption or cancellation. Keep dependent work on hold until its required checks pass.
- **Suite blocker:** Record each blocked suite check with its affected IDs and return point. Keep affected entries open, preserve their individual statuses and existing completion records, and report outstanding blockers before pausing. Clear the blocker when the check returns a passing or failing result, and keep failed results visible until there is new evidence.

## 2. Backlog intake

Record entries in the formats in BACKLOG.md.

### Intake and identity

- Record requested project work before starting it as `TASK-NNN`. Its scope comes from the request. Record findings from a requested review or audit as `REVIEW-NNN` and keep them `Pending` until remediation is authorized. Keep questions and unrelated observations out of the active task list.
- For each prefix, assign new numbers above the highest already issued, including IDs in completion summaries, dependency references and known archives. Keep completed prerequisite IDs traceable in completion summaries.
- Give each new task, finding and split part its own `Entry UUID`. Generate one with `node -p "require('node:crypto').randomUUID()"`. Preserve the UUID when renumbering an existing entry. Fill missing UUIDs when updating or claiming older entries and before writing UUID-based checkpoints.
- Add applicable current fields to older entries and preserve approved scope, IDs, session claims, evidence and blockers. Record unknowns as outstanding.
- When work needs clarification, record provisional intake first. Capture the request, known scope, unresolved choices and next clarification action. Resume the same entry and confirm scope and acceptance criteria before leaving DEFINE.
- Check the session claims, prerequisites and blockers relevant to the recorded scope. Refresh readiness as the scope becomes clear.

### Readiness and dependencies

- Stay within named work. When asked to choose, select the highest-priority actionable entry in scope. Check authorization, prerequisites, blockers and session claims. Readiness questions are read-only.
- Claim authorized work by recording the session and setting `In progress`. Keep the same entry and claim when changing skills. Update the stage and next action. Avoid concurrent work on overlapping files or responsibilities.
- Record prerequisite IDs and the evidence needed to start dependent work, and check that the evidence is still current (section 1). If current review and passing task checks suffice, dependent work can start while a prerequisite awaits the suite. Apply **Closure** in section 1 after the prerequisites are complete.
- Keep one ID for one outcome. Split work that needs separate acceptance, scheduling or prerequisites. Record the outcome, checks, prerequisite IDs, class and `Split from` reference for each part. Parts inherit approved scope. Remediation findings still need authorization. Review parts separately and assign combined checks to the integrating part.

### Task classes

| Class | Work |
|---|---|
| `DOCS` | Documentation-only changes. Classify generator or installer code changes separately. |
| `AUDIT` | Read-only review or investigation. |
| `TEST` | Tests, fixtures or test infrastructure. |
| `CHANGE` | Implementation, fixes and refactors. |
| `RELEASE` | Repository actions, versioning, packaging, and preparation or rollout of a release. |
| `OPS` | Operating or restoring an existing environment, such as restarts, scaling or standalone recovery rollbacks. |

Classify by the primary requested outcome. A rollback carried out as part of a release plan stays in `RELEASE`. A standalone rollback requested to restore service is `OPS`. Apply the split rules above when outcomes need separate tracking.

### Closure records and recovery

- Record failed, blocked or deferred checks, remaining work and the return point in the existing entry.
- Close in dependency order under **Closure** in section 1. A read-only audit uses its review and requested checks as evidence. Record removed IDs and dispositions in one-line summaries so prerequisite references remain traceable. Reconcile `Invalidated` entries only within the recorded scope.
- Keep validly closed tasks closed. Give each authorized follow-up or regression fix a new task ID and UUID. Reference the original task ID and preserve its completion summary.
- Reopen a task only when evidence shows that it failed to meet its original closure criteria at the time it closed. Restore the active entry with the same ID, UUID and approved scope, set it to `In progress`, and record why it reopened and the next action. Keep the earlier completion summary as historical evidence and mark it superseded. Apply the readiness and dependency rules before resuming affected work.
- Preserve archive sources. Keep recoverable work in **Recovered backlog entries for review** with its source, original ID or heading, UUID if present, remaining scope, dependencies and recorded status. Register approved recovered work as a new entry with a new ID and UUID and link it to the source. Treat old statuses, checks and checkpoints as historical evidence.

## 3. Read-only and operations requests

| Step | READ-ONLY | OPERATIONS |
|---|---|---|
| When | Changes no project files; records findings and diagnosed causes in BACKLOG.md: audits, analysis, diagnosis, explanations, status and readiness questions | Changes only repository or environment state, version files and the changelog as part of a release: commits, pushes, pull requests, merges, tags, releases, deployments, rollbacks, restarts and scaling |
| Backlog entry (BACKLOG.md) | Audit findings and diagnosed causes as `REVIEW-NNN`; none for other questions | Short entry with class `RELEASE` or `OPS` under section 2 |
| Stage duties (section 1) | Answer, diagnose or review as requested. Apply intake and route closure under **Closure** in section 1 when a record is required | Record the request, confirm the target and starting state, and apply the approval rules before the operation. Check and record the result. |
| Approvals | Follow AGENTS.md sections 2 and 5 for reading and verification, including section 3 authorization for restricted actions | Each outward action under AGENTS.md section 3, after a state check |
| Report | Findings or the answer | Each action and its status |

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

**Task and finding status.** Use `Pending`, `In progress`, `Blocked`, `Statically remediated`, `Ready for closure`, `Expected failure verified`, `Deferred (user-approved)` or `Invalidated`. Keep tasks `In progress` through BUILD, VERIFY, REVIEW and outstanding finalization actions, subject to the applicable blocker, deferral, invalidation and test-ahead rules. Use `Expected failure verified` only under the test-ahead exception in section 1.

`Ready for closure` means the entry is still active and awaits formal closure under **Closure** in section 1. When reconciling a legacy `Test-verified` entry, keep its recorded checks as historical verification evidence and set the status from current evidence and outstanding work.

**Reporting.** Size the report to the changes, evidence and outstanding actions. State what was checked and record blockers under section 1. For verification use Passed, Failed, Blocked, Not executed, Deferred or N/A. For the work outcome use Analysis complete, Implementation complete, Review complete, Functionally verified, Awaiting approval or Complete as applicable. Use Complete for a backlog entry after formal closure. Report implementation complete after passing task checks, or state which task checks could not run and why. Follow BACKLOG.md for the finding fields.
