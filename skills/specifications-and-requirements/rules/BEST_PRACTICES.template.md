# Specifications and Requirements Best Practices

Standards for requirements discovery, tool selection and project profiling.

## Navigation

| Read when | Sections |
|---|---|
| Defining outcomes or identifying tools | [1. Requirements and tools](#1-requirements-and-tools) |
| Creating or refreshing PROJECT.md | [2. Profile evidence](#2-profile-evidence) |

## 1. Requirements and tools

- Describe observable outcomes for the users and consumers in scope. Cover relevant error cases, access rules and data constraints. Keep implementation choices in the specification only when they constrain the outcome.
- When a request bundles independently verifiable capabilities, identify each capability, its users or consumers, and its observable outcome. Carry those groups into planning so each can be assigned covering checks.
- Check which tools the project already supports before proposing additions. Record why each required addition is needed and distinguish an available command from one that still needs setup.

## 2. Profile evidence

- Use dependency manifests and lockfiles for stack and versions, scripts and task runners for commands, and test, formatter, linter, container and CI configuration for tooling. Use source, repository documentation and Git history for ownership and conventions.
- For a missing or unprofiled PROJECT.md, fill what the sources establish. Set **Profiled at** to the short commit hash checked, or `no commits yet`. On later tasks, compare that revision with HEAD and inspect relevant staged, unstaged and new files. Refresh only entries whose sources changed. If the prior revision cannot be compared, recheck the relevant sources before updating the marker.
- Cite repository sources for `Detected` entries. Use `Confirmed` for choices the user stated or approved, `Assumed` for a default with its source, and `Unknown` where evidence is missing. Reconcile assumptions against the repository once implemented.
- Preserve confirmed entries and the user-maintained Approved decisions section. Report conflicts with current evidence. Keep the profile useful when some details are unknown.
