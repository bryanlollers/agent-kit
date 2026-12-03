# Glossary

Terms used in the Agent Kit documents. Part of this repository's documentation only: setup doesn't install it and the npm package doesn't include it. Section references (AGENTS.md §3, WORKFLOW.md §8) point to the installed files; in this repository they are under [templates/](templates/).

| Term | Meaning |
|---|---|
| **Approval gate** `◆` | A point where the agent stops that work until you name the action, such as "commit it" (AGENTS.md §3). Silence or a general "go ahead" isn't approval |
| **Decision point** `◇` | A point where the agent pauses for your judgment (ambiguity, conflicting rules, a serious risk) while continuing other authorized work |
| **Governing files** | `AGENTS.md`, `WORKFLOW.md`, `VIOLATIONS.md` and everything in `.agents/` except harness records. Agents edit them only with your approval |
| **Project records** | `BACKLOG.md`, `VIOLATIONS.md` and `PROJECT.md`: files the project writes to. Setup creates them once and never replaces them afterwards |
| **Project profile** | `PROJECT.md`: the project's stack, commands, ownership and conventions. Each entry is `Detected` (found by an agent, with its source), `Confirmed` (stated or approved by you) or `Unknown` |
| **Skill** | Instructions for one kind of work, in `.agents/skills/<name>/SKILL.md`, with its engineering standards in `rules/BEST_PRACTICES.md` |
| **Specialist, owning skill** | The skill for one domain: domain rules, backend, frontend or docs. The owning skill is the one whose domain a changed file belongs to |
| **Domain order** | Cross-domain work goes domain rules → backend → frontend → docs → reviewer, one domain at a time, each finished first |
| **Handoff note** | What one domain writes for the next: a rules handoff note (from domain rules) or an API contract note (from backend), kept in the task's checkpoint |
| **Task tier** | Small, Medium or Full, stated when a task starts (WORKFLOW.md §8). It decides whether the reviewer must give a verdict |
| **Reviewer verdict** | The read-only reviewer skill's judgment on a diff. Required for Full-tier tasks; never the same as your acceptance |
| **Own diff review** | The agent reviewing its own full diff and reporting what it checked; used instead of a reviewer verdict for Small and Medium tasks and in lite mode |
| **Covering tests** | The tests and checks that cover a change, filtered to the affected area. They run after each task without asking |
| **Full-suite run** | All tests plus the production build. Offered when the backlog is done; runs only if you accept |
| **Backlog, finding** | `BACKLOG.md` lists tasks and review findings with stable IDs (such as `REVIEW-001`), severity, evidence and status |
| **Evidence label, severity** | Fixed scales for findings: Confirmed, Observed, Inferred, Potential risk, Unverified; and Critical, High, Medium, Low, Observation (WORKFLOW.md §3–§4) |
| **Implemented, verified, accepted** | Three separate states: the agent implemented the change; checks ran and passed; you accepted it. Only you can accept |
| **Violation** | The agent's own confirmed breach of the rules, recorded in `VIOLATIONS.md`. Code defects are backlog findings instead |
| **Harness, checkpoint** | Session continuity in `.agents/harness/`: the active task, its stage and next step, and one checkpoint file per task, so a new session can resume |
| **Kit mode** | `full` (the default) or `lite`, set at the top of `AGENTS.md`. Lite relaxes process rules but keeps every approval gate |
| **Kit manifest** | `.agents/kit-manifest`: the installed kit version, tools and a hash of each installed file. `--update` and `--check` rely on it |
| **`.kit.md` file** | The kit's version of a file you already have, written next to it (for example `AGENTS.kit.md`) for you to merge, then delete |
| **Skill copies** | Copies of `.agents/skills/` in tool folders such as `.claude/skills/`, for tools that look there. Setup refreshes them; edit only `.agents/skills/` |
| **Add-on** | Extra standards in a skill's rules for a project type beyond web apps: A1 libraries, A2 command-line tools, A3 data pipelines, A4 mobile apps |
| **Enforcement, backstop** | Checks that work even if an agent ignores the rules: tool permission settings, the git pre-push hook, branch protection ([enforcement/](enforcement/README.md)) |
