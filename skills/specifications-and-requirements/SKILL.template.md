---
name: specifications-and-requirements
description: Establish requirements, acceptance criteria and tooling needs. Use to write a specification, review requirements for gaps, or create or refresh the project profile.
---

# Specifications and Requirements

## Overview

Turn the request and project evidence into a specification that can be planned and verified. Record task-specific requirements in the backlog and durable project facts and choices in `PROJECT.md`.

## Prerequisites

Read AGENTS.md sections 1–3, the DEFINE duties and evidence terms in WORKFLOW.md sections 1 and 4, the request, any matching backlog entry, PROJECT.md if present, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md).

## When to Use

- The action establishes requirements, identifies required tools or creates or refreshes the project profile.
- The requested result is a specification, a review of requirements for gaps, or a project profile.
- The work depends on acceptance criteria, constraints, ownership or tooling that the request and available records have yet to establish.

## When Not to Use

- The action changes project setup or shared configuration used to build, run, test or operate the project.
- The action orders implementation steps and checks for an established outcome.
- The action answers a factual project question from existing evidence.

## Ownership

Own requirements discovery, the tool inventory and project profiling. Use the task's existing record and preserve its scope, identity and approval history.

## Work Procedure

1. Read the request, task record and available project facts. Identify the intended users, outcomes, constraints, non-goals and acceptance criteria the task needs. Trace affected workflows, integrations and data ownership where relevant.
2. For an existing repository, profile or refresh PROJECT.md using the evidence rules in Best Practices section 2. Reuse current entries when their sources have not changed.
3. Identify the tools needed to build, run and verify the work. Record the required runtime, dependencies, services and commands where applicable, with their purpose and source.
4. For a new project, fill PROJECT.md from the request, confirmed choices and the applicable new-project standards. Apply AGENTS.md section 2 to unresolved decisions. If a required answer is missing, record the question and return point for Skill Master.
5. Record the task requirements and acceptance criteria using Best Practices section 1. Record durable stack, command, ownership and convention facts in PROJECT.md using its status labels. Carry the evidence and outstanding prerequisites forward under the DEFINE gate in WORKFLOW.md section 1.

## Worked Example

An internal CRM uses shared team-owned contacts. A signed-in team member can edit a contact's display name. Other teams cannot read or edit that contact. Contact imports, bulk editing and ownership transfers are outside this slice.

| Stage | Illustrative handover |
|---|---|
| DEFINE | Record three outcomes. A valid edit saves and the list shows the new name. An empty name gives field feedback and leaves the stored name unchanged. A caller from another team cannot retrieve or change the record. |
| PLAN | Plan the endpoint and its contract checks before the client edit flow. Map the acceptance criteria to service checks for persistence, validation and access, and to browser checks for the visible save and validation states. |
| BUILD | The service exposes `PATCH /api/v1/contacts/{id}` with `{ displayName }`. It returns the saved `{ id, displayName }` on `200`, field errors on `422`, `401` for an unauthenticated request, and `404` outside the caller's team. Pass the contract location and covering results to the client action. The client aligns its field types and error display with the contract and refreshes the list after a successful save. |
| VERIFY | With a disposable team-owned record, check that a successful edit shows the new name in the list without a manual reload. Submit an empty name and check field feedback and the unchanged list. Confirm cross-team denial and unchanged persistence at the service boundary. Record actual results against these criteria. |

## Completion Checklist

- [ ] Requirements and acceptance criteria cover the requested outcome.
- [ ] Required tools and commands have evidence or a recorded decision.
- [ ] PROJECT.md is filled or refreshed where applicable, with confirmed entries preserved.
- [ ] Blocking choices and the next action are recorded.

## Reporting

Summarize the requirements captured, the tools needed, which project facts were detected or assumed, and any decision that still blocks progress.
