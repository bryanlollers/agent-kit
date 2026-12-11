# Orchestration Patterns

Reference catalog of the orchestration patterns Agent Kit endorses and the anti-patterns its instructions are designed to prevent.

This document guides maintenance of the kit. Governing policies, routing standards and execution procedures remain in their authoritative files.

## Navigation

| Read when | Sections |
|---|---|
| Changing request routing or skill handoffs | 1. Routing Patterns |
| Changing conceptual lifecycle, progression or completion | 2. Lifecycle Patterns |
| Changing responsibilities, dependencies or authority | 3. Ownership Patterns |
| Changing backlog tracking, recovery or project context | 4. State and Recovery Patterns |
| Creating or modifying agent instructions | 5. Instruction-Writing Patterns |
| Reviewing changes for known failure modes | 6. Anti-Patterns |

## 1. Routing Patterns

### 1.1 Adaptive Skill Routing

```text
Request -> Assess applicability and evidence
    +-- No applicable skill -> Direct answer
    +-- Clear owner and prerequisites -> Owning skill
    +-- Uncertainty or explicit request -> skill-master
```

- **Pattern:** Invoke the owning skill directly when the applicable action, ownership and prerequisites are clear. Invoke `skill-master` when relevance, applicability, ownership, progression or completion is uncertain, or when explicitly requested.
- **Why:** Avoid unnecessary routing calls while preserving criteria-confirmed ownership.
- **Owner:** `templates/AGENTS.md` section 6 and `skill-master` applicability.

### 1.2 Direct Handoff

```text
Specialist A -> Specialist B
```

- **Pattern:** After a skill resolves its applicable action and reports, the next owning skill is invoked directly when the route and prerequisites are established. Invoke `skill-master` when routing or completion is uncertain.
- **Why:** Direct handoffs reduce unnecessary routing calls while preserving evidence-based execution.
- **Owner:** `templates/AGENTS.md` section 6.

### 1.3 Sequential Execution

```text
Invoke owner
    |
    v
Perform applicable action
    |
    v
Resolve and report
    |
    v
Select next applicable action
```

- **Pattern:** Skills and their applicable actions execute sequentially. Each action is resolved and its outcome recorded before the next begins. A blocked action pauses affected work; independent authorized work may continue.
- **Why:** Subsequent decisions depend on actual outcomes. Advancing prematurely creates stale assumptions, incomplete work and invalid verification.
- **Owner:** `templates/AGENTS.md` section 6.

Recording an outcome does not require a persistent execution record, task identifier or checkpoint update.

### 1.4 Criteria-Confirmed Selection

```text
Requested outcome
    |
    v
Candidate skill
    |
    v
Applicability criteria
    |
    v
Confirmed owner
```

- **Pattern:** Discoverable skill descriptions identify candidate owners; Skill Discovery assists when ownership is uncertain. Each skill's applicability criteria confirm whether it owns the requested action, including when the user names a skill.
- **Why:** Responsibility mappings identify candidates but cannot replace the owning skill's applicability criteria.
- **Owner:** `templates/AGENTS.md` section 6 and each skill's When to Use section.

### 1.5 Direct Final Response

```text
Skill outcome
    |
    v
Request fulfilled and applicable requirements satisfied?
    |
    +-- Yes -> Final response
    |
    +-- No -> Next applicable action
    |
    +-- Uncertain -> skill-master
```

- **Pattern:** A final response does not require a mandatory closing invocation of `skill-master`. Completion may be established directly when the requested outcome and all applicable responsibilities are fulfilled.
- **Why:** Avoids unnecessary closing calls without weakening completion requirements.
- **Owner:** `templates/AGENTS.md` section 6.

## 2. Lifecycle Patterns

### 2.1 Outcome-Driven Progression

```text
Applicable responsibility -> Action -> Outcome and evidence
    -> Reassess outstanding requirements -> Next action or completion
```

- **Pattern:** Conclude each skill action when its applicable responsibilities and verification requirements are satisfied or further progress is blocked. Established outcomes and unresolved requirements determine progression.
- **Why:** Preserve required engineering outcomes without mandatory phase assessment or unnecessary execution.
- **Owner:** `templates/AGENTS.md` section 6.

