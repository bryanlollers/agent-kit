# AGENTS.md

These instructions govern work in the Agent Kit source repository.

> **Not for your project.** This file governs maintenance of the kit itself. Do not copy it into your own project.

## Working in This Repository

- Inspect current files and Git changes before editing. Preserve existing work, including staged and unstaged changes.
- Keep changes within the requested scope. Leave unrelated work on hold when asked.
- Read the affected instructions and their authoritative sources before editing. Reuse unchanged instructions already read. Widen the read when ownership, dependencies, authorization or verification requirements change.
- For findings-only reviews and proposals, report concrete issues and their locations without modifying files.
- When correcting an issue, determine whether it originates from the installer, distributable instructions or both. Correct it at its source.
- Commit, push, tag and publish only when the user explicitly requests the action.
- Report when requested changes are unstaged while other work is already staged.

## Context design principles (DO NOT CHANGE)

- Conciseness — Use the fewest words necessary without weakening requirements.
- Clarity — Prefer direct, actionable instructions over lengthy explanations.
- Context cohesion — Keep closely related instructions together.
- Clear ownership — Every rule and responsibility should have one authoritative owner.
- Minimal fragmentation — Separate files only when there is a meaningful benefit.
- Explicit constraints — Use direct language such as "Do not" for mandatory restrictions.
- Progressive detail — Present essential instructions first, followed by supporting details where necessary.
- Avoid redundancy — Do not repeat the same instruction in different forms across multiple files.

## Required Maintainer References

| When changing | Read in full |
|---|---|
| Skill instructions | `references/skill-anatomy.md` |
| Skill Best Practices | `references/best-practices-anatomy.md` |
| Skill ownership or constraints | `references/skill-ownership-and-constraints.md` |
| Routing, lifecycle, ownership, backlog or activation rules | `references/orchestration-patterns.md` |

Apply every relevant reference before editing.

Keep changes consistent with the established orchestration patterns. Update the catalog in the same change when an authorized design change modifies those patterns.

## Content Ownership

| Content | Authoritative location |
|---|---|
| Repository maintenance policies | Root `AGENTS.md` |
| Universal routing, conceptual lifecycle, progression, completion, activation, reporting and authorization policies | `templates/AGENTS.md` |
| Skill discovery and resolution of routing, prerequisite, progression and completion uncertainty | `skills/skill-master/SKILL.md` and its Best Practices |
| Specialist ownership, applicability, procedures, constraints and verification | Each skill's `SKILL.md` |
| Domain-specific standards and engineering practices | Each skill's `references/` Best Practices files |
| Skill structure and writing standards | `references/skill-anatomy.md` |
| Best Practices structure and writing standards | `references/best-practices-anatomy.md` |
| Orchestration design patterns and anti-patterns | `references/orchestration-patterns.md` |
| Technology-specific implementation and version-dependent behavior | Applicable official documentation |

- Preserve requirements, exceptions and authorization gates when relocating instructions.
- Update affected references when their authoritative source changes.
- Do not duplicate authoritative rules across files.

## Governing Template

`templates/AGENTS.md` is the always-loaded governing document for installed projects.

- Keep universal policies concise, explicit and enforceable.
- Keep activation requirements in always-loaded instructions or skill descriptions.
- Keep universal routing, outcome-driven progression and completion requirements in the governing template. Keep uncertainty resolution and skill discovery with `skill-master`.
- Treat lifecycle groupings as conceptual, not mandatory execution stages or exit gates.
- Keep specialist procedures and domain standards outside the governing template.
- Preserve sequential execution, authorization boundaries, mandatory verification, review and completion requirements.
- Preserve direct skill handoffs without introducing unnecessary routing calls.
- Maintain a dedicated Project-Specific Rules section for user-defined instructions and references.
- Preserve user-defined project rules during installation and updates.
- Check references to numbered governing sections before changing their numbering or responsibilities.

## Skills and Best Practices

- Follow Skill Anatomy when creating or modifying skill instructions.
- Follow Best Practices Anatomy when creating or modifying domain standards.
- Preserve each skill's established responsibilities and constraints unless an authorized change modifies them.
- Keep specialists independent of lifecycle phases, routing mechanisms, other skills and kit-specific state.
- Express dependencies as required inputs, evidence or established outcomes.
- Do not introduce fixed skill chains or execution dependencies between specialists.
- Refer to applicable official documentation instead of maintaining technology-specific implementation guides.
- Keep Backlog Management in the package and skill inventory, with backlog tracking optional at the project level.
- Keep Context Engineering outside the package and skill inventory.

## Distributable Instruction Isolation

- Treat Markdown under `templates/` and `skills/` as distributable package source.
- Read and edit distributable instructions when the task requires it, but do not apply them as repository governance.
- Do not invoke distributable skills while maintaining the repository.
- Execute distributable instructions only in an explicitly authorized, isolated test environment.
- Keep distributable skills outside tool discovery directories. Do not configure a development host to discover `skills/`.
- Keep root `references/` as maintainer-only content. Do not include it in installed packages.

## Markdown Conventions

- Use short paragraphs, bullets for unordered guidance, numbered lists for sequences and tables for comparisons.
- Reference skills in prose using their exact directory names enclosed in backticks. Tables, diagrams and code blocks are exempt.
- Use tables, diagrams and other illustrations when they improve comprehension.
- Preserve useful existing illustrations and update them when the information they represent changes.
- Keep template navigation local to the document. Add links between Markdown templates only when requested. The README may link to other documents.
- Check affected links and anchors when moving, renaming or removing sections.

## Project Documentation and Releases

- Keep the README focused on installation, usage, modes, updates and reference information.
- Update the glossary when shared terminology changes.
- For release changelog updates, document shipped changes and applicable upgrade steps under the matching package version.
- Preserve earlier release entries.

## Verification

- Check changed instructions against their authoritative references, governing templates and affected installer behavior.
- Verify affected links, anchors, section order, numbering, ownership boundaries, exceptions and authorization gates.
- For instruction changes under `templates/` or `skills/`, check the diff against the anti-patterns in `references/orchestration-patterns.md`.
- For installation or compatibility changes, exercise `node bin/agent-kit.js` in a temporary Git repository. Test fresh installations and upgrades where affected.
- Use `--dry-run` for previews. Inspect actual installed files when validating their contents or paths.
- For recovery changes, distinguish installer behavior from agent-driven recovery. Use temporary Git fixtures covering staged, unstaged and untracked changes where applicable.
- Verify preservation of user-defined project rules when installation or update behavior is affected.
- Run `git diff --check`.
- Report completed checks and remaining verification gaps. Distinguish static reviews, walkthroughs and token estimates from observed agent execution.
