# Architecture Review — findings and acceptance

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
