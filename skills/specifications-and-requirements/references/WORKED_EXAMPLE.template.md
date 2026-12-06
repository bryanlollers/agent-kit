# Specifications and Requirements: WORKED EXAMPLE

## Worked Example

An internal CRM uses shared team-owned contacts. A signed-in team member can edit a contact's display name. Other teams cannot read or edit that contact. Contact imports, bulk editing and ownership transfers are outside this slice.

| Stage | Illustrative handover |
|---|---|
| DEFINE | Record three outcomes. A valid edit saves and the list shows the new name. An empty name gives field feedback and leaves the stored name unchanged. A caller from another team cannot retrieve or change the record. |
| PLAN | Plan the endpoint and its contract checks before the client edit flow. Map the acceptance criteria to service checks for persistence, validation and access, and to browser checks for the visible save and validation states. |
| BUILD | The service exposes `PATCH /api/v1/contacts/{id}` with `{ displayName }`. It returns the saved `{ id, displayName }` on `200`, field errors on `422`, `401` for an unauthenticated request, and `404` outside the caller's team. Pass the contract location and covering results to the client action. The client aligns its field types and error display with the contract and refreshes the list after a successful save. |
| VERIFY | With a disposable team-owned record, check that a successful edit shows the new name in the list without a manual reload. Submit an empty name and check field feedback and the unchanged list. Confirm cross-team denial and unchanged persistence at the service boundary. Record actual results against these criteria. |
