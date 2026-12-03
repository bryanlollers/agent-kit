# Small Task Best Practices

Standards for small, low-risk changes. Read with [SKILL.md](../SKILL.md). Rules and authorization: AGENTS.md. Process: WORKFLOW.md.

These rules add to the owning skill's `rules/BEST_PRACTICES.md` (WORKFLOW.md section 8) and `.agents/rules/PRINCIPLES.md`; they never replace them. All sections apply.

## 1. Qualifying

- Decide from the source, not from the request's wording. "Quick fix" or "just one line" doesn't make a task small.
- Count files and changed lines without tests. The limits are at most 3 files and about 50 lines.
- A task in a risk area (authentication, authorization, security, money, data integrity, concurrency, business rules) or one that changes a contract is never small, whatever its size.
- When in doubt, it is not small.

## 2. Changing

- Fix the root cause, not the symptom; confirm the cause before editing.
- Match the surrounding code's style, naming and patterns; introduce nothing new.
- Search for every caller or use of what changes, including tests, docs and user-facing text, and update them in the same change.
- Add or adjust one focused regression test for a bug fix where practical, and show it fails without the fix.
- Never weaken, skip or delete a test to make a change pass.

## 3. Self-review

Before reporting, read the full diff and check:

- Only the intended lines changed; no stray debug output, commented-out code, reformatting or unrelated edits.
- The criteria still hold after the change.
- Callers, types, error paths and edge cases (empty, null, boundary values) are handled.
- No secrets, credentials or real user data were added.
- Docs or messages describing the changed behavior are still true.

Report what the review checked in one or two lines.

## 4. Escalation

- Stop at the first failed criterion. Report the reason, the files touched so far and the state of the work, and name the owning specialist.
- Leave partial edits in place only if they are correct on their own; otherwise say they are incomplete.
- Don't restart the work under the specialist without telling the user.
