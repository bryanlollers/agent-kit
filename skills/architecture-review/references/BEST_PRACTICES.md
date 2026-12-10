# Architecture Review Best Practices

Standards for assessing architectural coherence, responsibility ownership, structural integrity and long-term system maintainability.

## Navigation

| Read when | Sections |
|---|---|
| Establishing or assessing the architectural baseline and structural coherence | [1. Architectural baseline](#1-architectural-baseline), [2. Structural coherence](#2-structural-coherence) |
| Assessing ownership and boundaries | [3. Responsibility ownership](#3-responsibility-ownership), [4. Module boundaries](#4-module-boundaries), [5. Dependency direction](#5-dependency-direction) |
| Assessing project organization | [6. Project organization](#6-project-organization), [7. Shared infrastructure](#7-shared-infrastructure), [8. Architectural complexity](#8-architectural-complexity) |
| Assessing system interactions | [9. Contracts and communication](#9-contracts-and-communication), [10. State and data ownership](#10-state-and-data-ownership) |
| Assessing long-term maintainability | [11. Change propagation](#11-change-propagation), [12. Architectural drift](#12-architectural-drift), [13. Architectural debt](#13-architectural-debt) |
| Assessing supporting structures | [14. Test architecture](#14-test-architecture), [15. Configuration architecture](#15-configuration-architecture) |
| Reporting outcomes | [16. Findings](#16-findings), [17. Assessment acceptance](#17-assessment-acceptance) |

## 1. Architectural baseline

- Establish intended architecture from approved decisions, requirements, documentation and source evidence.
- Establish actual architecture through imports, dependencies, entry points, runtime composition and responsibility ownership.
- Do not infer architecture solely from directory names.
- Distinguish approved architecture from recurring implementation habits.
- Report missing architectural decisions when they prevent a supported conclusion.
- Assess architectural suitability against actual project requirements and constraints.

## 2. Structural coherence

- Require a coherent structural approach across comparable responsibilities.
- Identify competing architectural patterns without distinct purposes.
- Identify features that introduce incompatible organization without justification.
- Assess whether the project's structure communicates how the system works.
- Preserve justified differences between domains, platforms and infrastructure.
- Do not impose uniformity where responsibilities genuinely differ.

## 3. Responsibility ownership

- Require one authoritative owner for each system responsibility and business rule.
- Identify responsibilities distributed across unrelated modules.
- Identify competing implementations of shared behavior.
- Identify orchestration duplicated across multiple entry points.
- Require responsibility ownership to remain discoverable.
- Assess ownership across application boundaries, not only within individual files.

## 4. Module boundaries

- Require modules to represent coherent responsibilities.
- Identify modules that directly manipulate another module's internal state or implementation.
- Identify feature boundaries that exist only as directory separation.
- Identify unrelated responsibilities grouped under a single module.
- Require cross-module interactions to follow established boundaries.
- Preserve appropriate internal cohesion without excessive fragmentation.

## 5. Dependency direction

- Trace actual dependency relationships across modules and layers.
- Identify direct and indirect circular dependencies.
- Identify foundational modules depending on feature-specific implementations without justification.
- Identify dependencies that bypass established architectural boundaries.
- Identify hidden dependencies introduced through global state, service locators or side effects.
- Assess whether dependencies prevent independent testing, modification or replacement.
- Preserve framework-required and explicitly approved dependency relationships.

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

## 14. Test architecture

- Assess whether architectural boundaries support appropriate isolated testing.
- Identify test infrastructure that unnecessarily couples unrelated features.
- Identify global fixtures and setup that obscure feature dependencies.
- Identify excessive reliance on internal implementation details across module boundaries.
- Assess whether integration tests exercise actual architectural contracts.
- Identify duplicated testing infrastructure without distinct responsibilities.
- Preserve meaningful coverage and necessary integration boundaries.

## 15. Configuration architecture

- Require clear ownership of application, environment and feature configuration.
- Identify conflicting configuration sources and duplicated authoritative values.
- Identify environment-specific behavior scattered across unrelated modules.
- Identify configuration dependencies that obscure initialization requirements.
- Identify unnecessary configuration layers and speculative options.
- Preserve deployment, security and framework-required configuration boundaries.

## 16. Findings

- Record architectural findings at their root cause rather than listing every affected file as a separate defect.
- Include affected boundaries, responsibilities, source locations, evidence, governing requirements, impact and corrective outcomes.
- Demonstrate structural consequences through actual dependencies, consumers or change paths.
- Record findings confined to one module's internals as implementation findings outside this assessment. Report an architectural finding only when boundaries, dependencies, consumers or change paths demonstrate it.
- Distinguish confirmed findings from inferred risks and architectural preferences.
- Assess severity according to demonstrated impact.
- Separate introduced degradation from pre-existing problems.
- Do not invent findings or inflate severity to justify restructuring.
- Reassess corrections against affected architectural relationships.

## 17. Assessment acceptance

- Require applicable architectural standards to be assessed within the authorized scope.
- Architectural evidence establishes boundaries, responsibilities and dependencies across modules. Passing tests, clean individual implementations and directory layout alone are insufficient.
- Do not accept unresolved blocking architectural findings.
- Preserve explicitly approved architectural decisions and exceptions.
- Do not demand unrelated restructuring to satisfy a scoped assessment.
- Report incomplete architectural evidence and outstanding verification.
- Treat zero confirmed findings as a valid outcome.
