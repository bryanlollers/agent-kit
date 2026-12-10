# AGENTS.md

These instructions govern work in the Agent Kit source repository.

> **Not for your project.** This file governs maintenance of the kit itself. Do not copy it into your own project. To use Agent Kit, install it with `npx @bryanlollers/agent-kit@latest`, which adds the distributable `AGENTS.md` from `templates/` and the skills. See the README for options.

## Working in this repository

- Inspect the current files and Git diff before editing. Preserve existing work, including staged changes. Keep edits within the request and leave unrelated work on hold when asked.
- Read the affected section and the source that owns the rule before editing. Reuse unchanged sections already read. Widen the read when ownership, dependencies, approvals, or verification change.
- For a findings-only review or a proposal, report concrete issues and their locations. When asked to fix an issue, check whether it comes from the installer, the installed instructions, or both, and change it at the source.
- Commit, push, tag, and publish only when the user explicitly requests the action. Report when a requested edit is unstaged and the rest of the work is already staged.

## Working with Skills

- Read `references/skill-anatomy.md`, this takes precedence over [Template  conventions](#template-conventions)
- Read `references/best-practices-anatomy.md` before creating or modifying skill Best Practices.
- Best Practices Anatomy takes precedence over the Best Practices formatting conventions below.

## Context design principles (DO NOT CHANGE)

- Conciseness — Use the fewest words necessary without weakening requirements.
- Clarity — Prefer direct, actionable instructions over lengthy explanations.
- Context cohesion — Keep closely related instructions together.
- Clear ownership — Every rule and responsibility should have one authoritative owner.
- Minimal fragmentation — Separate files only when there is a meaningful benefit.
- Explicit constraints — Use direct language such as "Do not" for mandatory restrictions.
- Progressive detail — Present essential instructions first, followed by supporting details where necessary.
- Avoid redundancy — Do not repeat the same instruction in different forms across multiple files.

## Tables, diagrams, and other illustrations

- Use visuals when they make information easier to understand, such as a table for comparing responsibilities or a diagram for showing workflow transitions.
- Preserve existing visuals when editing repository content. Update them when the information they depict changes.

## Distributable instruction isolation

- Treat Markdown under `templates/` and `skills/` as package source content. Read and edit it when the task requires it.
- Do not invoke distributable skills or apply distributable AGENTS.md, workflow, or Best Practices as repository governance.
- Execute distributable instructions only in an explicitly authorized, isolated test environment.
- Keep distributable skills outside tool discovery directories. Do not configure a development host to discover `skills/`.
- `references/` at the repository root holds maintainer references. It is not package content and is never installed.

## Template conventions

- Before changing routing, lifecycle, ownership, backlog or activation text in `templates/` or `skills/`, read `references/orchestration-patterns.md` in full. Keep changes consistent with its patterns, or update the catalog in the same change.
- Keep the standalone lifecycle in Skill Master. Each specialist owns its execution procedure.
- Keep skill selection, procedures and checklists in each skill's `SKILL.md`.
- Place each skill in `skills/<name>/SKILL.md` with YAML frontmatter containing `name` and `description`.
- Start each description with what the skill does, in the third person, followed by its trigger conditions ("Use when...").
- Give every skill these sections: **Overview**, **When to Use**, **Process**, **Common Rationalizations**, **Red Flags** and **Verification**. Preserve **Constraints** and **Ownership** where present, and preserve Skill Master's other sections.
- Write each Process as flat, chronological numbered steps. Group constraints and skill changes with the actions they govern. Keep tables and reference material outside the steps.
- Keep skill procedures and Best Practices within their own scope. Put selection triggers in **When to Use**, nest **When Not to Use** under it when needed, and list dependencies in **Prerequisites**. Record the scope and next step before starting an authorized task.
- Keep Best Practices files easy to scan. Use a short scope statement, a **Navigation** table with **Read when** and **Sections** columns, then numbered rules. Write domain standards from the perspective of someone working in that area. Put project-type add-ons under their own heading and preserve existing section numbers and anchors.
- Specialist skills should remain independent of lifecycle phases, routing mechanisms, other skills. They define their own responsibilities, inputs, processes, constraints and outcomes.

## Content placement

- Universal execution, activation, reporting and authorization policy: `templates/AGENTS.md`.
- Skill discovery, uncertain routing, lifecycle standards and final completion assessment: Skill Master. Each invoked skill performs and reports its own action.
- Skill execution and standards: each skill's `SKILL.md` and `references/BEST_PRACTICES.md`.
- Keep specialists independent. Express dependencies as required inputs, evidence or outcomes. Allow direct skill handoffs without introducing fixed skill chains or execution dependencies.
- Preserve exceptions and approval gates when moving rules. Update references and avoid duplicate authoritative rules. Keep Backlog Management in the package and skill inventory, with backlog tracking optional at the project level. Keep Context Engineering outside both.

## Markdown and release documentation

- Use short paragraphs, bullets for unordered guidance, tables for comparisons, and numbered lists for sequences. Format named specialists as bold role names in prose.
- Keep template navigation local to the document. Add links between Markdown templates only when requested. The README can link to other documents. Check existing links and anchors after moving sections.
- Keep the README focused on installation, use, modes, updates, and reference. Update the glossary when shared terms change. For a release changelog update, describe the shipped changes and upgrade steps under the matching package version and preserve earlier release entries.

## Verification

- Check changed documents against the current installer and governing templates. Verify links, anchors, section order, numbering, and retained approval gates where applicable. Run `git diff --check`.
- For changes to instruction text in `templates/` or `skills/`, check the diff against the anti-patterns in section 6 of `references/orchestration-patterns.md`.
- For installation or compatibility changes, exercise `node bin/agent-kit.js` in a temporary Git repository. Check fresh installs and upgrades where affected. Use `--dry-run` for previews and inspect actual installed files when validating their contents or paths.
- For harness changes, distinguish installation from agent-driven recovery. Use a temporary Git fixture to check staged, unstaged, and untracked changes when recovery behavior is affected.
- Report what you checked and what remains unverified. Distinguish walkthroughs and token estimates from observed agent runs.
