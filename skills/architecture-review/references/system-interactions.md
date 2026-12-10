# Architecture Review — system interactions

## 9. Contracts and communication

- Require clear contracts between modules and system boundaries.
- Identify consumers depending on undocumented internal implementation details.
- Identify duplicated or conflicting contract definitions.
- Identify communication paths that bypass authoritative owners.
- Identify unnecessary event chains, intermediaries and message transformations.
- Assess whether contract changes can be propagated predictably.
- Preserve necessary asynchronous, distributed and integration boundaries.

## 10. State and data ownership

- Require authoritative ownership of persistent and mutable state.
- Identify multiple independently maintained sources of truth.
- Identify business rules duplicated across storage, application and presentation boundaries.
- Identify direct cross-module data manipulation that bypasses established ownership.
- Assess consistency, transaction and synchronization boundaries.
- Identify data structures that unnecessarily couple unrelated features.
- Preserve justified caches, projections and derived representations.
