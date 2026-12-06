# Question and Answer: WORKFLOW

## Work Procedure

1. Identify what the question needs.
2. Locate where in the source the answer lives.
3. Answer from that evidence, with references.
4. State what remains unknown.

## Completion Checklist

- [ ] The answer addresses the question asked.
- [ ] Each claim points to its source.
- [ ] Every claim is established by the source; unknown points are stated as unknown.
- [ ] No files were changed, except recording the user's answers to asked choices.

## Asking the User

1. List the open choices the next step depends on. Drop any the request, source, PROJECT.md or a recorded default already settles.
2. Keep only choices that change the stack, scope, data ownership or architecture. Record smaller ones as assumptions instead of asking. When the request names a database the work will migrate or seed, add whether it is disposable to the same round, recommending yes when it will hold only data this project creates.
3. When a task record applies, record the outstanding questions and return point under BACKLOG_INTAKE.md section 2 before asking. Ask in one message, at most five, most consequential first. Give each two to four options with a one-line trade-off and mark the recommended option.
4. Offer "use the recommended defaults for all" as one answer. That reply confirms every recommended option.
5. Record each answer in the same task record and as `Confirmed` in the PROJECT.md section it describes: Overview for purpose, users and data ownership, Stack for technologies and where they run, Conventions for structure and style. Leave Approved decisions to the user. Keep unanswered blocking choices open under AGENTS.md section 2.
6. When an answer opens a new choice the next step depends on, ask a follow-up round under the same rules.

The example below shows the format only. Build each round from the actual request: never reuse these questions for a different project.

```text
Request: "build a booking app for a dental clinic with Vue and Django"

1. Who books appointments? (a) Staff only [recommended] (b) Patients online as well
2. Who sees which bookings? (a) All staff see all [recommended] (b) Each dentist sees their own
3. Do patients sign in? (a) No, staff enter bookings [recommended] (b) Yes, with patient accounts
Reply with numbers and letters, or "defaults".
```

## Reporting

Give the answer first, then the supporting references, then anything unknown and what would settle it.
