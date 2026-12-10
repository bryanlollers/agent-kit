---
name: specifications-and-requirements
description: Establishes requirements, acceptance criteria, tooling needs and project context. Use when a specification or requirements gap review is requested, project profile creation or refresh is required, or work depends on criteria, constraints or tools not yet established.
---

# Specifications and Requirements

## Overview

Establish verifiable requirements, tooling needs and project context from confirmed decisions and current evidence.

## Prerequisites

- Read applicable guidance from `references/BEST_PRACTICES.md`.

## When to Use

- Establishing requirements, constraints or acceptance criteria.
- Reviewing existing requirements for gaps.
- Identifying required tools and project capabilities.
- Creating or refreshing the project profile.

### When Not to Use

- The action changes project setup or shared configuration used to build, run, test or operate the project.
- The action orders implementation steps and checks for an established outcome.
- The action answers a factual project question from existing evidence.
- The action interviews the user to resolve intent, constraints or open decisions.

## Ownership

Own requirements discovery, the tool inventory, project profiling and `.agent-docs/PROJECT.md`.

## Process

1. Identify the intended deliverable, scope and established decisions.
2. Inspect relevant project evidence using Best Practices section 2. Reuse prior evidence when it remains current.
3. Identify missing information, contradictions and blocking decisions. Report what each unresolved decision prevents.
4. For specifications or requirements reviews, apply **Requirements and Acceptance Criteria**.
5. For tooling requirements, apply **Tool Inventory**.
6. For project profile creation or refresh, apply **Project Profile**.
7. Reconcile the applicable results with confirmed decisions and current evidence.
8. Complete applicable **Verification** and report the deliverable, evidence, assumptions, blockers and next action.

## Requirements and Acceptance Criteria

- Establish intended users, outcomes, constraints and exclusions.
- Trace affected workflows, integrations, data ownership and consumers.
- Identify independently verifiable capabilities.
- Define observable acceptance criteria according to Best Practices section 1.
- For requirements reviews, identify missing, conflicting or unverifiable requirements.
- Keep unresolved material decisions open.

## Tool Inventory

- Inspect existing runtimes, dependencies, services, tools and commands.
- Identify capabilities required by the intended outcome.
- Establish which capabilities are available and which require setup.
- Record required additions, their purpose and supporting evidence.
- For new projects, use confirmed choices and applicable project standards.

## Project Profile

- Establish project facts using Best Practices section 2.
- Create `.agent-docs/PROJECT.md` when missing, following Best Practices section 3.
- Refresh only sections contradicted by current evidence.
- Preserve confirmed decisions and report conflicts.
- Write nothing if `.gitignore` does not list `/.agent-docs/`. Report that rerunning `agent-kit --update` restores the entry.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The request is clear enough to build from | Establish observable outcomes, constraints and exclusions |
| Works correctly is an acceptance criterion | Criteria must be observable and checkable |
| The usual stack is probably fine | Establish tooling from evidence or confirmed decisions |
| Asking will slow things down | Keep material unresolved decisions open |
| Refresh the profile every session | Refresh only when current evidence contradicts it |
| The specification should include every implementation detail | Include only choices that constrain the outcome |
| The documentation says so | Reconcile recorded information with current evidence |

## Red Flags

- Requirements unsupported by evidence or confirmed decisions.
- Acceptance criteria that cannot be observed or checked.
- Missing users, consumers, constraints or exclusions.
- Tools or commands stated without a source or decision.
- Blocking choices silently resolved through assumptions.
- Unnecessary tooling requirements.
- Project profile facts contradicted by current evidence.
- Secrets, credentials or environment values recorded in the project profile.

## Verification

- [ ] The deliverable matches the requested outcome and scope.
- [ ] Relevant project evidence and confirmed decisions are accounted for.
- [ ] Applicable requirements and acceptance criteria are observable and complete.
- [ ] Applicable tooling requirements have evidence or a recorded decision.
- [ ] Available capabilities are distinguished from required setup.
- [ ] Project profile changes follow Best Practices section 3 where applicable.
- [ ] Confirmed decisions are preserved and contradictions reported.
- [ ] Assumptions, unresolved decisions and blockers are recorded.
- [ ] The next action is clear.
