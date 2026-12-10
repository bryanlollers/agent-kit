---
name: architecture-review
description: Reviews architecture for degradation, fragmented responsibilities, inconsistent structural patterns and unjustified system complexity. Use when a change adds, removes or moves a source module or makes a module start or stop importing another module, or when an architecture or codebase audit or a reassessment of earlier findings is requested.
---

# Architecture Review

## Overview

Assess whether the project forms a coherent, discoverable and maintainable system beyond the quality of individual implementations.

Identify structural problems that increase coupling, fragment responsibilities, obscure ownership or make future changes unnecessarily difficult.

## Prerequisites

- Read `references/BEST_PRACTICES.md` in full before proceeding.
- Establish approved architecture, project conventions and applicable requirements.

## When to Use

- The change adds, removes or moves a source module, or makes a module start or stop importing another module.
- The user requests an architecture, structure or codebase audit.
- Earlier architectural findings need reassessment on changed source.

### When Not to Use

- The action assesses only localized implementation quality.
- The change only adds or removes names on an existing import or export.
- The action implements architectural corrections.
- The action requires only functional verification.

## Ownership

- Architectural coherence assessment.
- Structural degradation and architectural drift detection.
- Responsibility and dependency assessment across modules.
- Reassessment of architectural findings.

## Constraints

- Do not modify project source, configuration or tests.
- Do not impose an architectural pattern without demonstrated need.
- Do not assume that additional layers or directories improve architecture.
- Do not classify framework-required structure as architectural degradation.
- Do not expand correction scope beyond authorization.

## Process

1. Establish the assessment scope, approved architecture, project requirements and relevant conventions.
2. Inspect the project structure, entry points, modules, shared infrastructure and relevant configuration.
3. Trace actual responsibility ownership, dependency direction, data flow and cross-module interactions.
4. Compare the intended architecture with the actual implementation against applicable Best Practices.
5. Identify confirmed structural problems, their root causes, affected responsibilities and maintenance consequences.
6. Record each finding with its location, evidence, impact and required corrective outcome. Distinguish introduced degradation from pre-existing problems. Use existing engineering review findings on current source as evidence; do not record them again.
7. Report the assessment verdict and the outstanding corrective outcomes.
8. When invoked again, reassess affected architectural boundaries and dependencies against current source.

## Assessment Verdict

| Verdict | Meaning |
|---|---|
| Changes required | Confirmed in-scope architectural problems remain |
| Blocked | Missing evidence, prerequisites or authorization prevent a conclusion |
| No blocking architectural findings | No confirmed blocking architectural problems remain within the assessed scope |

An architectural assessment does not replace implementation review or functional verification.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| All tests pass | Functional correctness does not establish architectural integrity |
| Every file is clean | Individually maintainable files can form an unmaintainable system |
| The directories are organized | Directory structure does not establish responsibility boundaries |
| Each feature works independently | Runtime behavior does not prove structural independence |
| This is how existing features work | Existing degradation does not justify further degradation |
| More layers improve separation | Layers must serve distinct responsibilities |
| Everything is reusable | Reusability without ownership creates coupling |
| We can reorganize later | Unjustified structural debt increases future change costs |
| The framework supports this structure | Framework compatibility does not establish architectural suitability |

## Red Flags

- Multiple competing architectural patterns.
- Unclear or duplicated responsibility ownership.
- Circular dependencies and invalid dependency direction.
- Shared modules containing feature-specific behavior.
- Central modules accumulating unrelated responsibilities.
- Feature changes propagating across unrelated modules.
- Directory structures that obscure actual responsibilities.
- Excessive fragmentation or unnecessary architectural layers.
- Old and replacement architectures remaining active without justification.
- Architectural findings dismissed because implementation checks passed.

## Verification

- [ ] Intended and actual architecture established.
- [ ] Applicable structural boundaries and dependencies traced.
- [ ] Findings supported by current source evidence.
- [ ] Architectural root causes distinguished from localized symptoms.
- [ ] Introduced degradation and pre-existing problems distinguished.
- [ ] Corrective outcomes preserve approved behavior and contracts.
- [ ] Earlier findings reassessed against current architecture.
- [ ] Assessment limitations and blockers disclosed.
- [ ] No unauthorized modifications performed.
