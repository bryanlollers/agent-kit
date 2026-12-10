# Code Review And Quality — responsibility and simplicity

## 11. Responsibility and coupling

- Require one authoritative owner for each business rule, responsibility and source of truth. Reject duplicated ownership and competing implementations.
- Keep responsibilities within established boundaries. Reject business logic placed in unrelated presentation, transport or infrastructure components.
- Require functions, classes, components and modules to serve coherent responsibilities. Reject unrelated responsibilities grouped for convenience and generic utility collections that obscure ownership. Judge boundaries by responsibility, not file or function length.
- Require explicit, justified dependencies on established contracts rather than internal details. Reject reliance on undocumented side effects, initialization order or hidden shared state.
- Identify changes that propagate across unrelated modules.

## 12. Simplicity

- Require the least complex implementation that satisfies approved requirements. Prefer straightforward control flow over clever implementations.
- Prefer established framework capabilities over equivalent custom code.
- Reject abstractions, wrappers, adapters, layers, pass-through functions and indirection without demonstrated need.
- Reject functionality, configuration, extension points, feature flags and compatibility paths without current requirements, and placeholder implementations.
- Reject premature optimization and unnecessary files, modules or dependencies.
- Reject unnecessary nesting, branching and intermediate transformations.
- Preserve complexity required by actual behavior, contracts and constraints, and explicitly approved extensibility.
- Require every addition to serve a demonstrated need.
- Reject complexity when a simpler equivalent exists.

## 13. Duplication and redundancy

- Reject duplicated business rules, validation rules, authoritative values and parallel implementations that can diverge.
- Identify redundant conditions, validations and computations.
- Identify unused code, imports, dependencies, configuration and superseded implementations.
- Distinguish coincidental similarity from duplicated responsibility. Do not require abstraction solely to remove repeated syntax.
