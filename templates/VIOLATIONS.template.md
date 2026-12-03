# Governance Violation Record

A record of the agent's own confirmed breaches of the rules it works under: AGENTS.md, WORKFLOW.md, the skills and their `rules/`, `.agents/rules/PRINCIPLES.md`, and approved decisions in PROJECT.md. "Confirmed" means reviewer rules section 6 Confirmed evidence.

Not violations: defects found in the code, whoever wrote them and whenever. Those are findings and go in BACKLOG.md. Actions the user authorized beforehand aren't violations either; an exception the user approves afterwards is recorded with status Accepted Exception.

Entries must be preserved throughout development, including after their resolution.

## Severity

reviewer rules section 7, Critical to Low. Observation isn't used here: a confirmed breach is always a violation.

## Status Definitions

- **Open:** Confirmed and unresolved.
- **Deferred:** Resolution explicitly deferred by the project owner.
- **Resolved:** Corrected and appropriately verified.
- **Accepted Exception:** Explicitly authorized by the project owner within a defined scope.
- **Invalidated:** Subsequent evidence establishes that the original finding was incorrect.

## Violation Records

<!-- Append new violation records below. Preserve all historical entries. Format:

### V-NNN - <Short description>

- **Date:** <date>
- **Agent:** <tool and model, e.g. Claude Code, Opus 5.5>
- **Severity:** <reviewer rules section 7>
- **Rule:** <document and section>
- **What happened:** <facts>
- **Impact:** <consequence>
- **Correction:** <what was done>
- **Status:** <status above, with verification>
-->
