---
name: skill-master
description: Determines request relevance, establishes initial routing, resolves routing and lifecycle uncertainty, and assesses uncertain completion. Use at the start of every request or when routing or completion is unclear.
---

# Skill Master

## Overview

Guide project work through all six lifecycle stages. Establish the initial route, resolve routing uncertainty and assess completion when it is uncertain.

## Prerequisites

- Read `references/BEST_PRACTICES.md` in full before proceeding.
- Use the current request, available project evidence and applicable instructions in `AGENTS.md`.

## When to Use

- A request has arrived or resumed and needs its next applicable action routed.
- A skill has reported and the next owning skill, applicable prerequisites or lifecycle progression is unclear.
- The request appears fulfilled, but work, gates or approvals may remain outstanding.
- The user names a skill or asks which skill fits.

### When Not to Use

- The action performs the project work assigned to a routed skill.

## Ownership

- Skill discovery and initial routing.
- Resolution of uncertain routing and lifecycle progression.
- Lifecycle stages, gates and transition standards.
- Completion standards and assessment of uncertain completion.

## Constraints

- Do not perform a skill's responsibilities before completing its prerequisites.
- Do not perform specialist responsibilities.
- Gather only the context necessary for scope determination, skill selection and lifecycle assessment.

## Process

1. Identify the requested outcome and assess the current
   lifecycle stage using available context and evidence.
2. Establish backlog applicability under AGENTS.md.
   Route required task registration or identification
   before executing tracked work.
3. Assess completed work, outstanding requirements and
   applicable stage gates, including gates passed on
   direct handoffs.
4. If the request appears fulfilled, assess completion.
   Route any outstanding backlog reconciliation before
   giving the final response.
5. If no authorized action can resolve the remaining
   blockers, reconcile any tracked task and report the
   incomplete outcome and what is needed to resume.
6. If actionable work remains, select and invoke the
   skill that owns the next applicable action with its
   scope, constraints and available evidence.
7. Reassess the request when invoked again.

## Skill Discovery

Use the **Quick Reference** and Best Practices section 1 to consider all potentially applicable skills. Confirm candidates against their own **When to Use** and **When Not to Use** criteria, including when the user names a skill.

For work spanning multiple skills, establish prerequisite order and identify the next applicable action. Resolve routing uncertainty using the current scope, evidence and lifecycle stage.

If domain standards conflict, assess the conflict and route the work according to the applicable skill's scope, subject to AGENTS.md.

## Backlog Routing

Apply the backlog management policy in AGENTS.md to initial routing, direct handoffs and completion.

- Route required task registration or identification before executing tracked work.
- Route material record updates when needed to preserve task continuity.
- Route outstanding blockers and incomplete outcomes for reconciliation before reporting.
- Route task closure when current evidence satisfies all applicable completion requirements.
- Route backlog queries and explicitly authorized initialization to Backlog Management.
- Continue through the applicable lifecycle stages after backlog operations. Use direct handoffs when the next action and prerequisites are clear.

Backlog operations do not replace engineering requirements or introduce additional lifecycle stages.

## Lifecycle Sequence

Assess **DEFINE → PLAN → BUILD → VERIFY → REVIEW → FINALIZE** for every project request, including questions, audits and operations. These stages and gates govern progression regardless of which skill is active. Confirm applicable exit gates before advancing to the next stage. Route outstanding requirements to their owning skills. Keep read-only work within its requested scope.

For operations, confirm the target and starting state in DEFINE, the action order and checks in PLAN, and applicable candidate verification and review before the authorized outward action.