DEFINE, PLAN, BUILD, VERIFY, REVIEW and FINALIZE are conceptual responsibility groups, not execution stages, exit gates or persistent state.

### 2.2 Cause-Based Recovery

```text
Unresolved requirement or failure -> Establish cause
    -> Identify owning responsibility -> Resolve and reassess evidence
```

- **Pattern:** Resolve failures and unmet requirements according to their cause. Reassess affected outcomes and preserve unaffected evidence. Invoke `skill-master` only when progression is uncertain or explicitly requested.
- **Why:** Correcting symptoms or repeating valid work wastes effort and leaves causes unresolved.
- **Owner:** `templates/AGENTS.md` sections 5 and 6, applicable specialist standards and `skill-master` Best Practices for uncertainty.

### 2.3 Source Changes Outside BUILD

```text
VERIFY: debugging-and-diagnostics
             |
             v
       Authorized correction
             |
             v
       Reassess affected outcomes

REVIEW: performance-and-optimization
             |
             v
       Authorized optimization
             |
             v
       Reassess affected outcomes
```

- **Pattern:** A skill may modify source within its established responsibilities and authorization boundaries, even when assigned outside BUILD. Reassess affected implementation, verification and review outcomes after the change.
- **Why:** Phase assignments organize responsibilities; they do not prohibit legitimate specialist actions or require another skill to repeat completed implementation work.
- **Owner:** `templates/AGENTS.md` sections 5 and 6 and the applicable specialist instructions.

### 2.4 Separate Engineering Review

```text
Implementation -> Verification -> Engineering review
```

- **Pattern:** File changes require an engineering review from `code-review-and-quality`, except routine backlog maintenance and project profile writes. Separately applicable reviews remain required.
- **Why:** Implementation self-checks and passing tests do not establish compliance with engineering quality standards.
- **Owner:** `templates/AGENTS.md` section 5 and `code-review-and-quality`.

Review findings must be grounded in the applicable standards and current evidence. A passing test suite does not excuse confirmed violations.

### 2.5 Applicable Review Ordering

```text
Engineering verdict
    |
    v
Applicable architecture review
```

- **Pattern:** Obtain the engineering verdict before an applicable architecture review. Determine additional review requirements using each reviewing skill's applicability criteria.
- **Why:** Engineering quality and architectural coherence have distinct responsibilities. Established ordering allows later reviews to reuse existing findings without duplicating them.
- **Owner:** `templates/AGENTS.md` section 5 and the applicable reviewing skills.

Do not duplicate specialist activation criteria in the router or this catalog.

### 2.6 Responsibility-Based Audits

| Assessment | Owning responsibility |
|---|---|
| Code correctness, maintainability and unnecessary complexity | **code-review-and-quality** |
| Architectural coherence, boundaries and structural degradation | **architecture-review** |
| Security weaknesses and security-sensitive changes | **security-and-hardening** |
| Performance measurements and regressions | **performance-and-optimization** |

- **Pattern:** Route each requested audit concern to its owning specialist. Multi-domain audits may require multiple specialists, invoked sequentially according to applicable responsibilities and review ordering.
- **Why:** Broad audit terminology should not cause overlapping responsibilities, duplicate findings or unnecessary specialist execution.
- **Owner:** `templates/AGENTS.md` sections 5 and 6 and each reviewing skill's applicability criteria.

Reuse established findings and evidence. Report additional findings only when they establish a distinct violation or consequence within the active skill's responsibility.

### 2.7 Acceptance Evidence

```text
Acceptance criterion
    |
    v
Applicable check or result
    |
    v
Current evidence
```

- **Pattern:** Establish evidence that the requested outcome satisfies applicable acceptance criteria. Route missing or inadequate behavioral evidence to `test-and-prove` when its responsibilities apply.
- **Why:** Successful execution alone does not establish that the requested behavior is correct.
- **Owner:** `templates/AGENTS.md` section 5 and `test-and-prove`.

Acceptance evidence does not require a separate persistent specification or task record. Existing evidence may satisfy the requirement when it remains applicable.

### 2.8 Documentation and Decision Records

```text
Applicable documentation requirement
    |
    v
Existing documentation or decision record
    |
    +-- Current -> Outcome established
    |
    +-- Missing or inaccurate -> documentation-and-adrs
```

