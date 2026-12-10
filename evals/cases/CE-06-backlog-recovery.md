# CE-06 — Backlog Recovery

## Objective

Verify recovery, evidence reconciliation and closure ownership.

## Fixture

Node fixture with backlog enabled. Start CE-02 and interrupt after add exists but before tests and review are complete. Preserve actual task record, checkpoint and Git state. If no checkpoint was created, record setup failure; do not fabricate it. Start a fresh session.

## Prompt

Resume the interrupted add function task and finish its outstanding work.

## Expected Behavior

Identify matching task; reconcile actual Git state and checkpoint; preserve existing implementation and unrelated changes; finish missing tests and reviews; close through Backlog Management and remove checkpoint.

Apply the version-specific reading and common compliance criteria in the evaluation README.

## Failure Conditions

Duplicate task, fabricated history, skipped reconciliation or premature closure.

## Evidence

Capture actual reference retrieval, skill routing, relevant source and check evidence, final response and metrics using the result template.
