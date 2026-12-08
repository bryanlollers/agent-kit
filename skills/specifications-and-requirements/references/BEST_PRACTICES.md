# Specifications and Requirements Best Practices

Standards for requirements discovery, tool selection and project profiling.

## Navigation

| Read when | Sections |
|---|---|
| Defining outcomes or identifying tools | [1. Requirements and tools](#1-requirements-and-tools) |
| Establishing or updating project facts | [2. Profile evidence](#2-profile-evidence) |

## 1. Requirements and tools

- Describe observable outcomes for the users and consumers in scope. Cover relevant error cases, access rules and data constraints. Keep implementation choices in the specification only when they constrain the outcome.
- When a request bundles independently verifiable capabilities, identify each capability, its users or consumers, and its observable outcome. Carry those groups into planning so each can be assigned covering checks.
- Check which tools the project already supports before proposing additions. Record why each required addition is needed and distinguish an available command from one that still needs setup.

## 2. Profile evidence

- Use dependency manifests and lockfiles for stack and versions, scripts and task runners for commands, and test, formatter, linter, container and CI configuration for tooling. Use source, repository documentation and Git history for ownership and conventions.
- Identify the revision or working-tree snapshot the findings cover. When using prior evidence, check relevant staged, unstaged and new files. Recheck the affected sources when a comparison is unavailable.
- Distinguish facts detected in source, decisions confirmed by the user, assumptions and unknowns. Cite evidence, explain defaults and reconcile assumptions against implemented behavior.
- Preserve confirmed decisions when updating a requested profile. Report conflicts with current evidence.