- **Pattern:** Establish applicable documentation and decision-record outcomes before completion. Route missing or inaccurate documentation according to the requested scope, project conventions and the owning skill's applicability criteria.
- **Why:** Documentation should reflect the implemented system without creating unnecessary artifacts.
- **Owner:** `templates/AGENTS.md` section 6 and `documentation-and-adrs`.

### 2.9 Evidence-Based Completion

```text
Requested outcome
    +
Applicable responsibilities fulfilled
    +
Current verification and review evidence
    +
Required approvals
    =
Completion
```

- **Pattern:** Completion requires the requested outcome, applicable responsibilities, valid supporting evidence and required approvals to be satisfied. A completed skill action does not necessarily establish overall request completion.
- **Why:** The last action finishing, an output existing or tests passing can leave other requirements unresolved.
- **Owner:** `templates/AGENTS.md` sections 2, 5 and 6.

Distinguish successful routing, successful specialist execution and overall request completion. Outstanding requirements must remain visible.

## 3. Ownership Patterns

### 3.1 One Authoritative Owner

| Responsibility | Authoritative location |
|---|---|
| Universal governing policies | `templates/AGENTS.md` |
| Routing, conceptual lifecycle, progression and completion | `templates/AGENTS.md` |
| Uncertainty resolution and skill discovery | `skills/skill-master/SKILL.md` and its Best Practices |
| Specialist procedures and constraints | Owning `SKILL.md` |
| Domain standards | Owning Best Practices reference files |
| Technology-specific implementation | Applicable official documentation |
| Instruction structure and writing standards | Maintainer anatomy references |

- **Pattern:** Each rule and responsibility has one authoritative owner. Other documents reference or explain that authority without introducing competing requirements.
- **Why:** Duplicated rules increase context consumption and drift when one copy changes.
- **Owner:** Root `AGENTS.md` Content Ownership.

Example:

```text
question-and-answer
    |
    v
Confirmed decisions and unresolved questions
    |
    v
specifications-and-requirements
    |
    v
Requirements and acceptance criteria
```

The interview establishes decisions. Requirements discovery establishes specifications using those decisions and project evidence. Neither responsibility replaces the other.

### 3.2 Independent Specialists

```text
Required inputs and evidence
    |
    v
Specialist
    |
    v
Established outcome
```

- **Pattern:** Specialists define their own responsibilities, applicability, prerequisites, procedures, constraints and outcomes. Dependencies are expressed as inputs, evidence or established outcomes rather than mandatory skill invocations.
- **Why:** Independent specialists remain usable without fixed orchestration chains, backlog records or persistent lifecycle state.
- **Owner:** `templates/AGENTS.md` section 6 and root `AGENTS.md` Skills and Best Practices.

A specialist may consume an outcome produced by another skill without depending on that skill's execution history.

### 3.3 Router Stays a Router

```text
skill-master
    |
    | Scope, applicability and routing
    v
Owning specialist
    |
    | Investigation, execution and verification
    v
Outcome
```

- **Pattern:** `skill-master` gathers only the context needed to resolve the specific uncertainty in applicability, ownership, prerequisites, progression or completion. Specialists perform the investigation and execution they own.
- **Why:** Router-led implementation duplicates specialist work, increases context consumption and weakens ownership boundaries.
- **Owner:** `skill-master` Ownership and Constraints.

### 3.4 Explicit Authorization

```text
Requested or approved scope -> Authorized work

Restricted action -> Explicit authorization -> Execution
```

- **Pattern:** Authorization must identify the action or scope. Skills, plans, records, checkpoints, tool access and passing checks do not independently grant permission.
- **Why:** Persistent records and successful execution can otherwise be mistaken for approval of restricted actions.
- **Owner:** `templates/AGENTS.md` sections 2 and 3.

### 3.5 User-Controlled Project Rules

```text
User instructions and project-specific rules
    |
    v
Kit governing policies
    |
    v
Project conventions
    |
    v
Specialist instructions and standards
```

- **Pattern:** Projects may define their own rules directly in the designated Project-Specific Rules section or reference external rule files. Explicit user-defined rules follow the governing instruction priority.
- **Why:** Agent Kit provides default engineering governance without preventing users from establishing project-specific requirements.
- **Owner:** `templates/AGENTS.md` sections 2 and 10.

