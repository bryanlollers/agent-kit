# Best Practices Anatomy

This document describes the structure and content of skill-specific Best Practices references. Use it when creating, reviewing or updating Best Practices.

## Purpose

Best Practices establish domain-specific standards that govern the quality, correctness and maintainability of a skill's work.

They define what acceptable work looks like, not the procedure for executing the skill.

## File Location

Best Practices belong to their owning skill.

```text
skills/
└── skill-name/
    ├── SKILL.md
    └── references/
        └── BEST_PRACTICES.md
```

Best Practices are optional. Create them only when the skill requires domain-specific standards beyond its execution procedure.

## Standard Structure

```markdown
# [Skill Name] Best Practices

A short description of the standards covered by this reference.

## Navigation

| Read when | Sections |
|---|---|
| [Applicable condition] | [1. Section name](#1-section-name) |

## 1. [Foundational Standards]

- [Standard]
- [Standard]

## 2. [Domain-Specific Standards]

- [Standard]
- [Standard]

## 3. [Additional Standards]

- [Standard]
- [Standard]
```

The section layout is a recommended pattern, not a rigid template. Include only sections that serve the skill's responsibilities.

## Section Purposes

### Introduction

State the domain and scope of the standards in one or two sentences.

Do not repeat the skill's overview, activation conditions or ownership.

### Navigation

Provide a table mapping applicable conditions to numbered sections.

- Use descriptive conditions and valid section anchors.
- Group sections by applicability.
- Keep navigation aligned with the document.
- Navigation identifies applicable standards; it does not override reading prerequisites.

### Foundational Standards

Establish standards that apply broadly across the skill's responsibilities.

Place general domain standards before specialized standards.

### Domain-Specific Standards

Group related standards by responsibility, technical concern or applicable context.

Each section should establish clear expectations that guide implementation or evaluation.

## Content Boundaries

| Content | Owning document |
|---|---|
| Universal project rules | AGENTS.md |
| Skill activation and selection | SKILL.md |
| Ownership and constraints | SKILL.md |
| Execution procedure | SKILL.md |
| Domain-specific standards | BEST_PRACTICES.md |
| Engineering conventions and patterns | BEST_PRACTICES.md |
| Domain-specific defaults | BEST_PRACTICES.md |
| Common rationalizations | SKILL.md |
| Red flags | SKILL.md |
| Completion verification | SKILL.md |
| Technology-specific implementation guidance | Official documentation |
| Project-type-specific implementation guidance | Official documentation |
| Version-dependent technical behavior | Official documentation |

Do not duplicate authoritative rules across documents.

Best Practices may define technical verification standards, but the skill owns when and how verification is performed.

### SKILL.md Authority

- Treat the established `SKILL.md` as authoritative for the skill's responsibilities, applicability, prerequisites, procedures, constraints and verification.
- Do not modify `SKILL.md` when creating, reviewing or revising `BEST_PRACTICES.md`.
- Resolve conflicts by adjusting `BEST_PRACTICES.md` to align with the established `SKILL.md`.
- Do not introduce standards that redefine, expand or contradict the skill's established responsibilities or procedures.
- If a defect originates from `SKILL.md` and cannot be resolved within Best Practices, report it separately without modifying `SKILL.md`.

## Official Documentation

Consult official documentation for the applicable project type, technology and version.

- Keep Best Practices focused on durable engineering standards.
- Use official documentation for framework conventions, platform requirements, configuration, APIs and implementation details.
- Verify that documentation applies to the version in use.
- Do not reproduce technical documentation or maintain technology-specific guides within Best Practices.
- Prefer authoritative sources maintained by the technology or platform owner.
- Retain project-type distinctions only when they establish engineering standards not adequately covered by official documentation.
- Report unavailable or insufficient authoritative documentation rather than inventing technical requirements.

Best Practices define engineering requirements. Official documentation establishes how those requirements are implemented using the applicable technology.

## Writing Standards

### 1. Standards Over Procedures

Describe the conditions acceptable work must satisfy.

Good:

- Keep business rules in one authoritative location.
- Preserve transaction boundaries when refactoring.
- Enforce authorization at the server boundary.

Bad:

