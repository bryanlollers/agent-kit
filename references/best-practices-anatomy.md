# Best Practices Anatomy

This document describes the structure and content of skill-specific Best Practices references. Use it when creating, reviewing or updating Best Practices.

## Purpose

Best Practices establish domain-specific standards that govern the quality, correctness and maintainability of a skill's work.

They define what acceptable work looks like, not the procedure for executing the skill.

## File Location

Keep the owning skill's shared standards in `references/best-practices.md`. Put distinct conditional standards in separate topic files when their applicability differs enough to justify selective loading.

```text
skills/
└── skill-name/
    ├── SKILL.md
    └── references/
        ├── best-practices.md
        └── topic-name.md
```

Limit each file to 500 lines, including blank lines and examples. Keep related standards and exceptions together. See [Skill Anatomy](skill-anatomy.md#references) for topic links and reading requirements.

Best Practices are optional. Create them only when the skill requires domain-specific standards beyond its established responsibilities and requirements.

## Standard Structure

```markdown
# [Skill Name] Best Practices

A short description of the standards covered by this reference.

## 1. Foundational standards

- [Standard]
- [Standard]

## 2. Domain-specific standards

- [Standard]
- [Standard]

## 3. Additional standards

- [Standard]
- [Standard]
```

The section layout is a recommended pattern, not a rigid template.
Include only sections that serve the skill's responsibilities.

## Domain Guidance Types

| Type | Purpose |
|---|---|
| Principle | Guides engineering judgment. |
| Requirement | Defines a mandatory, observable condition. |
| Default | Applies when the request and established project conventions leave a choice open. |
| Pattern | Illustrates a proven way to satisfy standards without excluding valid alternatives. |

Distinguish these through wording or headings; do not require a label on every statement. Organize guidance by engineering concern, not execution order.

## Standard and Why

State the engineering standard and explain its rationale when that rationale helps the agent evaluate alternatives or trade-offs. Use concise bullets for self-explanatory standards and a Standard / Why table when comparison improves clarity. Related standards may share a rationale.

Preserve mandatory safeguards, applicable exceptions and evidence requirements. Respect established project architecture unless it violates a requirement or an authorized change replaces it. Do not turn implementation preferences into universal requirements. Keep necessary technical ordering where correctness depends on it.

Include scope, principles, standards, patterns, exceptions and anti-patterns only where useful. Examples are illustrative unless an established requirement makes a particular approach mandatory.

## Section Purposes

### Introduction

State the domain and scope of the standards in one or two sentences.

Do not repeat the skill's overview, activation conditions or ownership.

### Foundational Standards

Establish standards that apply broadly across the skill's
responsibilities.

Place general domain standards before specialized standards.

Include foundational standards only when necessary. Not every
Best Practices reference requires universally applicable sections.

### Domain-Specific Standards

Group related standards by responsibility, technical concern
or applicable context.

Each section should establish clear expectations that guide
implementation or evaluation.

Keep sections independently understandable.
Include the requirements, conditions and exceptions necessary
to apply their standards correctly.

Express dependencies as the required input, contract or evidence. Omit inline references to section numbers.

### Section Boundaries

Use descriptive, unique headings for sections.

- Keep related standards and their exceptions within the same
  section.
- Use nested headings for guidance belonging to a parent section.
- Distinguish actual section headings from headings inside
  fenced examples.
- Do not use fixed line numbers as section references.

A complete section includes its content and subordinate headings
until the next heading of equal or higher level.

## Content Boundaries

| Content | Owning document |
|---|---|
| Universal project rules | AGENTS.md |
| Skill activation and selection | SKILL.md |
| Ownership and constraints | SKILL.md |
| Required outcomes, prerequisites and completion evidence | SKILL.md |
| Domain-specific standards | Owning Best Practices reference |
| Engineering conventions and patterns | Owning Best Practices reference |
| Domain-specific defaults | Owning Best Practices reference |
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
- Keep `SKILL.md` unchanged when revising standards alone. When migrating the reference layout, update its path and any affected section references as part of that migration.
- Resolve conflicts by adjusting the affected Best Practices reference to align with the established `SKILL.md`.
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
- Do not repeat a standard in multiple sections.

Context efficiency must not compromise correctness, required
standards or applicable exceptions.

## Examples and Tables

Use examples when they clarify a standard that prose alone may leave ambiguous.

- Keep examples minimal, representative and technology-neutral where practical.
- Use a fenced code block when syntax, record layout or sample evidence is clearer in context.
- Use a table when readers need to compare cases or match a condition to an expected result, owner or source of evidence.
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

- State the boundary where a standard could be read as assigning adjacent work. For review standards, identify the evidence to assess and the verdict to support. Leave implementation and specialist verification to their established owners.
- Do not prescribe another skill's procedure.
- Do not impose skill invocation or routing requirements.
- Do not depend on lifecycle phases or task tracking.
- Express dependencies through contracts, inputs, outputs and required evidence.
- Do not duplicate standards owned by another domain.

## Maintenance

When updating Best Practices:

- Preserve existing section numbers and anchors where practical.
- Verify applicability conditions against section content.
- Verify that affected links and section references still resolve.
- Consolidate overlapping standards at their authoritative location.
- Preserve existing requirements and exceptions unless their
  change is intentional.
- Check affected skill instructions for inconsistencies.
- Replace duplicated technical documentation with references
  to authoritative sources.
- Remove standards only when they are redundant, obsolete or
  outside the owning domain.

## Verification

- [ ] Standards belong to the owning skill's domain.
- [ ] Standards are clear, actionable and verifiable.
- [ ] Mandatory requirements, defaults and recommendations are distinguishable.
- [ ] Required outcomes, prerequisites and completion evidence remain in SKILL.md.
- [ ] Principles, requirements, defaults and patterns are distinguishable.
- [ ] Rationale adds decision value without duplicating obvious standards.
- [ ] Universal rules remain in AGENTS.md.
- [ ] No unnecessary duplication or arbitrary constraints.
- [ ] Technology-specific guidance relies on applicable official documentation.
- [ ] No duplicated or version-dependent technical documentation.
- [ ] Examples clarify rather than prescribe unnecessary implementations.
- [ ] Applicable exceptions are explicit.
- [ ] The owning skill has a lowercase `references/best-practices.md` and any justified topic files, each at most 500 lines.
- [ ] References omit navigation and inline section-number pointers.
- [ ] Content remains proportional and model-neutral.
- [ ] Best Practices align with the established `SKILL.md`.
- [ ] The owning skill's responsibilities and procedures are preserved.
- [ ] Conflicts were resolved within Best Practices or reported separately when they require changes to `SKILL.md`.
- [ ] Applicability conditions are specific and accurate.
- [ ] Section boundaries preserve related guidance and exceptions.
