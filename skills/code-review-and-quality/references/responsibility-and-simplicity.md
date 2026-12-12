# Responsibility and simplicity

## 11. Responsibility and coupling

- Give each responsibility, business rule and source of truth one authoritative owner. Keep business logic within established boundaries.
- Require coherent responsibilities at each code boundary. Reject unrelated functions grouped for convenience and generic utility collections that obscure ownership. Judge boundaries by responsibility.
- Require explicit, justified dependencies on established contracts. Reject dependence on internal details, undocumented side effects, initialization order or hidden shared state. Limit cross-module findings to dependencies and effects of the reviewed change within the authorized scope. Broader assessments of architectural coherence are outside that scope.

## 12. Simplicity

- Prefer the simplest implementation that satisfies approved behavior and constraints. Preserve necessary complexity and explicitly approved extensibility.
- Require demonstrated value for files, modules, configuration, feature flags, abstractions, wrappers, adapters, pass-through functions and other layers of indirection.
- Reject speculative behavior, extension points, placeholders, premature optimization, unnecessary branches or nesting, and avoidable intermediate transformations.

## 13. Duplication and redundancy

- Reject duplicated rules, validation, authoritative values and parallel implementations that can diverge. Flag redundant conditions and computations.
- Identify unused code, imports, dependencies, configuration and superseded implementations.
- Distinguish duplicated responsibility from coincidental similarity. Repeated syntax alone does not justify an abstraction.
