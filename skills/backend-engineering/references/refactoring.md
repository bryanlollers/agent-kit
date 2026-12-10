# Backend Engineering — refactoring

## 9. Refactoring

Observable behavior here: inputs, outputs, errors, side effects, ordering, and transaction and lock boundaries. Moving a query can change loading, lock timing or visibility; check them.

Separate behavior changes from refactors and obtain approval for changed behavior. For an approved replacement, update the authoritative implementation first, remove superseded code, then update consumers. Convert retired stored values once under section 5 and preserve historical records. Add compatibility adapters or runtime mappings only when requested or required by the applicable project-type add-on.
