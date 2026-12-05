# Workflow

Use this workflow with [AGENTS.md](../../AGENTS.md) for task execution, backlog intake, tiers and reporting terms.

## 1. Task Lifecycle

The lifecycle is **DEFINE → PLAN → BUILD → VERIFY → REVIEW**. Use section 3 to size the work in each stage.

### Skill selection

After intake, unless the request is READ-ONLY or OPERATIONS, profile or re-detect PROJECT.md as its maintenance section describes. Choose each skill by its description and its **When to Use** section, and load it only in a stage its **Load Conditions** list. Load the skills the plan identifies for the step, up to three, with their applicable Best Practices, and inspect source or failure evidence when the boundary is unclear. When a skill changes or audits code or setup that another skill's **When to Use** covers, also read the applicable sections of that skill's Best Practices, as standards for the work. When the two standards conflict, follow the loaded skill's standards for its goal and record the conflict in the task record. If neither the source nor PROJECT.md shows whether the affected code runs in the client, profile that part of PROJECT.md before choosing the skill. If the profile still can't settle it, or source evidence doesn't settle which skill fits during BUILD, load together every skill whose **When to Use** conditions the source doesn't rule out, up to three, within the task's scope. Keep the task ID, scope and session claim when changing skills. Record the stage, next action and evidence needed to continue.

### Stages

| Stage | Required work |
|---|---|
| **DEFINE** | Before changing anything, record the outcome, testable acceptance criteria, scope, non-goals, constraints, owners and consumers in the backlog. Trace callers, data flow, errors and concurrency in source. Before removal, identify what the item does, who depends on it and whether it is approved, defective or obsolete. Resolve ambiguity from source or record the conservative interpretation. |
| **PLAN** | Record the approach, affected contracts, dependency order, risks, approvals and task checks. When the task creates new code, record the files and directories it adds and the feature that owns each. Select checks for the acceptance criteria and consumers even if a suite will run later. Size the plan to the tier. |
| **BUILD** | Implement the scoped change with the applicable skill and update its consumers. Preserve unrelated behavior and user work. Fix in-scope defects, return to DEFINE or PLAN for invalid assumptions, and record unrelated findings. Seek approval for necessary scope expansion. |
| **VERIFY** | Run task and covering checks. When the change has visible runtime behavior and PROJECT.md records a run command, run the application locally in an isolated environment and observe the change. Diagnose failures, make authorized corrections and rerun affected checks. Return to PLAN if the approach is invalidated. Set `Test-verified` when task checks pass. Follow the blocker rules below. |
| **REVIEW** | Compare the full diff with the spec and applicable rules. Return to BUILD and VERIFY for authorized corrections. Record the outcome and full-suite decision. |

For analysis or audit, use DEFINE and REVIEW and record findings. For documentation, combine DEFINE and PLAN where practical.

### Verification and closure

Apply the verification limits in AGENTS.md section 5.

- **Task checks.** In VERIFY, run the task tests and the affected type, lint and format checks. Fix failures the change caused within scope and rerun the affected checks.
- **Current evidence.** Record the source and behavior each check and review covered. Before starting dependent work, running shared checks or closing an entry, refresh any check, review or full-suite decision that later changes to code, contracts or prerequisites affect.
- **Full suite.** Record the requirement at intake and finalize it during REVIEW (section 2). Run required whole-project checks after actionable implementation and review in scope finish, or earlier when a prerequisite check unblocks authorized work. Use **code-review-and-quality** for shared runs and **repository-and-release** at the release verification step. Record failures before changing skills, and resume each outstanding check with the skill that started it.
- **Closure.** Close an authorized entry when its task checks pass, its required review has no unresolved in-scope blockers, its full-suite decision is final and its dependencies are complete. When the suite is required, a passing run must cover the entry and its prerequisites.
- **Test ahead of a fix.** A regression test written ahead of a fix is verified when it fails for the expected reason. Its entry closes with that result, and the fix's entry depends on it.

If a suite failure is traced to a task's change, set the task to `In progress`. After an authorized fix, repeat its covering checks and applicable review, then rerun required checks against the corrected source.

Use **debugging-and-diagnostics** for unexplained suite failures. When its attempt limit is reached and no correction can proceed, keep affected entries open with the recorded failure and return condition. Treat those checks as outstanding until that condition is met.

Continue any authorized work that becomes actionable. Give the final report once no actionable work or ready required checks remain.

### Blocked or deferred checks

Apply the stop conditions and verification limits in AGENTS.md sections 2 and 5. Keep the outstanding checks, dependencies and remaining work in the existing entry.

- **Blocked:** Preserve the work, set `Blocked` and record the return point. When unblocked, set `In progress` and resume the check. Other independent authorized work may continue.
- **User-deferred:** Wait for explicit resumption or cancellation. Keep dependent work on hold until its required checks pass.
- **Suite blocker:** Record each blocked suite check with its affected IDs and return point. Keep affected entries open, preserve their individual statuses and existing completion records, and report outstanding blockers before pausing. Clear the blocker when the check returns a passing or failing result, and keep failed results visible until there is new evidence.

## 2. Backlog intake

Record entries in the formats in BACKLOG.md.

### Intake and identity

