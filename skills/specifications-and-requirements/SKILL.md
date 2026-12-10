---
name: specifications-and-requirements
description: Establishes requirements, acceptance criteria and tooling needs. Use when a specification, a requirements gap review or a project profile is requested, or when the work depends on criteria, constraints or tools not yet established.
---

# Specifications and Requirements

## Overview

Turn the request and project evidence into a verifiable specification or a project profile. Keep the project profile in `.agent-docs/PROJECT.md` so every session starts with the project's context.

## Prerequisites

Read `references/BEST_PRACTICES.md` in full before proceeding.

## When to Use

- The action establishes requirements, identifies required tools or creates or refreshes the project profile.
- The requested result is a specification, a review of requirements for gaps, or a project profile.
- The work depends on acceptance criteria, constraints, ownership or tooling that the request and available records have yet to establish.

### When Not to Use

- The action changes project setup or shared configuration used to build, run, test or operate the project.
- The action orders implementation steps and checks for an established outcome.
- The action answers a factual project question from existing evidence.
- The action interviews the user to resolve intent, constraints or open decisions.

## Ownership

Own requirements discovery, the tool inventory, project profiling and `.agent-docs/PROJECT.md`.

## Process

1. Identify the intended users, outcomes, constraints, non-goals and acceptance criteria. Trace affected workflows, integrations and data ownership where relevant.
2. Establish project facts from the available sources under Best Practices section 2. Reuse prior facts whose sources are still current.
3. For the project profile, write `.agent-docs/PROJECT.md` under Best Practices section 3 when it is missing. When current evidence contradicts it, refresh only the affected sections. Write nothing if `.gitignore` does not list `/.agent-docs/`, and report that rerunning `agent-kit --update` restores the entry.
4. Identify the tools needed to build, run and verify the work. Record the required runtime, dependencies, services and commands where applicable, with their purpose and source.
5. For a new project, use the request, confirmed choices and any applicable project standards supplied with the work. Identify missing decisions and what each blocks.
6. Deliver the requirements and acceptance criteria using Best Practices section 1. Include relevant stack, commands, ownership and conventions, with their evidence, assumptions and remaining prerequisites.

## Worked Example

An internal CRM uses shared team-owned contacts. A signed-in team member can edit a contact's display name. Other teams cannot read or edit that contact. Contact imports, bulk editing and ownership transfers are outside this slice.

Include these observable acceptance criteria in the specification.

| Scenario | Observable acceptance criterion |
|---|---|
| A signed-in team member submits a valid display name. | The edit saves and the list shows the new name without a manual reload. |
| A signed-in team member submits an empty display name. | The field shows feedback and the stored name and list stay unchanged. |
| A caller from another team tries to read or edit the contact. | The caller cannot retrieve or change the record. |

Include any agreed contract and unresolved decisions in the specification.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| The request is clear enough to build from | Unstated users, non-goals and criteria return later as rework |
| "Works correctly" is an acceptance criterion | Criteria must be observable and checkable |
| The usual stack is probably fine | Record tools and commands with evidence or a decision |
| Asking will slow things down | An unresolved blocking choice costs more than one round of questions |
| Refresh the profile every session to be safe | Refresh only when current evidence contradicts it |

## Red Flags

- Acceptance criteria that cannot be observed or checked.
- Tools, commands or stack stated without a source or decision.
- Non-goals and exclusions left unstated.
- Blocking choices silently settled by assumption.
- A project profile that disagrees with current source, or records secrets or environment values.

## Verification

- [ ] Requirements and acceptance criteria cover the requested outcome.
- [ ] Required tools and commands have evidence or a recorded decision.
- [ ] The project profile preserves confirmed decisions, cites current project evidence and matches the format in Best Practices section 3.
- [ ] Blocking choices and the next action are recorded.
