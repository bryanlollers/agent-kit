# Small Task Best Practices

Standards for small, low-risk changes.

Apply these rules alongside the owning skill's rules and the shared principles.

## Navigation

| Read when | Sections |
|---|---|
| Any Small task | [1. Qualifying](#1-qualifying), [2. Changing](#2-changing), [3. Self-review](#3-self-review), [4. Escalation](#4-escalation) |

## 1. Qualifying

Apply every criterion in the Small Task skill's eligibility table to the actual source. A request described as a quick fix still needs to meet every criterion.

## 2. Changing

- Fix the root cause, not the symptom; confirm the cause before editing.
- Match the surrounding code's style, naming and patterns; introduce nothing new.
- Search for every caller or use of what changes, including tests, docs and end-user text, and update them in the same change.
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
