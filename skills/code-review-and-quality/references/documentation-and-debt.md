# Code Review And Quality — documentation and debt

## 19. Comments and documentation

- Reject added code comments, including doc comments, generated narration, speculative TODOs and commented-out code. Comments that a tool parses as directives are code, not comments.
- Reject existing comments the change makes inaccurate.
- Require affected documentation to reflect the actual implementation and approved contracts. Reject misleading, obsolete and redundant documentation.

## 20. Technical debt

- Identify temporary implementations, workarounds and incomplete replacements. Reject unapproved debt introduced by the change.
- Reject obsolete compatibility paths without current consumers or requirements.
- Require explicitly accepted debt to have documented justification, scope and consequences.
- Distinguish pre-existing debt from debt introduced or worsened by the change. Do not expand correction scope without authorization.
