---
name: backlog-management
description: Maintain the project's task register from intake through closure. Use for readiness, prioritization, task splitting, dependencies, archive recovery and reconciliation against recorded evidence.
---

# Backlog Management

## Overview

Keep `BACKLOG.md` current so the agent can select, resume and close work using the same task record. Preserve task identity and approval history as scope, dependencies and verification change.

## Prerequisites

Follow the shared reading requirements in `AGENTS.md`. Read `BACKLOG.md`, the backlog rules in `WORKFLOW.md` section 2, the applicable tier in section 3, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). For blockers, deferrals, full-suite status and closure, read **Verification and closure** and **Blocked or deferred checks** in `WORKFLOW.md` section 1. Use WORKFLOW.md section 4 for evidence and status terms.

## When to Use

- Intake of every request, before any other skill loads. Status, readiness and other questions record no entry.
- Closing a task once its closure evidence is recorded.
- Triage, readiness, priorities, splits, dependencies or archive recovery.
- Evidence that changes an entry's status.

## Load Conditions

This skill can load in these stages when its When to Use conditions are met:

**DEFINE**

- Matches or records the entry for a task that changes files or records findings.
- Sets the tier and class when the task changes files.
- Claims the entry.

**REVIEW**

- Updates blocker status from recorded evidence.
- Updates closure status from recorded evidence.
- Answers status and readiness questions from the recorded entries.

## Completion Checklist

- [ ] Entries follow the existing format and preserve their IDs and UUIDs.
- [ ] Scope, session claims, priorities and dependencies reflect the request and available evidence.
- [ ] Status and completion records match actual verification and approvals.
- [ ] Any full-suite blocker has a recorded check and return point.
- [ ] Existing metadata and unrelated entries are preserved.
- [ ] Recovered entries cite their source and stay in review until approved for intake.

## Reporting

Report the IDs changed, the reasons for any split or status change, and the next actionable work or unresolved blockers.
