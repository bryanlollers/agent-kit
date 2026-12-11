# Maintainability

## 8. Architectural complexity

- Require every architectural layer and boundary to serve a demonstrated purpose.
- Identify pass-through layers between modules that add no meaningful responsibility.
- Identify unnecessary repositories, factories, adapters, interfaces and orchestration layers that span modules or boundaries. Treat such structures inside one module as implementation findings outside this assessment.
- Identify premature modularization and speculative extension mechanisms.
- Identify excessive fragmentation of simple workflows.
- Assess complexity against domain requirements, project scale and maintenance cost.
- Do not require enterprise architectural patterns for projects that do not need them.

## 11. Change propagation

- Trace how representative changes affect modules, consumers, contracts and tests.
- Identify unrelated modules that must change together without a shared requirement.
- Identify foundational changes with unnecessary system-wide consequences.
- Assess whether features can be added, modified, tested or removed predictably.
- Identify responsibilities whose modification requires excessive cross-module coordination.
- Distinguish necessary business dependencies from accidental architectural coupling.

## 12. Architectural drift

- Compare new structural decisions against approved architecture and comparable existing responsibilities.
- Identify gradual erosion of architectural boundaries.
- Identify inconsistent patterns introduced through incremental feature development.
- Identify architectural exceptions that become undocumented defaults.
- Identify incomplete migrations between architectural patterns.
- Require deviations to have evidence-based justification.
- Do not treat existing architectural violations as precedent.

## 13. Architectural debt

- Identify structural workarounds that conceal unresolved architectural problems.
- Identify parallel architectures and obsolete compatibility layers.
- Identify superseded modules that remain active without justified consumers.
- Identify temporary ownership arrangements that become permanent.
- Assess the maintenance consequences of architectural debt.
- Distinguish approved debt, pre-existing debt and newly introduced degradation.
- State the required structural outcome in the finding. Architectural review leaves source, configuration and tests read-only.
