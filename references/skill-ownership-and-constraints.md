# Skill Ownership and Constraints

## Purpose

Guidelines for establishing clear skill boundaries and preventing undesirable agent behavior during skill execution.

Ownership and Constraints are optional sections in a skill's `SKILL.md`. Introduce or refine them when reviews, observed execution or compliance tests identify a meaningful boundary, ambiguity or behavioral gap.

Do not add either section solely for structural consistency.

## 1. Ownership

Ownership establishes the distinct responsibilities and outcomes a skill is accountable for.

### Objectives

- Establish clear boundaries between skills.
- Prevent ambiguous routing and responsibility overlap.
- Identify the authoritative owner of an action, decision or outcome.
- Prevent skills from assuming responsibilities that belong elsewhere.
- Preserve specialist independence.

### When to Establish Ownership

Add or refine Ownership when:

- Multiple skills could reasonably claim the same responsibility.
- Applicability criteria alone do not sufficiently distinguish responsibilities.
- A skill performs work outside its intended responsibility.
- An outcome has no clearly established owner.
- Reviews or execution tests reveal inconsistent routing or duplicated work.

### Writing Ownership

- Describe responsibilities and outcomes, not execution procedures.
- Use clear, distinct and concise statements.
- Establish what the skill owns rather than listing everything it does not own.
- Distinguish responsibilities from required inputs and supporting evidence.
- Keep ownership consistent with the skill's applicability criteria.
- Resolve overlapping ownership at its authoritative source rather than adding competing declarations.
- Do not introduce dependencies on other skills, lifecycle phases or kit-specific state.

Ownership does not grant authorization to perform restricted actions.

### Examples

Effective:

- Engineering review verdicts.
- Shared API contracts and wire formats.
- Root-cause isolation and confirmed defect correction.
- Persistent backlog records and recovery checkpoints.

Ineffective:

- Ensure the project works correctly.
- Handle all related technical concerns.
- Perform whatever work is necessary.
- Complete another skill's responsibilities when needed.

## 2. Constraints

Constraints establish explicit behavioral boundaries that apply while a skill is active.

They prevent undesirable actions within or outside the skill's intended scope that could compromise correctness, integrity, authorization, ownership or execution reliability.

### Objectives

- Prevent unauthorized or unintended actions.
- Prevent responsibility and scope violations.
- Protect established behavior, contracts and evidence.
- Prevent shortcuts that undermine the skill's intended outcomes.
- Address behavioral gaps identified through reviews and execution tests.

### When to Establish Constraints

Add or refine Constraints when:

- A skill performs an unexpected or undesirable action.
- Existing instructions permit an unintended interpretation.
- An action could undermine the skill's purpose or the reliability of its results.
- The skill requires a stricter boundary than the universal governing policies.
- Reviews or execution tests reveal recurring violations or procedural bypasses.
- A credible behavioral risk is identified through static instruction review.

### Writing Constraints

- State the prohibited action or required boundary directly.
- Use explicit language such as "Do not" for mandatory restrictions.
- Describe observable behavior rather than subjective intent.
- State applicable conditions and exceptions where necessary.
- Keep constraints specific to the skill's responsibilities or execution risks.
- Preserve authorized and legitimate execution paths.
- Address the underlying behavioral gap rather than a single observed symptom.
- Keep constraints model-neutral.

Do not repeat universal governing policies unless the skill requires a distinct or stricter boundary.

Constraints must not grant permissions, override governing authorization requirements or prevent legitimate actions within the skill's established responsibilities.

### Examples

Effective:

- Do not modify source code or tests during a read-only review.
- Do not change test expectations without evidence that they contradict established requirements.
- Do not apply a correction before establishing its cause or recording reproduction limitations.
- Do not close a task while mandatory completion requirements remain outstanding.

Ineffective:

- Be careful.
- Avoid mistakes.
- Do not do anything unnecessary.
- Always make the correct decision.

## 3. Content Boundaries

| Concern | Authoritative location |
|---|---|
| What the skill is accountable for | Ownership |
| When the skill applies | When to Use |
| When the skill does not apply | When Not to Use |
| Required inputs and supporting documents | Prerequisites |
| How the skill performs its responsibilities | Process |
| Skill-specific prohibited actions and behavioral boundaries | Constraints |
| Domain-specific quality and engineering standards | Best Practices |
| Excuses used to justify incorrect behavior | Common Rationalizations |
| Indicators of incorrect execution | Red Flags |
| Evidence required to establish successful execution | Verification |
| Universal authorization and behavioral policies | Governing AGENTS.md |
| Universal routing, progression and completion requirements | templates/AGENTS.md |
| Uncertain routing, prerequisites, progression or completion | skill-master |

Place each requirement with its authoritative owner.

Do not use Ownership or Constraints as substitutes for unclear applicability criteria, incomplete procedures or missing domain standards.

## 4. Evidence-Based Refinement

Use reviews and execution tests to identify whether Ownership or Constraints require refinement.

1. Identify the observed behavior or credible instruction gap.
2. Determine the underlying cause.
3. Identify the authoritative location responsible for preventing it.
4. Determine whether existing instructions already address the issue.
5. Refine the existing instruction or introduce the smallest necessary boundary.
6. Check for responsibility overlap, contradictions and unintended restrictions.
7. Verify that the refinement addresses the gap without preventing legitimate execution.

If the agent violated an existing clear instruction, do not automatically add another rule. Determine whether the issue concerns instruction clarity, applicability, placement or execution compliance.

Distinguish observed failures from potential risks identified through static review.

## 5. Maintenance

- Introduce Ownership and Constraints only when they serve a demonstrated purpose.
- Consolidate overlapping statements.
- Remove redundant, obsolete or unsupported restrictions.
- Preserve established boundaries unless an authorized design change modifies them.
- Update affected applicability criteria and responsibility mappings when ownership changes.
- Reassess constraints when the skill's responsibilities change.
- Do not accumulate model-specific workarounds or restrictions for isolated execution failures.
- Prefer a durable boundary over multiple narrow prohibitions.

## 6. Verification

- [ ] Each Ownership statement establishes a distinct responsibility or outcome.
- [ ] Ownership is consistent with applicability criteria and responsibility mappings.
- [ ] Each Constraint addresses an identifiable behavioral risk or instruction gap.
- [ ] Restrictions are explicit, observable and appropriately scoped.
- [ ] Legitimate execution paths remain available.
- [ ] Applicable exceptions and authorization boundaries are preserved.
- [ ] No unnecessary overlap exists with other skills or governing policies.
- [ ] Requirements remain model-neutral and context-efficient.
- [ ] Observed failures and potential risks are distinguished.
- [ ] Refinements address underlying gaps rather than accumulating redundant instructions.
