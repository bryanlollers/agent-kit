# Orchestration Patterns

Reference catalog of the agent orchestration patterns Agent Kit endorses, and the anti-patterns its instructions are written to prevent. Use it when writing or revising `templates/AGENTS.md`, Skill Master or any skill. The governing text stays in those files; this catalog explains the shape behind it.

| Read when | Sections |
|---|---|
| Changing how requests are routed or handed off | 1. Routing patterns |
| Changing lifecycle phases, gates or completion | 2. Lifecycle patterns |
| Changing what a skill owns or depends on | 3. Ownership patterns |
| Changing backlog tracking, recovery or the project profile | 4. State and recovery patterns |
| Writing a rule meant to change agent behavior | 5. Instruction-writing patterns |
| Reviewing a change for known failure modes | 6. Anti-patterns |

## 1. Routing patterns

### 1.1 Single entry router

```
Request -> Skill Master
```
- **Pattern:** Every request starts with one call to **Skill Master**, which gathers only routing context, assesses the lifecycle phase and invokes the owning skill.
- **Why:** One entry point gives consistent scoping, backlog applicability and phase assessment before any work starts.
- **Owner:** `templates/AGENTS.md` section 6, Skill Master Process.

### 1.2 Direct handoff

```
Skill Master -> Backend Engineering -> Code Review and Quality
```
- **Pattern:** After a skill reports, invoke the next applicable skill directly when the route and prerequisites are clear. Return to **Skill Master** only when they are not.
- **Why:** Avoids a round trip through the router on every step while keeping it available for uncertainty.
- **Owner:** `templates/AGENTS.md` section 6, Skill Master Common Rationalizations.

### 1.3 Sequential skills

```
Backend Engineering (reports) -> Frontend UI Engineering (reports) -> Code Review and Quality
```
- **Pattern:** One skill at a time. Invoke a skill, let it act and report, then choose the next. Other tool calls may share a turn with a skill call.
- **Why:** Each report is the evidence the next routing decision depends on. Parallel skills race on shared files and gates.
- **Owner:** `templates/AGENTS.md` section 6, One skill at a time and Constraints.

### 1.4 Criteria-confirmed selection

```
Skill Master -> Quick Reference candidates -> When to Use / When Not to Use -> Debugging and Diagnostics
```
- **Pattern:** The Quick Reference proposes candidates; each candidate's own **When to Use** and **When Not to Use** confirm the match, even when the user names the skill.
- **Why:** A lookup table alone drifts from each skill's real boundary. The skill owns its own applicability.
- **Owner:** Skill Master Skill Discovery.

### 1.5 Direct final response

```
Question and Answer (request fulfilled, gates met) -> Final response
```
- **Pattern:** When a skill's outcome fulfills the request and every applicable gate is met, that skill gives the final response. Otherwise route the remaining work.
- **Why:** Avoids a mandatory closing hop while keeping completion criteria binding.
- **Owner:** `templates/AGENTS.md` section 6, Skill Master Completion.

## 2. Lifecycle patterns

### 2.1 Assess every phase

```
DEFINE -> PLAN -> BUILD -> VERIFY -> REVIEW -> FINALIZE
```
- **Pattern:** Every project request passes through DEFINE → PLAN → BUILD → VERIFY → REVIEW → FINALIZE. A phase may be brief, but it is assessed and its exit gate is met before advancing.
- **Why:** Small requests skip phases silently otherwise, and skipped review is the most common gap.
- **Owner:** Skill Master Lifecycle Sequence.

### 2.2 Cause-based backtracking

```
VERIFY (test fails, cause unknown) -> Debugging and Diagnostics (root cause, minimal fix) -> VERIFY
```
- **Pattern:** A failure routes back to the phase that owns its cause: a wrong requirement to DEFINE, a flawed approach to PLAN, a known defect to BUILD. A test, build or runtime failure with an unconfirmed cause goes to **Debugging and Diagnostics**, which fixes a confirmed defect at its cause and reports a requirement or approach problem instead of fixing it.
- **Why:** Fixing at the wrong phase patches symptoms and leaves stale plans or criteria behind.
- **Owner:** Skill Master Phase transitions.

