# Architecture Review — ownership and boundaries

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
