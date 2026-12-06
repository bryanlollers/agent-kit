# Code Review and Quality: SHARED FULL SUITE RUNS

## Shared full-suite runs

- Run an early prerequisite check when it can unblock authorized work. Record what it unblocks, the source covered and which checks or reviews are outstanding. Keep its result separate from readiness for a closure run.
- For a grouped closure run, include entries marked `Required` whose task checks passed and reviews are complete, with no unresolved in-scope blockers. The tested source must contain all covered changes and prerequisites.
- Exclude reruns awaiting a documented diagnostic return condition. Keep the prior failure in the results until a justified rerun produces new evidence.
- Refresh stale task or review evidence under TASK_LIFECYCLE.md section 1 before running checks. Record covered IDs, the tested revision or identifiable working-tree snapshot, and the actual result of each check.