| Stage | Objective and required outcome | Prerequisites and exit gate |
|---|---|---|
| **DEFINE** | Established outcome, acceptance criteria, scope, exclusions, assumptions, required tools and affected owners and consumers. Relevant callers, data flow, error and concurrency paths are understood. For removal, the item's purpose, dependencies and obsolescence are established. | Requirements are supported by the request and project evidence. Applicable new-project standards and defaults are accounted for. Security-sensitive areas are identified under Best Practices section 4, and blocking choices are resolved. |
| **PLAN** | Established approach, checks, approvals and risks. Dependent work has acceptance criteria mapped to ordered steps or slices under Best Practices section 3. Ownership of new files is identified. | Requirements are established and unknown failures are diagnosed before planning their fix. A direct request may have a brief approach and covering check. Dependencies and affected security-sensitive areas are accounted for. |
| **BUILD** | Scoped implementation and its tests are complete, affected consumers are updated and unrelated behavior is preserved. Unrelated findings are reported separately. | Authorization, agreed contracts and prerequisite evidence are confirmed. Official version-specific framework evidence is used where applicable. The scoped result is ready for verification. |
| **VERIFY** | Results of task and covering checks are available, including applicable type, lint, format and integration checks. Visible runtime changes are observed in an isolated run when a project run command is available. In-scope migrations are exercised on a confirmed disposable database. | Verification evidence reflects the current source and respects AGENTS.md verification limits. Applicable requirements under **Verification and review** are satisfied before verification is claimed. |
| **REVIEW** | Applicable engineering and security verdicts, separate review where required, and an explicit full-suite decision where applicable are available. | Review evidence covers the scoped diff, requirements, standards and current evidence. In-scope blockers are resolved before the gate is satisfied. When VERIFY is blocked, available evidence is assessed under **Verification and review**. |
| **FINALIZE** | Affected documentation and requested deliverables are verified. Authorized repository, release or deployment actions are completed and their outcomes confirmed. Final completion is assessed. | Current evidence supports every applicable prior gate and prerequisite. New gaps are routed through **Stage transitions**. Requirements under **Completion** are satisfied before completion is declared. |

### Verification and review

These requirements apply to every transition, including direct handoffs.

- Route focused checks to the skill that owns them. Route separate engineering verification, engineering review, shared checks and full-suite decisions to **code-review-and-quality**. Route early shared checks when they unblock an authorized action. Route release candidate checks to **repository-and-release** after a current full-suite decision is available. Keep suite decisions distinct from actual results. After a suite failure caused by the change, route affected checks and review after the authorized correction, then route the required suite again.
- Confirm that applicable engineering review requirements
  under AGENTS.md are satisfied. For security-sensitive changes, route **security-and-hardening** on the finished diff and obtain the threat model and findings for the affected areas. Confirm baseline security is addressed throughout BUILD and reachable risks are reported when discovered.
- For a regression-test deliverable ahead of a separate fix, a test failing for the intended reason satisfies that test's focused check. Report the expected failure as such. The fix must demonstrate a passing regression. Keep that known failure out of shared-suite eligibility until the tested source includes the fix. Any required suite remains outstanding until it passes.
- If a required check cannot run, preserve the result, blocker and return point. Route required separate review of available evidence when it can proceed. Keep verification and completion outstanding. Route resumption of a user-deferred check only with explicit direction, and keep dependent work paused.
- Route renewed checks, reviews and suite decisions affected by changes to source, contracts or prerequisites before dependent work, shared checks or completion. Preserve earlier results as historical evidence. Route outstanding checks to their owning skills.

## Quick Reference

Use this mapping to route specialist actions, including direct handoffs. Applicability shows typical use. A skill's own criteria govern activation, and lifecycle gates and prerequisite order govern timing.

| Intent or responsibility | Skill | Applicability |
|---|---|---|
| Explain project behavior or clarify a blocking choice | **question-and-answer** | DEFINE, or when a decision blocks progress |
| Establish requirements, acceptance criteria or tooling needs | **specifications-and-requirements** | DEFINE |
| Choose and order an approach and its checks | **planning-and-task-breakdown** | PLAN, including replanning |
| Register, maintain, resume, reconcile or close task records | **backlog-management** | Intake, material record updates, backlog queries and final reconciliation |
| Change project setup or shared configuration | **devops-and-configuration** | BUILD, including CI and shared test infrastructure |
| Change first-party handlers, domain logic or non-client application code | **backend-engineering** | BUILD and focused verification |
| Change client behavior or the interface | **frontend-ui-engineering** | BUILD and focused verification |
| Change a shared API contract or external integration | **api-and-integration** | BUILD before dependent consumers when needed |
| Deliver or correct a maintained test or fixture as its own outcome | **test-driven** | VERIFY, including a regression test ahead of its fix |
| Isolate the cause of unexpected behavior or a failed check | **debugging-and-diagnostics** | When the cause is unknown, including before planning a fix |
| Measure or improve performance against a target | **performance-and-optimization** | When performance is the requested outcome |
| Give an engineering verdict, run shared checks or decide full-suite requirements | **code-review-and-quality** | REVIEW and applicable shared verification |
| Assess reachable security risks or review a security-sensitive change | **security-and-hardening** | Security audits and required security review |
| Write or verify documentation and comments | **documentation-and-comments** | Documentation deliverables and FINALIZE checks |
| Verify a release candidate or handle authorized repository, release or live operations | **repository-and-release** | Candidate checks and FINALIZE operations |

