---
name: architecture-review
description: Reviews architecture for degradation, fragmented responsibilities, inconsistent structural patterns and unjustified system complexity. Use when a change adds, removes or moves a source module or makes a module start or stop importing another module, or when an architecture or codebase audit or a reassessment of earlier findings is requested.
---

# Architecture Review

## Overview

Assess whether the project forms a coherent, discoverable and maintainable system.

Identify structural degradation that obscures responsibility ownership, increases coupling or makes future changes unnecessarily difficult.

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

1. Establish the assessment scope, applicable requirements, approved architectural decisions and project conventions.
2. Establish the intended and actual architecture according to Best Practices section 1. Identify missing decisions or evidence that affect the assessment.
3. Inspect affected modules, entry points, shared infrastructure, runtime composition and relevant configuration.
4. Trace responsibility ownership, dependency direction, contracts, state ownership and cross-module interactions.
5. For change assessments, compare affected architectural relationships before and after the change. Identify introduced, removed or altered boundaries, dependencies and responsibilities.
6. Assess the architecture against every applicable Best Practices section. Evaluate structural coherence, organization, complexity and long-term maintainability.
7. Trace representative change paths through affected modules, consumers and tests. Establish the structural consequences of identified weaknesses.
8. Record confirmed architectural findings according to Best Practices section 16. Distinguish introduced or worsened degradation, pre-existing problems, approved exceptions, potential risks and observations. Reuse current assessment evidence without duplicating findings.
9. Reassess applicable prior findings against current architectural relationships. Preserve unresolved findings and identify remaining evidence gaps.
10. Determine the applicable **Assessment Verdict** according to current findings and Best Practices section 17.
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

## Verification

- [ ] Assessment scope, requirements and applicable architectural standards are established.
- [ ] Intended and actual architecture are supported by evidence.
- [ ] Affected modules, boundaries, dependencies and responsibilities are traced.
- [ ] Architectural changes are compared against their previous state where applicable.
- [ ] Every applicable Best Practices section is assessed.
- [ ] Structural consequences are demonstrated through dependencies, consumers or change paths.
- [ ] Findings are supported by current source evidence.
- [ ] Architectural root causes are distinguished from localized implementation defects.
- [ ] Introduced or worsened degradation is distinguished from pre-existing problems.
- [ ] Confirmed findings are distinguished from potential risks and observations.
- [ ] Approved architectural decisions and exceptions are preserved.
- [ ] Corrective outcomes preserve approved behavior and contracts.
- [ ] Applicable prior findings are reassessed against current architecture.
- [ ] The verdict reflects unresolved findings and available evidence.
- [ ] Assessment coverage, limitations, blockers and outstanding evidence are disclosed.
- [ ] No project source, configuration or tests were modified.
