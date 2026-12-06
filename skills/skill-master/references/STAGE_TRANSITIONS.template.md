# Skill Master: STAGE TRANSITIONS

## Stage transitions

Use the current stage's column to route the next action. Apply the backtracking, authorization, and closure rules in TASK_LIFECYCLE.md and AGENTS.md.

| Destination | From VERIFY | From REVIEW | From FINALIZE |
|---|---|---|---|
| **DEFINE** | A requirement, acceptance criterion, or assumption is wrong, or a choice blocks progress. | Review identifies a problem with the requirements or a blocking choice. | A final check exposes a problem with the requirements or a blocking choice. |
| **PLAN** | The approach, dependency order, or a plan step is wrong. | Review identifies a flaw in the approach or plan. | A final check shows the plan needs correction. |
| **BUILD** | Fix an in-scope defect or add or correct a covering check. | Address an in-scope defect or an inadequate check found in review. | A final check uncovers an in-scope defect or a check that needs to be added or corrected. |
| **VERIFY** | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. | Rerun an existing check with missing or stale results, or diagnose an unexplained failure. |
| **REVIEW** | Advance after applicable checks pass. Route a required separate verdict on available evidence under **Blocked or deferred checks** when a check cannot run. | Complete remaining reviews and finalize the full-suite decision. | Refresh review evidence affected by final changes or completed checks. If verification needs updating first, route to VERIFY. |
| **FINALIZE** | Proceed through REVIEW first. | Advance when the applicable exit gates are met. | Continue applicable final actions and close the entry once closure requirements are met. |

Use **debugging-and-diagnostics** for unexplained failures routed to VERIFY. When DEFINE resolves a blocking choice, revisit any affected requirements or plan before resuming at the recorded return point.
