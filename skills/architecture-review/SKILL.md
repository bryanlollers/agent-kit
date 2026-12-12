---
name: architecture-review
description: Reviews architecture across modules for structural drift, coupling and fragmented responsibilities. Use when a change adds, removes or moves a source module, starts or stops imports between modules, or requires an architecture, structure or codebase audit or follow-up on architectural findings.
---

# Architecture Review

## Overview

Assess whether the project forms a coherent, discoverable and maintainable system.

Identify structural degradation that obscures responsibility ownership, increases coupling or makes future changes unnecessarily difficult.

## Prerequisites

- Read [the foundational standards](references/best-practices.md) in full.
- Establish approved architecture, project conventions and applicable requirements.

Read the applicable topics in full before the affected action. Reassess applicability when scope or evidence changes. Reuse any reference whose full, current contents are already in context.

- [When assessing project layout or module discoverability](references/project-organization.md)
- [When assessing shared infrastructure, test architecture or configuration](references/supporting-structures.md)
- [When assessing complexity, change propagation, structural drift or debt](references/maintainability.md)
- [When assessing contracts, communication, state or data ownership across boundaries](references/system-interactions.md)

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

1. Establish the assessment scope, applicable requirements, approved architectural decisions and project conventions.
2. Establish the intended and actual architecture according to the architectural baseline standards. Identify missing decisions or evidence that affect the assessment.
3. Inspect affected modules, entry points, shared infrastructure, runtime composition and relevant configuration.
4. Trace responsibility ownership, dependency direction, contracts, state ownership and cross-module interactions.
5. For change assessments, compare affected architectural relationships before and after the change. Identify introduced, removed or altered boundaries, dependencies and responsibilities.
6. Assess the architecture against every applicable standard. Evaluate structural coherence, organization, complexity and long-term maintainability.
7. Trace representative change paths through affected modules, consumers and tests. Establish the structural consequences of identified weaknesses.
8. Record confirmed architectural findings according to the architectural findings standards. Distinguish introduced or worsened degradation, pre-existing problems, approved exceptions, potential risks and observations. Reuse current assessment evidence without duplicating findings.
9. Reassess applicable prior findings against current architectural relationships. Preserve unresolved findings and identify remaining evidence gaps.
10. Determine the applicable **Assessment Verdict** according to current findings and the assessment acceptance standards.
11. Complete applicable **Verification** and report findings, assessment coverage, corrective outcomes, maintenance consequences, blockers and outstanding evidence.

## Assessment Verdict

Determine the verdict in the following order:

| Verdict | Condition |
|---|---|
| Changes required | One or more confirmed in-scope architectural violations remain |
| Blocked | No confirmed in-scope architectural violations remain, but missing evidence, prerequisites or authorization prevent a conclusion |
| No blocking architectural findings | Every applicable architectural standard is satisfied within the assessed scope |

Confirmed architectural violations take precedence over assessment blockers. Report both when they coexist.

Report pre-existing problems, approved exceptions, potential risks, observations and evidence gaps separately from confirmed in-scope violations.

The verdict applies only to the assessed architectural scope and available evidence. An architectural assessment does not replace implementation review or functional verification.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| All tests pass | Functional correctness does not establish architectural integrity |
| Every file is clean | Individually maintainable implementations can form an unmaintainable system |
| The directories are organized | Directory structure does not establish responsibility boundaries |
| Each feature works independently | Runtime behavior does not prove structural independence |
| This is how existing features work | Existing degradation does not justify further degradation |
| More layers improve separation | Layers must serve distinct responsibilities |
| Everything is reusable | Shared behavior requires coherent ownership |
| Splitting this module makes it cleaner | Fragmentation must improve responsibility boundaries |
| A central service makes everything accessible | Centralization must not obscure ownership or introduce unrelated coupling |
| The framework supports this structure | Framework compatibility does not establish architectural suitability |
| This pattern is an industry standard | Architectural choices must serve actual project requirements |
| We can reorganize later | Unjustified structural debt increases future change costs |
| These modules look coupled | Demonstrate the dependency or change path |
| No findings means insufficient assessment | Zero findings is valid when supported by assessment coverage |

## Red Flags

- Architectural conclusions based only on directory names or file counts.
- Recurring implementation habits treated as approved architectural decisions.
- Multiple competing architectural patterns without distinct purposes.
- Unclear or duplicated responsibility ownership.
- Circular dependencies and invalid dependency direction.
- Hidden dependencies through shared state or side effects.
- Cross-module access that bypasses authoritative owners.
- Shared modules containing feature-specific behavior.
- Central modules accumulating unrelated responsibilities.
- Feature changes propagating across unrelated modules.
- Directory structures that obscure actual responsibilities.
- Excessive fragmentation or unnecessary architectural layers.
- Speculative boundaries and extension mechanisms.
- Old and replacement architectures remaining active without justification.
- Framework-required structure classified as degradation without evidence.
- Localized implementation defects reported as architectural findings without structural consequences.
- Architectural findings dismissed because implementation checks passed.
- Unrelated restructuring demanded without demonstrated need.

## Verdict dependency

For reviews of changed files, obtain the current engineering verdict before issuing an architecture verdict. Architecture-only audits of existing source can proceed from their own evidence. Inspection can begin as soon as the relevant boundaries are available.

## Verification

- [ ] Compare the intended and observed architecture across the requested scope, including affected boundaries, responsibilities and dependencies. Apply every applicable standard and use the prior state where applicable.
- [ ] Ground findings and reassessments in current source and trace their consequences. Distinguish structural causes, local defects, pre-existing issues and potential risks. Check affected decisions, exceptions, behavior and contracts.
- [ ] Issue a verdict supported by the assessed scope, evidence and unresolved findings. Disclose coverage limits and blockers. Confirm the review left project source, configuration and tests untouched.