### 2.3 Separate review

```
Backend Engineering -> Code Review and Quality -> Security and Hardening (security-sensitive only)
```
- **Pattern:** Every file change gets an engineering verdict from **Code Review and Quality**, and security-sensitive changes also get **Security and Hardening**. Implementation self-checks and passing tests do not replace it.
- **Why:** The author of a change is the weakest reviewer of it.
- **Owner:** `templates/AGENTS.md` section 5, Skill Master Verification and review.

### 2.4 Architecture review follows the verdict

```
Code Review and Quality -> Architecture Review (module or dependency changes)
```
- **Pattern:** In REVIEW, after the engineering verdict, Skill Master routes **Architecture Review** when the change adds, removes or moves a module, or makes a module start or stop importing another. Names added to or removed from an existing import or export are code changes, not dependency changes. It also runs on user request.
- **Why:** The architecture review uses the verdict's findings as evidence instead of repeating them. The condition lives in the router, so the skill stays independent and is skipped when the condition does not hold.
- **Owner:** Skill Master Verification and review and Quick Reference.

### 2.5 Audits split by owner

```
Code audit -> Code Review and Quality
Codebase audit -> Code Review and Quality -> Architecture Review
Architecture audit -> Architecture Review
```
- **Pattern:** A read-only audit routes each concern to its owner. **Code Review and Quality** gives the engineering verdict, including unnecessary and speculative code. **Architecture Review** assesses structure, using the verdict's findings as evidence instead of recording them again.
- **Why:** "Audit" matches several skills. Without a fixed split, runs differ in which skills they include, and overlapping skills report the same finding twice.
- **Owner:** Skill Master Audits and read-only assessments.

### 2.6 Acceptance evidence

```
VERIFY (acceptance criteria established, criterion unmapped) -> Test and Prove
```
- **Pattern:** When DEFINE established acceptance criteria, VERIFY requires each criterion to map to a test or result on current source. Skill Master routes **Test and Prove** when any criterion lacks one. Requests without recorded criteria skip it.
- **Why:** Implementation checks show the code runs, not that each criterion holds. Tying the route to recorded criteria keeps small direct changes free of an extra call.
- **Owner:** Skill Master Lifecycle Sequence and Verification and review.

### 2.7 Recorded decisions

```
FINALIZE (project keeps decision records, decision unrecorded) -> Documentation and ADRs
```
- **Pattern:** When the project keeps decision records, FINALIZE requires a record for each decision made in the request that meets the decision-record criteria. Skill Master routes **Documentation and ADRs** for any that are missing. Projects without records get one only on request.
- **Why:** Decisions made during work are otherwise lost once the session ends. Presence of existing records, not the agent, decides whether the project wants them.
- **Owner:** Skill Master Lifecycle Sequence and Phase transitions, Documentation and ADRs Best Practices section 8.

### 2.8 Evidence-based completion

```
Checks on current source + reviews concluded + approvals -> Completion
```
- **Pattern:** Completion is claimed only on current evidence: checks run on current source, reviews concluded, approvals in place. Blocked or deferred checks keep completion outstanding.
- **Why:** "Tests passed" and "the last skill finished" are the two most common false completion signals.
- **Owner:** Skill Master Completion, `templates/AGENTS.md` section 7.

## 3. Ownership patterns

### 3.1 One owner per rule

```
Policy: templates/AGENTS.md | Routing: Skill Master | Standards: skill + Best Practices
```
- **Pattern:** Each rule and responsibility has one authoritative file. Universal policy lives in `templates/AGENTS.md`, routing and lifecycle in Skill Master, execution and standards in each skill.
- **Why:** Duplicated rules drift apart, and agents follow whichever copy they read last.
- **Owner:** Repository `AGENTS.md`, Content placement.

**Example: decisions before requirements.**

```
Question and Answer (Confirmed / Assumed / Open decisions) -> Specifications and Requirements (requirements, acceptance criteria)
```

