# Documentation and debt

## 19. Comments and documentation

- Reject added code comments, including doc comments, generated narration, speculative TODOs and commented-out code. Tool-parsed directives are evaluated as code.
- Reject existing comments made inaccurate by the change. Require affected documentation to reflect current implementation and approved contracts. Reject misleading, obsolete or redundant documentation.

## 20. Technical debt

- Identify temporary implementations, workarounds and incomplete replacements. Reject new unapproved debt and obsolete compatibility paths without current consumers or requirements.
- Require documented justification, scope and consequences for explicitly accepted debt.
- Distinguish pre-existing debt from debt introduced or worsened by the change. Keep correction within authorized scope.
