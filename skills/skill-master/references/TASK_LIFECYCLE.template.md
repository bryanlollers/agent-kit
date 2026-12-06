# Task Lifecycle

Read the current stage and exit gate first. Use Sequential execution across actions, and load the named subsections for checkpoints, backtracking, slicing, verification, closure or blockers as those actions arise.

## 1. Task Lifecycle

The lifecycle is **DEFINE → PLAN → BUILD → VERIFY → REVIEW → FINALIZE**. For read-only and operations requests, see **3. Read-only and operations requests**.

### Skill selection

Use Skill Master's routing procedure. When an action changes or audits work covered by additional Best Practices, Skill Master reads the applicable sections and supplies the governing criteria as inputs to the action. When standards conflict, apply the active skill's standards for its goal and record the conflict in the task record.

### Stages

| Stage | Required work |
|---|---|
| **DEFINE** | Establish the requirements, tools and project facts needed for the task. Trace applicable callers, data flow, errors and concurrency in source. Record material constraints, owners and consumers. Before removal, identify what the item does, who depends on it and whether it is approved, defective or obsolete. |
| **PLAN** | Plan work with dependent steps, multiple features or layers, or decisions about contracts, approvals or risks. For a direct change, record the scope, approach and covering check in the task entry. Include applicable contracts, risks and approvals. When the task creates new code, record the files and directories it adds and the feature that owns each. Select checks for the acceptance criteria and consumers even if a suite will run later. |
| **BUILD** | Implement the scoped change, update consumers and preserve unrelated behavior and user work. Apply Framework and library evidence where relevant. Fix in-scope defects, backtrack on invalid assumptions and record unrelated findings. Seek approval for scope expansion. |
| **VERIFY** | Apply **Verification requirements**. For visible runtime changes with a run command in PROJECT.md, observe the change in an isolated local run. If the run needs a database, use one confirmed disposable under AGENTS.md section 3. Exercise in-scope migrations on a confirmed disposable database. Use Backtracking for unexpected failures. |
| **REVIEW** | For every file change, hand off the full diff and verification evidence for an engineering verdict against the spec and applicable rules. Apply security review under EVIDENCE_AND_REPORTING.md section 4 and any separate reviewer requirement under AGENTS.md. Use Backtracking for authorized corrections. Record the engineering verdict and establish the applicable full-suite decision. |
| **FINALIZE** | Check requested documentation against current behavior and run applicable checks. Apply AGENTS.md section 3 to requested repository, release or deployment actions and record each outcome. Complete applicable outstanding actions before evaluating **Closure requirements**. |

**Framework and library evidence.** Before implementing a change that depends on framework or library behavior, apply AGENTS.md section 7. Record the version from project evidence and what the relevant official documentation confirms, with a link. Mark any version or behavior you cannot establish as `Unverified`. When the request and project sources leave a technical detail unspecified or you are unsure about it, check the applicable official documentation before choosing an implementation. Record direct links and what they support using the same evidence rules. Keep compatible project conventions and handle confirmed conflicts under AGENTS.md sections 2 and 3.

**Shared API contracts.** Record new or changed shared API contracts before dependent implementation, with methods and paths, request and response shapes, errors, authentication and access requirements.

### Sequential execution

A task runs one applicable action at a time. Once an action starts, resolve it and record its outcome before starting the next applicable action in the same task. If the action is blocked, pause the task and record the blocker and return point. Independent authorized work outside that task may continue. Before leaving a stage, meet and record its applicable exit gates.

