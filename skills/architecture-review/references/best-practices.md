# Architecture Review Best Practices

Assess structural effects supported by cross-module evidence within the authorized scope. Local implementation defects and functional check results are supporting evidence where relevant. Architectural corrections are separate implementation work.

## 1. Architectural baseline

- Establish intended architecture from approved decisions, requirements, documentation and source evidence.
- Establish actual architecture through imports, dependencies, entry points, runtime composition and responsibility ownership.
- Do not infer architecture solely from directory names.
- Distinguish approved architecture from recurring implementation habits.
- Report missing architectural decisions when they prevent a supported conclusion.
- Assess architectural suitability against actual project requirements and constraints.

## 2. Structural coherence

- Require a coherent structural approach across comparable responsibilities; consistency makes ownership and change paths predictable, not necessarily identical.
- Identify competing architectural patterns without distinct purposes.
- Identify features that introduce incompatible organization without justification.
- Assess whether the project's structure communicates how the system works.
- Preserve justified differences between domains, platforms and infrastructure.
- Do not impose uniformity where responsibilities genuinely differ. Treat architectural patterns as alternatives unless an approved decision or demonstrated requirement makes one mandatory.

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
