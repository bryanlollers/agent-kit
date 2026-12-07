# AGENTS.md

These instructions apply to the Agent Kit source repository. The rules installed into other projects come from `templates/AGENTS.template.md`. Keep repository-specific guidance here.

## Working in this repository

- Inspect the current files and Git diff before editing. Preserve existing work, including staged changes. Keep edits within the request and leave unrelated work on hold when asked.
- Read the affected section and the source that owns the rule before editing. Reuse unchanged sections already read. Widen the read when ownership, dependencies, approvals, or verification change.
- For a findings-only review or a proposal, report concrete issues and their locations. When asked to fix an issue, check whether it comes from the installer, the installed instructions, or both, and change it at the source.
- Commit, push, tag, and publish only when the user explicitly requests the action. Report when a requested edit is unstaged and the rest of the work is already staged.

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

## Skill routing in this repository

Use `templates/WORKFLOW.template.md` and the Quick Reference in `skills/skill-master/SKILL.template.md` as the lifecycle and routing baseline. Confirm each skill's selection criteria and preserve authorization and backtracking rules.

## Template conventions

- Keep the shared lifecycle in `templates/WORKFLOW.template.md`; each skill owns its execution workflow.
- Keep skill selection, procedures and checklists in each skill's `SKILL.template.md`.
- Write each Work Procedure as flat, chronological numbered steps. Group constraints and skill changes with the actions they govern. Keep tables and reference material outside the steps.
- Keep skill procedures and Best Practices within their own scope. Put selection triggers in **When to Use**, nest **When Not to Use** under it when needed, and list dependencies in **Prerequisites**. Record the scope and next step before starting an authorized task.
- Keep Best Practices files easy to scan. Use a short scope statement, a **Navigation** table with **Read when** and **Sections** columns, then numbered rules. Write domain standards from the perspective of someone working in that area. Put project-type add-ons under their own heading and preserve existing section numbers and anchors.
## Content placement

- Universal execution, activation, reporting and authorization policy: `templates/AGENTS.template.md`.
- Discovery, selection, invocation, routing and handovers: Skill Master. Keep the routing table and stage transitions in Skill Master, and lifecycle gates, backtracking and evidence rules in the shared workflow. Each invoked skill performs and records its own action.
- Backlog intake and identity: the shared workflow.
- Skill execution and standards: each skill's `SKILL.template.md` and `rules/BEST_PRACTICES.template.md`.
- Keep specialists independent. Express dependencies as required inputs, evidence or outcomes and return outstanding work to Skill Master. Keep specialist-to-specialist instructions and routing out of specialist files.
- Preserve exceptions and approval gates when moving rules. Update references and avoid duplicate authoritative rules. Supporting project, backlog, violation and harness records retain their existing roles.

## Markdown and release documentation

- Use short paragraphs, bullets for unordered guidance, tables for comparisons, and numbered lists for sequences. Format named specialists as bold role names in prose.
- Keep template navigation local to the document. Add links between Markdown templates only when requested. The README can link to other documents. Check existing links and anchors after moving sections.
- Keep the README focused on installation, use, modes, updates, and reference. Update the glossary when shared terms change. For a release changelog update, describe the shipped changes and upgrade steps under the matching package version and preserve earlier release entries.

## Verification

- Check changed documents against the current installer and governing templates. Verify links, anchors, section order, numbering, and retained approval gates where applicable. Run `git diff --check`.
- For installation or compatibility changes, exercise `node bin/agent-kit.js` in a temporary Git repository. Check fresh installs and upgrades where affected. Use `--dry-run` for previews and inspect actual installed files when validating their contents or paths.
- For harness changes, distinguish installation from agent-driven recovery. Use a temporary Git fixture to check staged, unstaged, and untracked changes when recovery behavior is affected.
- Report what you checked and what remains unverified. Distinguish walkthroughs and token estimates from observed agent runs.
