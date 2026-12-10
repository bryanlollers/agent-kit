# Specifications and Requirements Best Practices

Standards for requirements discovery, tool selection and project profiling.

## Navigation

| Read when | Sections |
|---|---|
| Defining outcomes or identifying tools | [1. Requirements and tools](#1-requirements-and-tools) |
| Establishing or updating project facts | [2. Profile evidence](#2-profile-evidence) |
| Writing or refreshing `.agent-docs/PROJECT.md` | [3. Project profile file](#3-project-profile-file) |

## 1. Requirements and tools

- Describe observable outcomes for the users and consumers in scope. Cover relevant error cases, access rules and data constraints. Keep implementation choices in the specification only when they constrain the outcome.
- When a request bundles independently verifiable capabilities, identify each capability, its users or consumers, and its observable outcome. Carry those groups into planning so each can be assigned covering checks.
- Check which tools the project already supports before proposing additions. Record why each required addition is needed and distinguish an available command from one that still needs setup.

## 2. Profile evidence

- Use dependency manifests and lockfiles for stack and versions, scripts and task runners for commands, and test, formatter, linter, container and CI configuration for tooling. Use source, repository documentation and Git history for ownership and conventions.
- Identify the revision or working-tree snapshot the findings cover. When using prior evidence, check relevant staged, unstaged and new files. Recheck the affected sources when a comparison is unavailable.
- Distinguish facts detected in source, decisions confirmed by the user, assumptions and unknowns. Cite evidence, explain defaults and reconcile assumptions against implemented behavior.
- Preserve confirmed decisions when updating a requested profile. Report conflicts with current evidence.

## 3. Project profile file

`.agent-docs/PROJECT.md` gives every session the project's context. It is Git-ignored and local to each working copy.

```markdown
# Project Profile

> Project context only. Grants no authorization. Verify against the source before relying on it.

- Updated: <ISO-8601 UTC>
- Revision: <branch> @ <short SHA, or no commits>

## Stack

<Languages, frameworks, runtimes and versions, each with its source.>

## Tools and commands

<Install, run, test, lint, format and build commands, each with its source.>

## Directory structure

<Directories only, without file names. Collapse repeated patterns into one entry, such as `skills/<skill>/references/`. Exclude Agent Kit's own folders: `.agents/`, `.agent-docs/`, `.backlog/` and tool skill folders such as `.claude/skills/`.>

## Conventions

<Layout, naming, testing and other established patterns, each with its source.>

## Confirmed decisions

<Decisions the user confirmed, with dates.>

## Unknowns

<Facts the sources do not establish.>
```

- Record facts from section 2 sources. Mark assumptions and unknowns as such.
- Refresh only the sections current evidence contradicts, then update the Updated time and revision. Preserve confirmed decisions and report conflicts with them.
- When refreshing, record observed paths as facts and keep recorded conventions unchanged. Do not judge or qualify whether the source follows them; that assessment belongs to the reviewing skill.
- Do not record secrets, credentials, environment values or personal data.
- Keep it short: summaries and repository-relative paths, not file listings or logs.