- Record requested project work before starting it as `TASK-NNN`. Its scope comes from the request. Record findings from a requested review or audit as `REVIEW-NNN` and keep them `Pending` until remediation is authorized. Keep questions and unrelated observations out of the active task list.
- For each prefix, assign new numbers above the highest already issued, including IDs in completion summaries, dependency references and known archives. Keep completed prerequisite IDs traceable in completion summaries.
- Give each new task, finding and split part its own `Entry UUID`. Generate one with `node -p "require('node:crypto').randomUUID()"`. Preserve the UUID when renumbering an existing entry. Fill missing UUIDs when updating or claiming older entries and before writing UUID-based checkpoints.
- Add applicable current fields to older entries and preserve approved scope, IDs, session claims, evidence and blockers. Record unknowns as outstanding.
- Size intake to the tier in section 3. For a Small task, record the one-line entry and check only the session claims and prerequisites that touch its files. Run the full readiness checks for Medium and Full entries.
- If the tier depends on an undiagnosed cause, record a provisional tier and confirm it after DEFINE.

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
| `RELEASE` | Versioning, packaging and release preparation | Require passing whole-project checks for a candidate that ships code, at the release verification step. |

Record `Required`, `Not required` or `Decide at REVIEW` with a reason. Use `Decide at REVIEW` when impact is unclear. Keep the requirement separate from actual results. For a shared run, record the covered IDs and tested revision or snapshot.

### Closure records and recovery

- Record failed, blocked or deferred checks, remaining work and the return point in the existing entry.
- Close in dependency order under section 1. A read-only audit uses its review and requested checks as evidence. Record removed IDs and dispositions in one-line summaries so prerequisite references remain traceable. Reconcile `Invalidated` entries only within the recorded scope.
- Preserve archive sources. Keep recoverable work in **Recovered backlog entries for review** with its source, original ID or heading, UUID if present, remaining scope, dependencies and recorded status. Register approved recovered work as a new entry with a new ID and UUID and link it to the source. Treat old statuses, checks and checkpoints as historical evidence.

## 3. Task tiers

State the tier and reason when starting any task that changes files. Apply the tier's stage duties and approval gates. A request that changes no files is READ-ONLY or OPERATIONS instead.

| Step | Small | Medium | Full |
|---|---|---|---|
| Review | Own full diff review | Own full diff review after task tests pass; **code-review-and-quality** verdict if they couldn't run | **code-review-and-quality** verdict |
| Backlog entry (BACKLOG.md) | One line | Short entry | Full entry |
| Stages (section 1) | Combine DEFINE through BUILD in one pass, then VERIFY and REVIEW | All; keep PLAN brief | All |
| Harness checkpoint | Only if the session ends mid-task | Only if the task spans sessions | Yes |
| Report | Two or three lines | Short | Full |

### Read-only and operations requests

| Step | READ-ONLY | OPERATIONS |
|---|---|---|
| When | Changes no project files; records findings and diagnosed causes in BACKLOG.md: audits, analysis, diagnosis, explanations, status and readiness questions | Changes only repository or environment state, version files and the changelog as part of a release: commits, pushes, pull requests, merges, tags, releases, deployments, rollbacks, restarts and scaling |
| Backlog entry (BACKLOG.md) | Audit findings and diagnosed causes as `REVIEW-NNN`; none for other questions | Short entry with class `RELEASE` |
| Stages (section 1) | DEFINE and REVIEW | DEFINE, BUILD, VERIFY and REVIEW |
| Approvals | None; the request authorizes reading and running local checks that change no files | Each outward action under AGENTS.md section 3, after a state check |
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
| Small | Rename the variable `s` to `sum` in `src/cart.js`. | One file; behavior unchanged, even inside money code |
| Small | Fix the typo in the login error message. | Wording only; authentication behavior unchanged |
| Small | Add a test proving `total()` returns 0 for an empty cart. | The task adds one test |
| Small | Bump the copyright year in the footer component. | One layer of one feature |
| Medium | Extract the cart's price formatting into a helper used across the cart screens. | A new abstraction inside one feature |
| Medium | Add a loading spinner to the checkout page while the order submits. | Client layer only; no API change |
| Medium | Refactor the order repository to use the query builder. | One layer, many files, same results for callers |
| Medium | Add a date-formatting library to the reports feature. | A new dependency used only inside that feature |
| Medium | Build a simple contacts list app in this empty folder. | A new application; one client layer, so not Full |
| Full | Round `total()` to two decimals. | Changes money behavior |
| Full | Add a `discount` field to the order API response. | Changes a public API contract |
| Full | Add a `status` column to the orders table. | Needs a migration rollback |
| Full | Let admins impersonate users. | Changes authorization behavior across layers |
| Full | Move logging to a shared library used by every service. | A dependency shared across features |
| Full | Fix this, and have it reviewed separately. | The user asks for a separate reviewer |
| Full | Rename `price` to `amount` in the order API. | Changes a public API contract, whatever the size |
| Full (provisional) | Speed up the cart page. | Scope and risk aren't established until the cause is found |

<a id="5-evidence-severity-and-status"></a>

## 4. Evidence, severity and status

**Evidence.** Confirmed means sufficient evidence. Observed means seen in source with uncertain impact. Inferred means reasoned from available evidence. Potential risk means a plausible failure path needing investigation. Unverified means insufficient evidence. Distinguish source observations from runtime results. A cause is recorded when the task record cites the evidence that locates it, such as a reproduction, a source location or a log.

**Severity.** Use Critical for a credible severe breach, irreversible data loss or systemic integrity failure. Use High for a material correctness, security, authorization, architectural or business-rule violation. Use Medium for a bounded issue with demonstrated impact, Low for a minor concrete violation, and Observation for an improvement or open concern. Record the evidence separately.

**Task and finding status.** Use `Pending`, `In progress`, `Blocked`, `Statically remediated`, `Test-verified`, `Deferred (user-approved)` or `Invalidated`. `Test-verified` means task tests and covering checks passed. Close entries under section 1.

**Reporting.** For verification use Passed, Failed, Blocked, Not executed, Deferred or N/A. For the work outcome use Analysis complete, Implementation complete, Review complete, Functionally verified, Awaiting approval or Complete as applicable. Report implementation complete after passing task checks, or state which task checks could not run and why. Follow BACKLOG.md for the finding fields.
