# Architecture Review — project organization

## 6. Project organization

- Require directory and module organization to reflect actual responsibilities.
- Identify generic directories that accumulate unrelated implementations.
- Identify inconsistent placement of comparable responsibilities.
- Identify unnecessary nesting and fragmentation.
- Identify files whose locations obscure their ownership or consumers.
- Require developers to be able to locate and extend existing responsibilities predictably.
- Do not impose arbitrary directory depth, file counts or naming conventions.

## 7. Shared infrastructure

- Require shared modules to provide coherent, genuinely shared responsibilities.
- Identify feature-specific behavior placed in foundational or shared modules.
- Identify shared utilities that duplicate established framework or project capabilities.
- Identify central services, stores and registries accumulating unrelated responsibilities.
- Identify shared abstractions that couple otherwise independent features.
- Assess whether shared infrastructure can evolve without requiring unrelated feature changes.

## 8. Architectural complexity

- Require every architectural layer and boundary to serve a demonstrated purpose.
- Identify pass-through layers between modules that add no meaningful responsibility.
- Identify unnecessary repositories, factories, adapters, interfaces and orchestration layers that span modules or boundaries. Treat such structures inside one module as implementation findings outside this assessment.
- Identify premature modularization and speculative extension mechanisms.
- Identify excessive fragmentation of simple workflows.
- Assess complexity against domain requirements, project scale and maintenance cost.
- Do not require enterprise architectural patterns for projects that do not need them.