- Invoke another skill before continuing.
- Advance to the next lifecycle phase.
- Follow a fixed sequence of unrelated actions.

Include technical sequences only when their order is necessary for correctness.

### 2. Clear and Enforceable

Write standards that establish observable expectations.

Good:

- Use database constraints to enforce uniqueness.
- Keep external network calls outside transactions.

Bad:

- Write good code.
- Follow clean architecture.
- Make the implementation robust.

Avoid subjective preferences unless the project explicitly establishes them.

### 3. Evidence-Based

Ground standards in demonstrated engineering needs, established project conventions or authoritative technical references.

- Require evidence where correctness depends on it.
- Distinguish requirements from recommendations and defaults.
- Avoid unsupported assumptions about frameworks, tools or environments.

### 4. Proportional

Apply standards according to the scope and consequences of the work.

- Do not impose complexity without a demonstrated need.
- Do not use arbitrary numerical thresholds as substitutes for engineering judgment.
- Do not require artifacts, abstractions or checks that do not improve the outcome.

### 5. Technology-Neutral

Define standards independently of frameworks, languages and platforms.

Use official documentation for technology-specific implementation guidance and version-dependent behavior. Prefer native facilities over custom equivalents.

Do not hardcode technology-specific conventions, commands or implementation patterns when authoritative documentation provides them.

### 6. Model-Neutral

Define engineering standards, not workarounds for individual agent or model failures.

Do not introduce procedural mechanics solely to compensate for a particular model's behavior.

### 7. Context-Efficient

Every standard must justify its inclusion.

- Keep related standards together.
- Remove redundant explanations.
- Avoid unnecessary examples and supporting sections.
- Use tables when they clarify comparisons or responsibilities.
- Do not repeat a standard in multiple sections.

## Technical Examples

Use examples when they clarify a standard that prose alone may leave ambiguous.

- Keep examples minimal, representative and technology-neutral where practical.
- Distinguish illustrative examples from mandatory implementation patterns.
- Do not imply that an example is the only acceptable implementation.
- Avoid examples that duplicate an established standard without adding clarity.
- Refer to official documentation for technology-specific examples.

## Defaults and Exceptions

Distinguish mandatory standards from defaults and recommendations.

- Mandatory standards establish required conditions.
- Defaults apply when the request and project conventions leave a choice open.
- Recommendations identify preferred approaches without excluding valid alternatives.
- Exceptions state the conditions under which a standard does not apply.

Do not silently override established project decisions.

## Specialist Independence

Best Practices remain within the owning skill's domain.

- Do not prescribe another skill's procedure.
- Do not impose skill invocation or routing requirements.
- Do not depend on lifecycle phases or task tracking.
- Express dependencies through contracts, inputs, outputs and required evidence.
- Do not duplicate standards owned by another domain.

## Maintenance

When updating Best Practices:

- Preserve existing section numbers and anchors where practical.
- Keep navigation synchronized with the document.
- Consolidate overlapping standards at their authoritative location.
- Preserve existing requirements and exceptions unless their change is intentional.
- Check affected skill instructions for inconsistencies.
- Replace duplicated technical documentation with references to authoritative sources.
- Remove standards only when they are redundant, obsolete or outside the owning domain.

## Verification

- [ ] Standards belong to the owning skill's domain.
- [ ] Standards are clear, actionable and verifiable.
- [ ] Mandatory requirements, defaults and recommendations are distinguishable.
- [ ] Execution procedures remain in SKILL.md.
- [ ] Universal rules remain in AGENTS.md.
- [ ] No unnecessary duplication or arbitrary constraints.
- [ ] Technology-specific guidance relies on applicable official documentation.
- [ ] No duplicated or version-dependent technical documentation.
- [ ] Examples clarify rather than prescribe unnecessary implementations.
- [ ] Applicable exceptions are explicit.
- [ ] Navigation, section numbers and anchors are consistent.
- [ ] Content remains proportional and model-neutral.
- [ ] Best Practices align with the established `SKILL.md`.
- [ ] No changes were made to `SKILL.md` during Best Practices revision.
- [ ] Conflicts were resolved within Best Practices or reported separately when they require changes to `SKILL.md`.