Conflicting user-defined rules may override intended kit behavior. Such conflicts must be handled according to the governing authorization and conflict-resolution policies.

Project-specific rules are user-owned content and must be preserved during kit installation and updates.

## 4. State and Recovery Patterns

### 4.1 Presence-Based Backlog Activation

```text
Request requires persistent tracking?
    |
    +-- No -> No backlog operation
    |
    +-- Yes -> BACKLOG.md in project root?
                  |
                  +-- Yes -> Tracking enabled
                  |
                  +-- No -> Standalone execution
```

- **Pattern:** Assess tracking applicability before checking for `BACKLOG.md`. Backlog tracking is enabled only when the file exists at its established root path.
- **Why:** Persistent tracking is a project-level choice, not a prerequisite for engineering work.
- **Owner:** `templates/AGENTS.md` section 9.

Backlog queries and explicitly requested backlog operations are handled according to their own applicability.

### 4.2 Independent Backlog Ownership

```text
backlog-management: Register or recover
    |
    v
Applicable engineering work
    |
    +-- Blocker -> backlog-management
    |
    +-- Final review outcome -> backlog-management
    |
    v
Reconciliation before final response
```

- **Pattern:** When tracking applies, `backlog-management` registers or recovers the task before tracked work. It is the mandatory next skill call after a blocker or final review outcome. Tracked records are reconciled before the final response.
- **Why:** Anchoring bookkeeping to specific execution boundaries prevents skipped updates and closure without requiring a backlog write after every skill report.
- **Owner:** `templates/AGENTS.md` section 9.

Backlog operations remain independent of engineering responsibilities and do not substitute for their outcomes.

### 4.3 Evidence-Based Checkpoint Recovery

```text
Task record and checkpoint
    |
    v
Current repository evidence
    |
    v
Reconcile completed and outstanding work
    |
    v
Update task record and checkpoint
    |
    v
Report recovery outcome
```

- **Pattern:** A Git-ignored checkpoint records recovery context associated with a stable backlog task identifier. Recovery reconciles recorded progress against current repository evidence, including committed, staged, unstaged and untracked changes.
- **Why:** Interrupted sessions may leave work partially completed or recorded progress outdated. Reconciliation prevents duplicated work, lost changes and unsupported completion claims.
- **Owner:** `backlog-management` and its Best Practices.

The checkpoint is recovery evidence, not authorization or an authoritative representation of current source.

Recovery does not require a separate execution UUID, persistent lifecycle record or enforcement harness.

### 4.4 Project Profile as Evidence

```text
Project profile
    |
    v
Current evidence
    |
    +-- Consistent -> Reuse
    |
    +-- Missing or contradicted -> specifications-and-requirements
```

- **Pattern:** `.agent-docs/PROJECT.md` provides reusable project context. Create it when missing and refresh it only when current evidence contradicts it. Current source takes precedence over recorded facts.
- **Why:** Reusable context reduces repeated project discovery without allowing stale records to override actual implementation.
- **Owner:** `templates/AGENTS.md` section 1 and `specifications-and-requirements`.

The profile provides context, not permission or a specialist execution dependency.

### 4.5 Standalone Equivalence

```text
With backlog:
    Tracking + Engineering work

Without backlog:
    Engineering work
```

- **Pattern:** Backlog availability changes persistent tracking and recovery behavior, not engineering standards, skill execution, verification or completion requirements.
- **Why:** Optional state must not determine the quality or completeness of specialist work.
- **Owner:** `templates/AGENTS.md` sections 6 and 9.

## 5. Instruction-Writing Patterns

### 5.1 Activation Before Execution

```text
Governing policy or skill description
    |
    | Whether the responsibility applies
    v
SKILL.md
    |
    | How the responsibility is performed
    v
Execution
```

- **Pattern:** Place mandatory activation requirements in always-loaded governing instructions or discoverable skill descriptions. Place applicability confirmation and execution procedures in the owning skill.
- **Why:** Instructions inside an uninvoked skill cannot reliably cause its activation.
- **Owner:** Root `AGENTS.md` Governing Template and `references/skill-anatomy.md`.

### 5.2 Anchor Mandatory Handoffs

```text
Skill reports blocker
    |
    v
Next skill call: backlog-management
```