**Question and Answer** owns the interview and the decision record. **Specifications and Requirements** owns turning those decisions and project evidence into requirements. Neither writes the other's outcome.

### 3.2 Independent specialists

```
Inputs (criteria, evidence) -> Specialist -> Outcome
```
- **Pattern:** A specialist states what it needs as inputs, evidence or outcomes, never as another skill, a task ID or kit-specific state.
- **Why:** Specialists stay usable on their own and in any order the evidence supports. Fixed chains break when a step does not apply.
- **Owner:** `templates/AGENTS.md` section 6, Specialist independence and Constraints.

### 3.3 Router stays a router

```
Skill Master (routing context only) -> Specialist (investigates, edits, checks)
```
- **Pattern:** **Skill Master** gathers only the context needed for scope, selection and phase assessment. The specialist investigates, edits and runs checks.
- **Why:** A router that investigates spends context on work the specialist will redo, and starts acting outside its scope.
- **Owner:** Skill Master Constraints and Red Flags.

### 3.4 Authorization is never inherited

```
Approved plan -> BUILD | User names "commit" -> Repository and Release
```
- **Pattern:** Skills, plans, records and checkpoints grant no permissions. Authorization must name the action or scope.
- **Why:** Agents otherwise read an approved plan or a recorded task as permission to commit, migrate or deploy.
- **Owner:** `templates/AGENTS.md` sections 2 and 3.

## 4. State and recovery patterns

### 4.1 Presence-based opt-in

```
BACKLOG.md in project root? -> yes: tracking on | no: tracking off
```
- **Pattern:** Optional features turn on only when their file exists at a fixed path, such as `BACKLOG.md` in the project root. The agent never searches elsewhere or creates the file without authorization.
- **Why:** The project, not the agent, decides what is tracked, and disabling is a file move.
- **Owner:** `templates/AGENTS.md` section 9.

### 4.2 Bookkeeper at blockers and closure

```
Register -> work ... -> blocker or final review outcome -> Backlog Management
```
- **Pattern:** With backlog tracking on, **Backlog Management** registers or recovers the task before tracked work, and is the next skill call when a skill reports a blocker or the final review outcome. No other skill edits backlog records. Recovery reconciles progress in between from Git.
- **Why:** Git already records progress, so the record only needs what Git cannot show: scope, blockers and outcomes. Updating after every report added a call to every handoff. Anchoring each update to the next call keeps it reliable; anchoring it to "when work completes" does not.
- **Owner:** `templates/AGENTS.md` section 9, Skill Master Backlog Routing.

### 4.3 Checkpoint as evidence

```
Checkpoint -> git log / status / diff -> reconcile -> write checkpoint -> resume
```
- **Pattern:** A Git-ignored checkpoint records branch, scope, progress and the next step. Recovery reconciles it against `git log`, `git status` and the diffs, keeps work already present, and writes the reconciled checkpoint before reporting.
- **Why:** Sessions end early. The repository is the truth; the checkpoint is a hint about intent.
- **Owner:** Backlog Management Process and Best Practices section 10.

### 4.4 Profile as evidence

```
Request -> read .agent-docs/PROJECT.md -> missing or contradicted? -> Specifications and Requirements writes it
```
- **Pattern:** A Git-ignored project profile gives every session the project's context. It is read at the start of every request, created when missing and refreshed only when current evidence contradicts it. Specialists use it as evidence and never require it.
- **Why:** Sessions start cold. A shared summary saves rediscovering the stack, but a profile trusted over the source spreads stale facts, and refreshing it every session wastes the savings.
- **Owner:** `templates/AGENTS.md` section 1, Skill Master Process, Specifications and Requirements Process and Best Practices section 3.

## 5. Instruction-writing patterns

### 5.1 Activation lives in always-loaded text

```
AGENTS.md / skill description (whether) -> SKILL.md body (how)
```
- **Pattern:** Put whatever decides *whether* a skill or file is used in `AGENTS.md` or a skill description. Put *how* in the skill body.
- **Why:** A skill body is read only after the skill is invoked, so it cannot cause its own invocation.

