# Specifications and Requirements: WORKFLOW

## Work Procedure

1. Read the request, task record and available project facts. Identify the intended users, outcomes, constraints, non-goals and acceptance criteria the task needs. Trace affected workflows, integrations and data ownership where relevant.
2. For an existing repository, profile or refresh PROJECT.md using the evidence rules in Best Practices section 2. Reuse current entries when their sources have not changed.
3. Identify the tools needed to build, run and verify the work. Record the required runtime, dependencies, services and commands where applicable, with their purpose and source.
4. For a new project, fill PROJECT.md from the request, confirmed choices and the applicable new-project standards. Apply AGENTS.md section 2 to unresolved decisions. If a required answer is missing, record the question and return point for Skill Master.
5. Record the task requirements and acceptance criteria using Best Practices section 1. Record durable stack, command, ownership and convention facts in PROJECT.md using its status labels. Carry the evidence and outstanding prerequisites forward under the DEFINE gate in TASK_LIFECYCLE.md section 1.

## Completion Checklist

- [ ] Requirements and acceptance criteria cover the requested outcome.
- [ ] Required tools and commands have evidence or a recorded decision.
- [ ] PROJECT.md is filled or refreshed where applicable, with confirmed entries preserved.
- [ ] Blocking choices and the next action are recorded.

## Worked Example

An internal CRM uses shared team-owned contacts. A signed-in team member can edit a contact's display name. Other teams cannot read or edit that contact. Contact imports, bulk editing and ownership transfers are outside this slice.

| Stage | Illustrative handover |
|---|---|
| DEFINE | Record three outcomes. A valid edit saves and the list shows the new name. An empty name gives field feedback and leaves the stored name unchanged. A caller from another team cannot retrieve or change the record. |
| PLAN | Plan the endpoint and its contract checks before the client edit flow. Map the acceptance criteria to service checks for persistence, validation and access, and to browser checks for the visible save and validation states. |
| BUILD | The service exposes `PATCH /api/v1/contacts/{id}` with `{ displayName }`. It returns the saved `{ id, displayName }` on `200`, field errors on `422`, `401` for an unauthenticated request, and `404` outside the caller's team. Pass the contract location and covering results to the client action. The client aligns its field types and error display with the contract and refreshes the list after a successful save. |
| VERIFY | With a disposable team-owned record, check that a successful edit shows the new name in the list without a manual reload. Submit an empty name and check field feedback and the unchanged list. Confirm cross-team denial and unchanged persistence at the service boundary. Record actual results against these criteria. |

## Reporting

Summarize the requirements captured, the tools needed, which project facts were detected or assumed, and any decision that still blocks progress.