| Step | Exit gate |
|---|---|
| **DEFINE** | Record the outcome, acceptance criteria, scope, material exclusions and assumptions, and security-sensitive areas or None (EVIDENCE_AND_REPORTING.md section 4). Resolve blocking choices under AGENTS.md section 2. For a new application, read the new-project Best Practices for each implied layer and record the defaults used. |
| **PLAN**, when applicable | Record the approach and checks. For a new application or work with dependent steps, map acceptance criteria to ordered steps or slices, with owner layers, checks and exclusions. Update Security-sensitive when the plan changes the areas touched. |
| **BUILD**, per slice | Code and tests are complete for the slice under Slices below. |
| **VERIFY**, per slice | The slice meets the slice-level definition of done. |
| **VERIFY**, task | Integrated task and covering checks satisfy **Verification requirements**. |
| **REVIEW** | Record the required engineering verdict with no unresolved in-scope blockers and the applicable full-suite decision with its reason. When the Security-sensitive field isn't None, record the threat model for each listed area and the security review findings. |
| **FINALIZE** | Record current evidence for all applicable final actions, then apply **Closure requirements** to the task entry. |

- Resolve a failed gate inside its own step when the cause is local to it: fix, rerun and record the result.

#### Checkpoints

Create a harness checkpoint for new applications, work with dependent slices or material recovery risk, and unfinished work that crosses a session, context or authorization boundary. Create it as soon as a condition applies.

#### Backtracking

- **Route the next action.** Use **Stage transitions** for failures, evidence gaps and authorized corrections. For an undiagnosed bug, record the symptom and expected behavior at intake. Plan and build the fix only after reproducing and diagnosing the failure. Revisit any plan the diagnosis invalidates. Resolve blocking choices and scope changes under AGENTS.md section 2.
- **Record and resume.** Log the failure or gap, known cause, return stage and attempt number. Update Current stage. If required verification evidence is invalidated, preserve the earlier results as history and set Status to `In progress` or `Blocked` as applicable. Restore `Test-verified` only after current task and covering checks pass. Repeat applicable VERIFY and REVIEW checks before resuming FINALIZE.
- **Stop repeated backtracks.** Return for the same unresolved gate only if material new evidence, a relevant source or environment change, or an untried authorized action could resolve it. Apply this across stage and skill changes, even if diagnostics or an individual check passed. If blocked, follow the blocker rules below and record what would allow work to resume.
- **Honor exit gates.** Skip a gate only on the user's explicit instruction and record it in the entry.

### Slices

The skill doing the work slices it when it is too large to verify as one step, using the size limits in its plan. No separate skill orders or accepts slices.

- Keep slices under one backlog ID and plan. Keep one ID for one outcome. Use separate entries for parts that need separate acceptance, scheduling or prerequisites. Apply the intake procedure and review the parts separately.
- Give each slice a coherent result verifiable at its boundary: a workflow or interaction for client changes, a use case or endpoint for server changes, a rule or business outcome for domain changes.
- Build source changes before their dependent consumers. If an artifact or adapter owned by a later BUILD skill blocks a consumer, put it in an earlier prerequisite slice. Verify that slice at its boundary and check the consumer once its slice is built. Keep the code coherent between slices.
- Repeat BUILD and VERIFY for each slice, one layer at a time. Meet the slice gates and record results before starting the next slice. Pause remaining slices if a required check is blocked or deferred.
- Check interactions across completed slices against the task's acceptance criteria before task VERIFY.

### Verification requirements

Apply the verification limits in AGENTS.md section 5.

- **Task checks.** In VERIFY, run the task tests and the affected type, lint and format checks. Fix unexpected failures the change caused within scope and rerun the affected checks. Record `Test-verified` when task and covering checks pass. Apply the test-ahead exception below when applicable.
- **Current evidence.** Record the source and behavior each check and review covered. Refresh checks, reviews and full-suite decisions affected by later changes to code, contracts or prerequisites. Do this before starting dependent work, running shared checks or closing an entry, including when later work affects a completed slice.
- **Full suite.** Use the decision recorded by **code-review-and-quality**. Record the requirement separately from check results. Route shared checks to **code-review-and-quality** and release-candidate checks to **repository-and-release**. Record failures before changing skills, and resume outstanding checks with the skill that started them.
- **Test ahead of a fix.** For an entry whose deliverable is a regression test ahead of a separately tracked fix, record `Expected failure verified` when the test fails for the expected reason. That result satisfies the passing-check requirements in task VERIFY, the definition of done, and closure for this test only. All other applicable checks and closure requirements still apply. The fix's entry depends on the test entry and must show the regression test passing.

