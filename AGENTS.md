# AGENTS.md

These instructions apply to the Agent Kit source repository. The rules installed into other projects come from `templates/AGENTS.template.md`. Keep repository-specific guidance here.

## Working in this repository

- Inspect the current files and Git diff before editing. Preserve existing work, including staged changes. Keep edits within the request and leave unrelated work on hold when asked.
- Read the affected section and the source that owns the rule before editing. Reuse unchanged sections already read. Widen the read when ownership, dependencies, approvals, or verification change.
- For a findings-only review or a proposal, report concrete issues and their locations. When asked to fix an issue, check whether it comes from the installer, the installed instructions, or both, and change it at the source.
- Commit, push, tag, and publish only when the user explicitly requests the action. Report when a requested edit is unstaged and the rest of the work is already staged.

## Template conventions

- Keep the shared Task Lifecycle in `templates/WORKFLOW.template.md`. It tracks the task as a whole. Each skill's **Work Procedure** describes the actions the agent uses it for.
- Use a consistent skill layout: Overview, Prerequisites, When to Use, When Not to Use, Ownership, principles where present, Work Procedure, and relevant supporting sections. Put selection triggers and exclusions in their respective sections. Keep diagnostic tables near the procedure. End with Completion Checklist and Reporting.
- Write each Work Procedure as flat, chronological numbered steps. Group constraints and skill changes with the actions they govern. Keep tables and reference material outside the steps.
- Keep skill procedures and Best Practices within their own scope. Put selection triggers in **When to Use** and record dependencies as prerequisites. Record the scope and next step before starting an authorized task.
- Keep Best Practices files easy to scan. Use a short scope statement, a **Navigation** table with **Read when** and **Sections** columns, then numbered rules. Write domain standards from the perspective of someone working in that area. Put project-type add-ons under their own heading and preserve existing section numbers and anchors.
## Content placement

The installed rules separate policy, task and skill content. Place each rule in exactly one file, using the first row that fits:

| Layer | File | Holds | Belongs here when |
|---|---|---|---|
| Policy | `templates/AGENTS.template.md` | Authorization and approval gates, priority order, stop conditions, verification limits, reporting honesty, violation records | It limits what any agent may do, whatever the task or skill |
| Task | `templates/WORKFLOW.template.md` | Lifecycle stages, skill selection rules, verification and closure, blockers, backlog intake, identity, readiness, classes, tiers, evidence and status terms | It governs the task as a whole, or more than one skill relies on it |
| Skill | `skills/<name>/SKILL.template.md` | When to Use, When Not to Use, the Work Procedure and the skill's checklists | Only that skill performs it, or it describes how that skill does its part |
| Skill standards | `skills/<name>/rules/BEST_PRACTICES.template.md` | Engineering standards for that kind of work and project-type add-ons | It is a quality standard for work done with that skill |

Supporting files hold no rules of their own:

- `templates/BACKLOG.template.md`: the register's sections and entry formats.
- `harness/README.md` and `harness/templates/checkpoint.md`: checkpoint and recovery mechanics.
- `templates/PROJECT.template.md`: project facts and how to record them.
- `templates/VIOLATIONS.template.md`: the violation record format.

When placing or moving content:

- Refer to a rule by file and section; never restate it elsewhere. A skill applies a WORKFLOW or AGENTS rule by naming it, such as "the closure rules in WORKFLOW.md section 1".
- References point to the same or a more general layer: skills may cite WORKFLOW and AGENTS, and WORKFLOW may cite AGENTS. AGENTS and WORKFLOW never describe a skill's steps.
- Put skill boundaries in the skills, and never name another skill inside a skill file. Open **When to Use** with one bullet stating the deciding condition, answerable from evidence. When two skills overlap, split them on one shared condition: one skill states it in **When to Use**, and the other lists the opposite in **When Not to Use** in the same words.
- A rule that a second skill starts to rely on moves from the skill to WORKFLOW.
- When moving a rule, keep its exceptions and approval gates, update every reference to it, and leave no paraphrase behind.
- After a move, search for a distinctive phrase of the rule. It should appear in one file only.

## Markdown and release documentation

- Use short paragraphs, bullets for unordered guidance, tables for comparisons, and numbered lists for sequences. Format named specialists as bold role names in prose.
- Keep template navigation local to the document. Add links between Markdown templates only when requested. The README can link to other documents. Check existing links and anchors after moving sections.
- Keep the README focused on installation, use, modes, updates, and reference. Update the glossary when shared terms change. For a release changelog update, describe the shipped changes and upgrade steps under the matching package version and preserve earlier release entries.

## Verification

- Check changed documents against the current installer and governing templates. Verify links, anchors, section order, numbering, and retained approval gates where applicable. Run `git diff --check`.
- For installation or compatibility changes, exercise `node bin/agent-kit.js` in a temporary Git repository. Check fresh installs and upgrades where affected. Use `--dry-run` for previews and inspect actual installed files when validating their contents or paths.
- For harness changes, distinguish installation from agent-driven recovery. Use a temporary Git fixture to check staged, unstaged, and untracked changes when recovery behavior is affected.
- Report what you checked and what remains unverified. Distinguish walkthroughs and token estimates from observed agent runs.
