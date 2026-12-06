# Debugging and Diagnostics: WORKFLOW

## Work Procedure

1. Reproduce a reported failure or a failed check against the current source.
2. Isolate and records its cause before any correction, from approved log or trace evidence when the failure doesn't reproduce locally.
3. Name the stage the cause points to, so the task backtracks under TASK_LIFECYCLE.md section 1.
4. Report the reproduction, the supported cause and the check that would confirm a fix.

## Completion Checklist

- [ ] Expected and observed behavior are tied to a source revision or snapshot.
- [ ] Reproduction steps or their limits are recorded.
- [ ] The explanation distinguishes observations from hypotheses.
- [ ] The record identifies the affected boundary and the next useful check.

## Diagnosis Cycle

```text
Record expected vs observed -> reproduce -> narrow the boundary
-> form one hypothesis -> test it with one observation
-> confirm the cause or discard the hypothesis
```

Narrow by halving: compare a working and a failing input, revision or configuration, and check the midpoint. Change one variable per observation.

## Reporting

Report the symptom, reproduction status, supporting evidence and confirmed cause or remaining uncertainty. Include the next diagnostic or verification action.
