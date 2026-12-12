# Refactoring

## 9. Refactoring

Observable behavior here: inputs, outputs, errors, side effects, ordering, and transaction and lock boundaries. Moving a query can change loading, lock timing or visibility; check them.

Separate behavior changes from refactors and obtain approval for changed behavior. An approved replacement leaves one authoritative implementation, compatible affected consumers and no superseded code. Order changes according to actual dependencies and preserve coherent intermediate states where required. Convert retired stored values once in a migration and preserve historical records. Add compatibility adapters or runtime mappings only when requested or required by the applicable project-type add-on.