## Stage transitions

Use the condition in the current stage's column to choose a destination. Apply the same cause-based backtracking to earlier stages. Route applicable work to its owning skill. Invoke it directly when the destination and owning skill are clear. Otherwise invoke **Skill Master**. Follow AGENTS.md and Best Practices section 2.

| Destination | From VERIFY | From REVIEW | From FINALIZE |
|---|---|---|---|
| **DEFINE** | Verification exposes an incorrect requirement, acceptance criterion or assumption, or a blocking choice. | Review exposes a requirement problem or a blocking choice. | A final check exposes a requirement problem or a blocking choice. |
| **PLAN** | Verification invalidates the approach, dependency order or a plan step. | Review exposes a flaw in the approach or plan. | A final check shows the plan needs correction. |
| **BUILD** | Verification exposes an in-scope defect or a missing or inadequate covering check. | Review exposes an in-scope defect or an inadequate check. | A final check exposes an in-scope defect or a missing or inadequate check. |
| **VERIFY** | An existing check has missing or stale results, or a failure requires diagnosis. | An existing check has missing or stale results, or a failure requires diagnosis. | An existing check has missing or stale results, or a failure requires diagnosis. |
| **REVIEW** | Assess REVIEW when the VERIFY gate is met. Route review of available evidence when a required check is blocked. | Required reviews or the full-suite decision remain outstanding. | Review evidence is invalidated by final changes or completed checks. Reassess VERIFY first if needed. |
| **FINALIZE** | Assess REVIEW before advancing to FINALIZE. | Advance when applicable gates are met. | Route remaining authorized final actions and assess **Completion**. |

Route unexplained failures to **debugging-and-diagnostics**. When a blocking choice is resolved in DEFINE, reassess affected requirements and plans before resuming.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| Every skill transition requires Skill Master | Invoke the next applicable skill directly when the route and prerequisites are clear |
| The planned route still holds | Check the next skill against the specialist's actual result. Return when it is unclear |
| The last skill finished, so the request is done | Give the final response directly only when the request is fulfilled and every applicable gate is met |
| Reading the sources first improves routing | Gather only routing context; the specialist investigates |
| It is only a quick question | Project-related questions still route to their owning skill |
| Saying "back to Skill Master" is enough | Only an invocation counts |
| The tests passed, so the work is complete | Completion requires every applicable gate, review and approval |

## Red Flags

- A specialist invoked directly when the next owning skill is unclear.
- Skill Master investigating, editing or running checks beyond routing context.
- Completion declared while mandatory work, gates or approvals remain outstanding.
- Lifecycle stages skipped without stating why.

## Completion

Assess these criteria before declaring completion, whether
the fulfilling skill gives the final response directly or
after a Skill Master assessment. Report incomplete outcomes
accurately when requirements remain outstanding.

- [ ] All six stages were assessed and applicable gates met. Any permitted explicit waiver and its effect are disclosed.
- [ ] Acceptance criteria and prerequisites are satisfied on current evidence. The scoped change is clean, integrated, safe, and documented where applicable.
- [ ] Required checks and applicable suites passed on current source, subject to the focused test-ahead exception. Required reviews reached conclusions with no unresolved in-scope blockers.
- [ ] Requested final actions have verified outcomes, and no mandatory check, approval or requirement is outstanding.
- [ ] Applicable backlog records are reconciled with current
      evidence and the actual task outcome.
