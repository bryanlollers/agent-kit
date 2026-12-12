---
name: specifications-and-requirements
description: Defines requirements, acceptance criteria, tooling needs and the project profile. Use when writing a specification, reviewing requirements for gaps, turning established decisions into verifiable criteria, determining required tools and capabilities, or when a project change or actionable investigation needs a missing or stale project profile.
---

# Specifications and Requirements

## Goal and Why

| Goal | Why |
|---|---|
| Establish verifiable requirements, tooling needs and project context from confirmed decisions and current evidence. | Clear acceptance criteria give implementation and verification a shared target. Current evidence keeps assumptions about the project from becoming requirements. |

## Prerequisites

- Read `references/best-practices.md` in full.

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

## Profile applicability

For project changes or actionable investigations, check `.agent-docs/PROJECT.md` at its established path. Create it when missing and refresh it when current evidence contradicts it. Use current source for project facts and supply the required facts before dependent work. Write profile changes only as part of this responsibility. Leave the profile alone outside these conditions unless the user requests profile work.

## Verification

- [ ] For changed project files, obtain an explicit engineering verdict on the final diff and any separately applicable review evidence before reporting overall completion. Include the verdict in the final report separately from check results. Report outstanding evidence. Verify routine project profile writes using the profile criteria below.

- [ ] Confirm the deliverable covers the requested scope. For requirements work, tie each acceptance criterion to a confirmed decision or current project evidence. State the observable result and identify any criterion that remains conditional.
- [ ] Trace requirements and tooling needs to current evidence or confirmed decisions. Distinguish available capabilities from required setup and verify profile changes against the applicable Best Practices.
- [ ] Preserve confirmed decisions. Report contradictions, assumptions, and unresolved decisions. For each unresolved decision, name the requirement, criterion or dependent action it blocks and identify what can proceed.