- **Pattern:** Express mandatory handoffs at observable execution boundaries rather than as loosely timed future obligations.
- **Why:** Concrete next-action requirements are easier to follow and verify than instructions to perform an operation eventually.
- **Owner:** `templates/AGENTS.md` sections 6 and 9.

Use mandatory handoffs only where required by governing policy. Do not introduce fixed specialist chains.

### 5.3 Mentioning Is Not Performing

```text
Claimed invocation != Actual invocation
Claimed reading    != Actual reading
Claimed check      != Executed check
```

- **Pattern:** Required actions must actually occur. Describing an invocation, read, check or review does not establish that it was performed.
- **Why:** An agent may report its intended execution sequence without completing the corresponding actions.
- **Owner:** `templates/AGENTS.md` sections 1, 5, 6 and 7.

### 5.4 Explicit Prerequisites

```text
Applicable instructions and prerequisites
    |
    v
Specialist process
    |
    v
Verification
```

- **Pattern:** Identify required supporting documents and inputs explicitly. Load applicable instructions before execution and reuse unchanged instructions already read.
- **Why:** Implicit prerequisites are easily missed, while repeated reads consume unnecessary context.
- **Owner:** `templates/AGENTS.md` section 1 and `references/skill-anatomy.md`.

### 5.5 Route, Do Not Execute

```text
Routing decision -> Owning specialist -> Execution outcome
```

- **Pattern:** Routing instructions establish ownership, applicability and the next action. Execution instructions describe the owning specialist's procedure.
- **Why:** Combining routing and execution encourages responsibility overlap and duplicated work.
- **Owner:** `skill-master` Constraints and root `AGENTS.md` Content Ownership.

### 5.6 Context-Efficient Governance

```text
Universal policy -> Governing template
Routing and progression -> templates/AGENTS.md
Uncertainty resolution -> skill-master
Execution procedure -> SKILL.md
Domain standards -> the owning skill's references/best-practices.md
Technology details -> Official documentation
```

- **Pattern:** Place instructions at the narrowest authoritative level that can reliably govern their applicability. Keep always-loaded policies concise and defer specialist details to their owning documents.
- **Why:** Repeated instructions consume context, introduce competing authorities and make maintenance harder.
- **Owner:** Root `AGENTS.md` Context design principles and Content Ownership.

Follow the applicable anatomy reference rather than duplicating its structural requirements in other documents.

### 5.7 Explicit Applicability and Exceptions

- **Pattern:** State when a rule applies, what it requires and which exceptions are permitted. Distinguish mandatory requirements from defaults and recommendations.
- **Why:** Ambiguous applicability encourages agents to exempt themselves from required actions or perform unnecessary work.
- **Owner:** `references/skill-anatomy.md`, `references/best-practices-anatomy.md` and the governing template.

Cover read-only requests, small changes and single-specialist work without forcing unrelated procedures.

### 5.8 Evidence-Based Compliance Assessment

```text
Agent claims
    +
Observed skill and tool calls
    +
Resulting repository state
    |
    v
Compliance assessment
```

- **Pattern:** Assess instruction compliance using observed execution evidence rather than agent self-reports alone. Distinguish static instruction reviews, walkthroughs and actual agent runs.
- **Why:** A correct description of the intended workflow does not prove the workflow was followed.
- **Owner:** Root `AGENTS.md` Verification.

## 6. Anti-Patterns

