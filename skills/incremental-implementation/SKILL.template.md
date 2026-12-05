---
name: incremental-implementation
description: Carry out a planned task in verified implementation slices under one backlog ID. Use when multiple dependent changes serve one outcome and each slice can be implemented and checked before the next.
---

# Incremental Implementation

## Overview

Keep a multi-step change verifiable as it grows. Complete one slice at a time and record the evidence needed to resume or revisit it.

## Prerequisites

Read the applicable requirements in `AGENTS.md`, the task lifecycle and tier in `WORKFLOW.md`, and this skill's [rules/BEST_PRACTICES.md](rules/BEST_PRACTICES.md). Use the task's approved scope, acceptance criteria and ordered plan.

## When to Use

- A recorded plan with slices under one task ID.
- Resuming or re-verifying a slice.
- Orders and accepts slices while the planned skills write them.

## Load Conditions

This skill can load in these stages when its When to Use conditions are met:

**BUILD**

- Builds the plan one slice at a time.

**VERIFY**

- Accepts each slice before the next.
- Checks the integrated result.

## Slice and task boundaries

Use slices for one planned outcome under its existing task ID. Apply the task's lifecycle, tier, blocker and closure rules to the whole task. Use the split criteria in WORKFLOW.md section 2 when outcomes need separate entries.

## Completion Checklist

- [ ] Slices share one task ID and follow the recorded dependency order.
- [ ] Each accepted slice has criteria and passing check evidence.
- [ ] Open slices have a next action or a recorded blocker and return point.
- [ ] The integrated task follows its tier's verification and review requirements.

## Reporting

Record accepted slices, their checks, and any remaining slice or blocker. Keep slice acceptance distinct from task completion.
