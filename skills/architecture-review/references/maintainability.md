# Architecture Review — maintainability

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
- Require authorization before restructuring architecture or changing module ownership.
