# Code Review And Quality — contracts and errors

## 14. Contracts, state and data integrity

- Verify implementation against approved requirements and acceptance criteria.
- Require consistent contracts across affected consumers. Reject undocumented behavior changes, ambiguous return values and unsupported assumptions about callers, input or execution order.
- Require clear ownership of mutable state. Prefer derived values over synchronized copies of authoritative state.
- Require appropriate transaction and concurrency boundaries. Reject partial updates that can leave inconsistent state.
- Preserve validation, authorization and integrity guarantees.

## 15. Error handling and defensive code

- Require errors to remain observable and actionable. Reject silent suppression and misleading success outcomes.
- Reject fallbacks that conceal defects or invalid state, and exception handling without meaningful recovery.
- Reject guards for conditions excluded by established guarantees and repeated validation across boundaries that provide the same guarantee.
- Preserve safeguards for reachable failures, trust and ownership boundaries, security risks and data integrity.