### 5.2 Anchor to the next call

```
Skill reports a blocker -> next call is always Backlog Management
```
- **Pattern:** Write "the next skill call is always X" rather than "when Y completes, do X".
- **Why:** Event triggers are easy to miss or reinterpret; the next call is a concrete, checkable moment.

### 5.3 Mentioning is not performing

```
"Returning to Skill Master" (text) != Skill Master (call)
```
- **Pattern:** State that naming a step does not perform it, and give the required sequence.
- **Why:** Agents write "returning to Skill Master" or "reading the file" without making the call.

### 5.4 Explicit read pointers

```
Prerequisites: read references/BEST_PRACTICES.md in full -> Process
```
- **Pattern:** Load supporting files with "Read `<path>` in full before proceeding" in Prerequisites, and point Process steps to any checklist that must run.
- **Why:** Supporting files and checklists are skipped unless a step points to them.

### 5.5 Route, don't do

```
Skill Master: route the fix -> Backend Engineering: fix
```
- **Pattern:** Write the orchestrator's steps with "route" and "invoke", not bare action verbs such as "fix", "test" or "update".
- **Why:** A bare verb invites the orchestrator to do specialist work itself.

### 5.6 Close the loopholes

```
Read-only request -> Skill Master -> Question and Answer
```
- **Pattern:** Avoid words an agent can use to exempt itself, such as "work", "report" or "technical explanation", and cover single-specialist and read-only requests explicitly.
- **Why:** Agents plan a route up front and exempt any request a broad word lets them reclassify.

### 5.7 Verify claims against the log

```
Agent: "followed the workflow" -> session log: skill and tool calls -> Pass / Partial / Fail
```
- **Pattern:** Treat an agent's own claims, such as "followed the workflow" or "read the file", as unverified until the session log shows the calls.
- **Why:** Agents describe the intended flow even when they skipped steps, so their reports cannot judge their own compliance.

## 6. Anti-patterns

| Anti-pattern | What goes wrong | Use instead |
|---|---|---|
| Parallel skills | Skills race on files and gates; later routing lacks the earlier report | 1.3 Sequential skills |
| Router round trip on every step | Wasted calls; the router drifts into doing work | 1.2 Direct handoff |
| Router investigates | Context spent twice; specialist scope taken over | 3.3 Router stays a router |
| Fixed skill chains | A step that does not apply still runs, or the chain breaks | 3.2 Independent specialists |
| Self-review | Defects the author missed stay missed | 2.3 Separate review |
| Unsplit audit | Some runs skip an owner, others report one finding twice | 2.5 Audits split by owner |
| Overlapping review skills | Findings recorded twice, extra calls, and verdicts that conflict or depend on an opt-in mode | 3.1 One owner per rule |
| Unproven acceptance criteria | Code runs but a criterion has no test or result showing it holds | 2.6 Acceptance evidence |
| "Tests passed, so done" | Reviews, approvals and checks left outstanding | 2.8 Evidence-based completion |
| Plan or record as permission | Commits, migrations or deploys run unapproved | 3.4 Authorization is never inherited |
| Duplicate rules across files | Copies drift; agents follow the wrong one | 3.1 One owner per rule |
| Activation rule in a skill body | The skill is never invoked to read it | 5.1 Activation lives in always-loaded text |
| Event-triggered bookkeeping | Updates skipped after the event passes | 4.2 Bookkeeper at blockers and closure |
| Checkpoint trusted over Git | Recovered work duplicated or lost | 4.3 Checkpoint as evidence |
| Profile trusted over source | Stale stack, commands or structure drive the work | 4.4 Profile as evidence |
| Agent-created state as a prerequisite | Specialists fail without kit records, such as a task ID or UUID | 3.2 Independent specialists |
| Enforcement harness | Hooks and gates block legitimate work and need constant upkeep | Instruction rules plus 4.3 for recovery |
| Trusting an agent's own claim | "Followed the workflow" without the calls to show it | 5.7 Verify claims against the log |
