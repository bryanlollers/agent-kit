# Progress and blockers

## 6. Progress and evidence

Record material outcomes that support task continuity and completion.

- Summarize completed work and outstanding requirements.
- Record material decisions, assumptions and scope changes.
- Distinguish implementation results, verification results and review outcomes.
- Identify the scope covered by recorded verification.
- Record failed, blocked, skipped and unexecuted checks accurately.
- Preserve applicable approval decisions and explicitly accepted limitations.
- Distinguish historical evidence from evidence established against the current implementation.
- Do not duplicate complete logs or specialist reports when a concise summary and reference are sufficient.
- Do not record every action as a progress update.
- Do not claim verification or review outcomes that have not been established.

## 7. Blockers

Record the blocker, its effect on remaining work, affected checks, dependencies or approvals, and the condition for resumption.

Example entry within an active task:

```markdown
#### Blockers

- Dependency: TASK-014 must supply the agreed synthetic report fixture.
- Effect: The report import check remains outstanding.
- Resume when: The fixture is available and matches the agreed format.
```

Keep blocked tasks incomplete until evidence shows that the condition for resumption has been met.

## 8. Task continuity

- Identify existing tasks using their identity, scope and recorded evidence.
- Preserve previously established requirements and decisions.
- Assess recorded progress against available current evidence.
- Identify outstanding requirements, blockers and dependencies.
- Treat stale or incomplete evidence as requiring reassessment.
- Do not assume previously recorded checks remain valid after relevant changes.
- Do not fabricate missing execution history.
- Report the remaining work and available evidence without assuming ownership of specialist execution.
