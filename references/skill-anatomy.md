# Skill Anatomy

This document describes the structure and format of agent-skills skill files. Use this as a guide when contributing new skills or understanding existing ones.

## File Location

Every skill lives in its own directory under `skills/`:

```
skills/
  skill-name/
    SKILL.md           # Required: The skill definition
    scripts/           # Optional: Runnable helpers for skill actions
    references/        # Optional: Skill-specific reference documentation
      best-practices.md # Optional: Domain standards
    supporting-file.md # Optional: Reference material loaded on demand
```

`SKILL.md` is the only required file. Add `scripts/` or `references/` only when the skill actually needs them, and omit them entirely for simpler skills.

## SKILL.md Format

### Frontmatter (Required)

```yaml
---
name: skill-name-with-hyphens
description: Provides [responsibility or outcome]. Use when [specific trigger conditions].
---
```

**Rules:**
- `name`: Lowercase, hyphen-separated. Must match the directory name.
- `description`: Start with what the skill does in third person, then include one or more clear "Use when" trigger conditions. Include both *what* and *when*. Maximum 1024 characters.
- Top-level keys are limited to the [Agent Skills specification](https://agentskills.io) fields: `name`, `description`, `license`, `compatibility`, `metadata`, and `allowed-tools`.


**Why this matters:** Agents discover skills by reading descriptions. The description is injected into the system prompt, so it must tell the agent both what the skill provides and when to activate it. Do not summarize the workflow — if the description contains process steps, the agent may follow the summary instead of reading the full skill.

### Standard Sections (Recommended Pattern)

The frontmatter contract above is required. The section layout below is a recommended pattern, not a rigid template: equivalent headings are acceptable when they serve the same purpose clearly.

```markdown
# Skill Title

## Goal and Why

| Goal | Why |
|---|---|
| The result the skill aims to deliver. | The practical reason the result matters. |

## Prerequisites
- Required inputs, evidence or established outcomes.
- Required supporting references, when applicable.

## When to Use
- Bullet list of triggering conditions (symptoms, task types)
- When NOT to use (exclusions)

## [Specific Techniques / Patterns]
Detailed guidance for specific scenarios.
Code examples, templates, configuration.

## Common Rationalizations
| Rationalization | Reality |
|---|---|
| Shortcut that bypasses a requirement | Requirement at risk |

## Red Flags
- Behavioral patterns indicating the skill is being violated
- Things to watch for during review

## Verification
- [ ] Confirm the assigned action delivered the applicable result.
- [ ] Verify the result against the relevant requirements and record supporting evidence.
- [ ] Report outstanding requirements, checks and blockers.
```

## Section Purposes

### Goal and Why

Place this section immediately after the skill title and before Prerequisites. Use one row with a Goal column for the intended outcome and a Why column for the practical consequence or trade-off that makes it matter. Keep applicability, prerequisites, constraints and verification with their authoritative sections. Remove purpose or rationale repeated elsewhere in the skill.

### Prerequisites

Establish the inputs, evidence, references and conditions
required before performing the skill's applicable actions.

- Include only prerequisites necessary for the skill's work.
- Express dependencies as required inputs, evidence or
  established outcomes.
- Declare Best Practices when the skill has them.
- Keep prerequisites usable without project instruction files or shared execution state.
- Do not prescribe other skill invocations.

### When to Use
Helps agents and humans decide if this skill applies to the current task. Include both positive triggers ("Use when X") and negative exclusions ("NOT for Y").

### Common Rationalizations
Use this section when a recurring shortcut merits a concrete explanation. Reference the applicable requirement.

### Red Flags
Observable signs that the skill is being violated. Useful during code review and self-monitoring.

### Verification
Use a concise checklist that applies across the skill's supported tasks. Describe how to confirm the assigned result meets applicable requirements and what evidence establishes completion. Specify when a check applies if it depends on the kind of work or what changed. Account for unmet requirements and missing evidence when the action remains incomplete.

Keep criteria observable and specific to the skill's responsibilities. Refer to established procedures for detailed checks. Identify outstanding evidence required for overall completion.


## References

Keep domain standards under `skills/<name>/references/`.

Require a full read of `references/best-practices.md` when the skill applies. If the standards use topic files, link each topic directly from Prerequisites and use the condition for reading it as the link label. Require a full read of applicable topics before the affected action and reassess applicability when scope or evidence changes. Allow reuse when the full, current reference is already in context.

Read applicable project instructions and supporting evidence before the affected action.

Structure Best Practices according to
[Best Practices Anatomy](best-practices-anatomy.md).

## Context Efficiency

Skills load on demand. Skill descriptions support discovery,
while the complete SKILL.md defines the skill's responsibilities. Multiple applicable skills can remain loaded. Their actions depend on required inputs and evidence.

- **Keep SKILL.md under 500 lines.** Move detailed reference
  material into supporting files.
- **Write specific descriptions.** Establish clear activation
  conditions without duplicating the skill body.
- **Keep Best Practices compact.** Group standards that apply together. Use topic files when applicability differs enough to save a meaningful read.
- **Keep references one level deep.** Avoid chains of supporting
  files.
- **Avoid duplication.** State standards once with their authoritative owner. Express cross-domain needs as evidence requirements.
- **Preserve completeness.** Context efficiency must not weaken
  prerequisites, ownership, constraints, authorization or
  verification requirements.

## Writing Principles

1. **Outcome-driven.** State required outcomes, prerequisites, constraints and completion evidence. Omit scripted workflows and let the agent choose its method. Express necessary ordering through the approval, decision or evidence required before the affected action.
2. **Specific over general.** Name the behavior the checks must cover and the evidence that establishes success.
3. **Evidence over assumption.** Every verification checkbox requires proof.
4. **Progressive disclosure.** Main SKILL.md is the entry point. Supporting files are loaded only when needed.
5. **Token-conscious.** Every section must justify its inclusion. If removing it wouldn't change agent behavior, remove it.
6. **Model-neutral.** See [Avoid Model-Specific Workarounds](#avoid-model-specific-workarounds).

## Avoid Model-Specific Workarounds

Skills in this pack run on many agents and model generations. A step that exists because one model gets a specific call wrong is a liability on every other model: it constrains agents that would have solved the task directly, and it spends turns that stronger models need for the actual work. Cross-model transfer measurements ([WikiSkill, arXiv:2608.27454](https://arxiv.org/abs/2608.27454)) show skills authored against one model's execution failures can leave a stronger model performing *worse than with no skill at all*.

Two smells to check for before proposing skill content:

- **Over-specified mechanics.** Prescribing an exact command form or serialization detail where stating the goal alone would do. If the justification is "model X gets this wrong otherwise", it's a workaround, not a procedure.
- **Fragmented diagnostics.** A multi-step inspection sequence where one step would confirm the same thing. Every extra step spends turns, and turn budget is finite.

This is about skill *content*; the portability of `references/` *paths* is a separate concern (see [References](#references)).

## Naming Conventions

- Skill directories: `lowercase-hyphen-separated`
- Skill files: `SKILL.md` (always uppercase)
- Supporting files: `lowercase-hyphen-separated.md`
- Shared references: stored in the root `references/` directory, not inside skill directories (see [Shared References](#references) for why).
- Skill-specific references: stored under `skills/<name>/references/`.

## Required vs Recommended

Required:

- A `skills/<skill-name>/SKILL.md` file
- Valid YAML frontmatter with `name` and `description`
- A description that includes both what the skill does and when to use it

Recommended:

- The standard section flow shown above
- Supporting files only when they keep the main `SKILL.md` focused

## Optional Sections

Ownership and Constraints are optional sections. Establish or refine them according to `skill-ownership-and-constraints.md`.
