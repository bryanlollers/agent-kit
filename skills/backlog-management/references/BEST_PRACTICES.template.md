# Backlog Management Best Practices

Standards for recording and maintaining work in an active backlog.

## Navigation

| Read when | Sections |
|---|---|
| Any backlog edit | [1. Record integrity](#1-record-integrity) |
| Adding, splitting or ordering work | [2. Scope and dependencies](#2-scope-and-dependencies) |
| Updating task or batch verification, blockers or completion | [3. Evidence and status](#3-evidence-and-status) |
| Reviewing an archived backlog or older schema | [4. Recovered entries](#4-recovered-entries) |

## 1. Record integrity

- Match potential duplicates by approved outcome and supporting evidence before consolidating them. Compare their scope and dependencies so the retained entry accounts for outstanding work.
- Use a legacy domain or owner as context for skill selection when updating an older entry.

## 2. Scope and dependencies

- Walk prerequisite references in dependency order. Check for cycles, missing IDs and references that now point to a completion summary.

## 3. Evidence and status

- Compare recorded results with the IDs and source covered by the run before applying the status and closure rules in TASK_LIFECYCLE.md. Keep task checks, review and suite results distinct during reconciliation.

## 4. Recovered entries

- Match recovered work by source provenance, using the archived UUID when available or source file and original ID or heading for legacy entries. Use prior recovery decisions and new-entry references to avoid registering the same outcome twice.

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| It's a tiny task, no entry needed | Recorded work is what lets it be resumed and closed |
| Close it now, checks can follow | Closure follows recorded evidence |
| Renumber to keep things tidy | IDs and UUIDs are references other records depend on |

### Red Flags

- Work started with no matching entry.
- Status ahead of the recorded evidence.
- Reused or changed IDs or UUIDs.
- Unrelated entries edited during intake.
