# Contracts and errors

## 14. Contracts, state and data integrity

- Verify approved requirements and acceptance criteria across affected consumers. Reject undocumented behavior changes, ambiguous returns and unsupported assumptions about callers, input or execution order.
- Require clear ownership of mutable state. Prefer deriving values over synchronizing copies of authoritative state.
- Require transaction and concurrency boundaries that prevent inconsistent partial updates. Preserve validation, authorization and integrity guarantees.

## 15. Error handling and defensive code

- Keep errors observable and actionable. Reject silent suppression, misleading success, fallbacks that conceal defects or invalid state, and exception handling without meaningful recovery.
- Reject guards for conditions excluded by established guarantees and repeated validation across boundaries with the same guarantee.
- Preserve safeguards for reachable failures, trust and ownership boundaries, security risks and data integrity.