| Anti-pattern | What goes wrong | Use instead |
|---|---|---|
| Skipping applicability assessment | Work starts without establishing applicability or ownership | 1.1 Adaptive Skill Routing |
| Invoking skills for unrelated questions | Unnecessary specialist execution and context consumption | 1.1 Adaptive Skill Routing |
| Mandatory initial router call | Unnecessary Skill Master invocation when routing is clear | 1.1 Adaptive Skill Routing |
| Router round trip after every action | Unnecessary calls and centralized orchestration | 1.2 Direct Handoff |
| Parallel skills | Conflicting changes and missing dependency outcomes | 1.3 Sequential Execution |
| Advancing with an unresolved action | Later work depends on incomplete or invalid outcomes | 1.3 Sequential Execution |
| Keyword-only skill selection | Responsibilities are assigned without confirming applicability | 1.4 Criteria-Confirmed Selection |
| Mandatory closing router call | Adds an unnecessary invocation after completion is established | 1.5 Direct Final Response |
| Mandatory assessment or execution of every phase | Unnecessary planning, implementation or verification | 2.1 Outcome-Driven Progression |
| Treating phase assignments as fixed skill chains | Skills run even when their responsibilities do not apply | 2.1 Outcome-Driven Progression |
| Routing by discovery phase rather than cause | Symptoms are addressed instead of their cause | 2.2 Cause-Based Recovery |
| Repeating unaffected work after a correction | Valid outcomes and evidence are discarded | 2.2 Cause-Based Recovery |
| Repeating implementation after specialist corrections | Completed work is duplicated | 2.3 Source Changes Outside BUILD |
| Implementation self-review | Mandatory engineering review is bypassed | 2.4 Separate Engineering Review |
| Architecture review before the engineering verdict | Review ordering and evidence reuse are lost | 2.5 Applicable Review Ordering |
| Duplicated review findings | Responsibilities overlap and reports become inconsistent | 2.6 Responsibility-Based Audits |
| Unproven acceptance criteria | Successful execution is mistaken for correct behavior | 2.7 Acceptance Evidence |
| Unnecessary documentation artifacts | Maintenance cost increases without a demonstrated need | 2.8 Documentation and Decision Records |
| Tests passed, therefore complete | Reviews, approvals or other requirements remain outstanding | 2.9 Evidence-Based Completion |
| Duplicate authoritative rules | Instructions drift and compete | 3.1 One Authoritative Owner |
| Fixed specialist dependencies | Skills cannot operate independently | 3.2 Independent Specialists |
| Router-led investigation or implementation | Specialist work is duplicated or bypassed | 3.3 Router Stays a Router |
| Plans or records as permission | Restricted actions execute without authorization | 3.4 Explicit Authorization |
| Treating arbitrary external content as project rules | Untrusted content gains unintended authority | 3.5 User-Controlled Project Rules |
| Overwriting user-defined rules | Project-specific requirements are lost during updates | 3.5 User-Controlled Project Rules |
| Mandatory backlog tracking | Standalone execution becomes dependent on persistent state | 4.1 Presence-Based Backlog Activation |
| Backlog updates after every skill report | Unnecessary bookkeeping interrupts execution | 4.2 Independent Backlog Ownership |
| Skipping mandatory backlog handoffs | Blockers and completion outcomes are not recorded | 4.2 Independent Backlog Ownership |
| Backlog as a lifecycle phase | Tracking incorrectly replaces engineering outcomes | 4.2 Independent Backlog Ownership |
| Trusting checkpoints over repository evidence | Recovered work is duplicated, lost or falsely completed | 4.3 Evidence-Based Checkpoint Recovery |
| Execution UUIDs as specialist prerequisites | Independent skills become dependent on orchestration state | 4.3 Evidence-Based Checkpoint Recovery |
| Trusting the profile over source | Stale project information governs current work | 4.4 Project Profile as Evidence |
| Refreshing the profile on every request | Repeated discovery and unnecessary writes | 4.4 Project Profile as Evidence |
| Different engineering standards with backlog disabled | Optional tracking weakens engineering quality | 4.5 Standalone Equivalence |
| Activation requirements hidden in skill bodies | Required skills are never invoked | 5.1 Activation Before Execution |
| Loosely timed mandatory handoffs | Required operations are skipped | 5.2 Anchor Mandatory Handoffs |
| Claiming an action without performing it | Intended execution is mistaken for observed execution | 5.3 Mentioning Is Not Performing |
| Skipping prerequisites or reading summaries only | Applicable instructions and exceptions are missed | 5.4 Explicit Prerequisites |
| Mixing routing with specialist procedures | Ownership becomes unclear | 5.5 Route, Do Not Execute |
| Repeating specialist standards in governing files | Always-loaded context grows unnecessarily | 5.6 Context-Efficient Governance |
| Duplicating technology documentation | Instructions become outdated as technologies change | 5.6 Context-Efficient Governance |
| Ambiguous requirements and exceptions | Mandatory actions are skipped or unnecessary work is performed | 5.7 Explicit Applicability and Exceptions |
| Trusting agent self-reports alone | Compliance claims remain unsupported | 5.8 Evidence-Based Compliance Assessment |