If a suite failure is traced to a task's change, set the task to `In progress`. After an authorized fix, repeat its covering checks and applicable review, then rerun required checks against the corrected source.

Use **debugging-and-diagnostics** for unexplained suite failures. When its attempt limit is reached and no correction can proceed, keep affected entries open with the recorded failure and return condition. Treat those checks as outstanding until that condition is met.

Continue any authorized work that becomes actionable. Give one final report once no actionable work or ready required checks remain. Include the assumptions used and the recorded findings, checks and closure results that apply.

### Closure requirements

Apply the task closure restriction in AGENTS.md section 1. Use current recorded evidence that the authorized entry passed its task and covering checks, meets the definition of done, has the required engineering verdict with no unresolved in-scope blockers, has a final applicable full-suite decision, and has complete dependencies. When the suite is required, record a passing run on the final source that covers the entry and its prerequisites. Apply the test-ahead exception under **Verification requirements** when applicable.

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

## 3. Read-only and operations requests

| Step | READ-ONLY | OPERATIONS |
|---|---|---|
| When | Changes no project files; records findings and diagnosed causes in BACKLOG.md: audits, analysis, diagnosis, explanations, status and readiness questions | Changes only repository or environment state, version files and the changelog as part of a release: commits, pushes, pull requests, merges, tags, releases, deployments, rollbacks, restarts and scaling |
| Backlog entry (BACKLOG.md) | Audit findings and diagnosed causes as `REVIEW-NNN`; none for other questions | Short entry with class `RELEASE` or `OPS` under Backlog Management's BACKLOG_INTAKE.md section 2 |
| Stage duties (TASK_LIFECYCLE.md section 1) | Answer, diagnose or review as requested. Apply intake when a record is required and route any closure through FINALIZE | Record the request, confirm the target and starting state, and apply the approval rules before the operation. Check and record the result. |
| Approvals | Follow AGENTS.md sections 2 and 5 for reading and verification, including section 3 authorization for restricted actions | Each outward action under AGENTS.md section 3, after a state check |
| Report | Findings or the answer | Each action and its status |

## Handover

Apply BEST_PRACTICES.md section 2 and the **Sequential execution** and **Current evidence** rules above. Use the outgoing skill's reporting navigation to capture its result and the evidence the next action needs. Use **Stage transitions** when the result changes the route. For persistent recovery, follow the harness README. Preserve the existing task record and authorization; a handover does not authorize new work.

## Stage transitions

Use the current stage's column to route the next action. Apply the backtracking, authorization, and closure rules in TASK_LIFECYCLE.md and AGENTS.md.

| Destination | From VERIFY | From REVIEW | From FINALIZE |
|---|---|---|---|
| **DEFINE** | A requirement, acceptance criterion, or assumption is wrong, or a choice blocks progress. | Review identifies a problem with the requirements or a blocking choice. | A final check exposes a problem with the requirements or a blocking choice. |
| **PLAN** | The approach, dependency order, or a plan step is wrong. | Review identifies a flaw in the approach or plan. | A final check shows the plan needs correction. |
| **BUILD** | Fix an in-scope defect or add or correct a covering check. | Address an in-scope defect or an inadequate check found in review. | A final check uncovers an in-scope defect or a check that needs to be added or corrected. |
| **VERIFY** | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. |
| **REVIEW** | Advance after applicable checks pass. Route a required separate verdict on available evidence under **Blocked or deferred checks** when a check cannot run. | Complete remaining reviews and finalize the full-suite decision. | Refresh review evidence affected by final changes or completed checks. If verification needs updating first, route to VERIFY. |
| **FINALIZE** | Proceed through REVIEW first. | Advance when the applicable exit gates are met. | Continue applicable final actions and close the entry once closure requirements are met. |

Use **debugging-and-diagnostics** for unexplained failures routed to VERIFY. When DEFINE resolves a blocking choice, revisit any affected requirements or plan before resuming at the recorded return point.
