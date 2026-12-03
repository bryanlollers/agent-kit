# AGENTS.md

These instructions apply to the Agent Kit source repository. The rules installed into other projects come from `templates/AGENTS.template.md`. Keep repository-specific guidance here.

## Working in this repository

- Inspect the current files and Git diff before editing. Preserve existing work, including staged changes. Keep edits within the request and leave unrelated work on hold when asked.
- Read the affected section and the source that owns the rule before editing. Reuse unchanged sections already read. Widen the read when ownership, dependencies, approvals, or verification change.
- For a findings-only review or a proposal, report concrete issues and their locations. When asked to fix an issue, check whether it comes from the installer, the installed instructions, or both, and change it at the source.
- Commit, push, tag, and publish only when the user explicitly requests the action. Report when a requested edit is unstaged and the rest of the work is already staged.

## Template conventions

- Keep the shared Task Lifecycle in `templates/WORKFLOW.template.md`. It tracks the task as a whole. Each specialist's **Work Procedure** describes the actions for its assigned work.
- Use a consistent skill layout: overview, prerequisites, ownership where applicable, when to use, principles where present, Work Procedure, and relevant supporting sections. Keep diagnostic tables and handoff details near the procedure. End with Completion Checklist and Reporting.
- Write each Work Procedure as one flat, chronological numbered list. Group constraints with the actions they govern. Use conditions for steps that only apply sometimes. Keep tables and reference material outside the list.
- Mark transfers as `[Handoff: action]`. Name what is passed and who receives it. Follow prerequisites before dependent work and identify where work resumes after a handoff.
- Keep Best Practices files easy to scan. Use a short scope statement, a **Navigation** table with **Read when** and **Sections** columns, then numbered rules. Put project-type add-ons under their own heading and preserve existing section numbers and anchors.
- Keep each rule where agents use it. Authorization and shared verification policy belong in the AGENTS template. Lifecycle, intake, and tiers belong in WORKFLOW. Role actions belong in SKILL, domain standards in BEST_PRACTICES, and recovery in the harness. Shorten duplicates without dropping exceptions or approval gates.

## Markdown and release documentation

- Use short paragraphs, bullets for unordered guidance, tables for comparisons, and numbered lists for sequences. Format named specialists as bold role names in prose.
- Keep template navigation local to the document. Add links between Markdown templates only when requested. The README can link to other documents. Check existing links and anchors after moving sections.
- Keep the README focused on installation, use, modes, updates, and reference. Update the glossary when shared terms change. For a release changelog update, describe the shipped changes and upgrade steps under the matching package version and preserve earlier release entries.

## Verification

- Check changed documents against the current installer and governing templates. Verify links, anchors, section order, numbering, and retained approval gates where applicable. Run `git diff --check`.
- For installation or compatibility changes, exercise `node bin/agent-kit.js` in a temporary Git repository. Check Full and Lite output when both apply. Use `--dry-run` for previews and inspect actual installed files when validating their contents or paths.
- For harness changes, distinguish installation from agent-driven recovery. Use a temporary Git fixture to check staged, unstaged, and untracked changes when recovery behavior is affected.
- Report what you checked and what remains unverified. Distinguish walkthroughs and token estimates from observed agent runs.
