# Project Profile

What agents need to know about this project that the general rules leave out. Rules and authorization: [AGENTS.md](./AGENTS.md). Process: [WORKFLOW.md](./WORKFLOW.md). Standards: `.agents/skills/*/rules/BEST_PRACTICES.md`.

**Agents fill this file; you don't have to.** On first use, an agent detects the stack, commands and conventions from the repository and fills in what it can (AGENTS.md section 1a and the last section of this file). In a new or empty project, it asks you instead, when a task first needs the answer, and records your choices as `Confirmed`. An incomplete file never blocks work. Review it when convenient: change `Detected` to `Confirmed` for entries that are right, correct the ones that aren't, and add what detection can't know.

| Status | Meaning |
|---|---|
| `Detected` | Found by an agent in the repository; the source is given. Agents may update it. |
| `Confirmed` | Stated or approved by the user. Agents never overwrite it; they report disagreements. |
| `Unknown` | Not detectable from the repository. Agents ask only when a task depends on it. |

Where something here conflicts with AGENTS.md, AGENTS.md wins.

## 1. Overview

| Item | Value | Status |
|---|---|---|
| What the project is | Unknown | Unknown |
| Who uses it | Unknown | Unknown |

## 2. Stack

| Area | Technology and version | Status / source |
|---|---|---|
| Language(s) | | |
| Framework(s) | | |
| Data storage (and test storage) | | |
| Background work | | |
| Client / UI | | |
| Testing and quality tools | | |
| Runtime / hosting | | |

Versions are authoritative in the dependency manifests; this table is a summary.

## 3. Commands

Agents run the checks covering a change after each task; the full suite and anything against real services or data only when authorized (AGENTS.md section 9).

| Purpose | Command | Status / source | Notes |
|---|---|---|---|
| Install dependencies | | | |
| Run tests | | | How to run a single test or file |
| Format check | | | Auto-fix only when authorized |
| Lint / type check | | | |
| Production build | | | |
| Start locally | | | |
| Migrate | | | Real databases need explicit authorization |
| Deploy | | | Needs explicit authorization |

Verification notes (e.g. "the app container is built from an image and doesn't see working-tree changes; rebuild first"):

- None recorded.

## 4. Module ownership

Who owns each rule, data definition and workflow (AGENTS.md section 4). Consumers derive from the owner.

| Module / path | Owns | Skill | Status / source |
|---|---|---|---|
| | | | |

### Single write paths

| Data | Only written through | Status / source |
|---|---|---|
| | | |

## 5. Conventions

| Convention | Value | Status / source |
|---|---|---|
| Branches | | |
| Commit messages | | |
| Pull requests (target, merge method, reviews) | | |
| Versioning scheme and version files | | |
| Changelog location and format | | |
| Release process | | |
| Naming and structure | | |

## 6. Approved decisions

Decisions agents must respect and not reopen. Only the user adds entries here; agents never add or change them.

| Decision | Date | Approved by |
|---|---|---|
| | | |

## 7. Known constraints and risks

| Constraint or risk | Status / source |
|---|---|
| | |

## 8. Further documentation

| Document | Read when | Status / source |
|---|---|---|
| | | |

## How agents maintain this file

AGENTS.md section 1a points here. Agents follow this section; it grants no permissions.

- **Missing or incomplete:** detect what the task needs from the repository and continue. Don't stop or ask the user to fill it in.
- **Detect from:** dependency manifests and lockfiles (e.g. `package.json`, `composer.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`, `pom.xml`, `*.csproj`, `Gemfile`), task runners (`Makefile`, `justfile`, package scripts), container and CI configuration, formatter, linter and test configuration, the directory structure, existing documentation such as README and CONTRIBUTING files, and git history (branch names, tags, merge style).
- **First run in a project:** if this file is missing, create it from the detected facts; if it has empty sections, fill them. This is part of adopting the kit and needs no separate authorization.
- **During other tasks:** add newly detected facts the task relied on. Never overwrite or remove entries marked `Confirmed`, and never change approved decisions (section 6); report disagreements instead.
- **Mark every entry:** `Detected` (with its source, e.g. "from `package.json`"), or `Confirmed` once the user has stated or approved it. Treat detected facts as WORKFLOW.md section 3 Observed or Inferred evidence, not as user decisions.
- **New or empty project:** when there is little or nothing to detect, ask the user for the stack and conventions as part of the first task that needs them. Ask only for what that task needs, with a recommendation for each question. Record the answers as `Confirmed`, and your own later choices as `Detected` once they exist in the repository.
- **What detection can't establish:** business rules, approved decisions, module ownership the code doesn't make clear, and release policy. Leave these `Unknown`, and ask only when the current task depends on them.
- **Commands:** a detected command runs only as AGENTS.md section 9 allows. Note in the report which commands were detected rather than confirmed.
