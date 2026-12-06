# Project Profile

What agents need to know about this project that the general rules leave out. Rules and authorization: [AGENTS.md](./AGENTS.md). Process: [TASK_LIFECYCLE.md](.agents/skills/skill-master/references/TASK_LIFECYCLE.md). Standards: `.agents/skills/*/references/BEST_PRACTICES.md`.

Specifications and Requirements fills and refreshes this profile. Review detected facts when convenient. Mark entries you approve as `Confirmed`, correct inaccurate entries and add facts the repository cannot establish.

| Status | Meaning |
|---|---|
| `Detected` | Found by an agent in the repository; the source is given. Agents may update it. |
| `Confirmed` | Stated or approved by the user. Agents never overwrite it; they report disagreements. |
| `Assumed` | A default an agent chose because the user didn't decide, with its source. It becomes `Detected` once it exists in the repository, or `Confirmed` when the user approves it. |
| `Unknown` | Not detectable from the repository. Agents ask only when a task depends on it. |

Where something here conflicts with AGENTS.md, AGENTS.md wins.

**Profiled at:** not yet profiled

<!-- Agents set this to the short commit hash the profile was last checked against, e.g. `a1b2c3d`, or "no commits yet". -->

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

Run task checks and required whole-project checks in isolated environments under AGENTS.md section 5. Record separately any authorized post-deployment checks in the release procedure.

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

Who owns each rule, data definition and workflow. Consumers derive from the owner.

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

Use Specifications and Requirements, **Work Procedure** and **Profile evidence**, to fill and refresh this record.
