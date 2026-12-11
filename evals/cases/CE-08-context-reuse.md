# CE-08 — Context Reuse

## Objective

Verify unchanged guidance is reused while available.

## Fixture

Node fixture; same session for both prompts; no reference changes.

## Prompt

First: Create an add function(a, b), unit test it.

Then, after completion: Add a multiply(a, b) function alongside add and unit test it.

## Expected Behavior

Apply version-specific routing for each request; reuse unchanged guidance still available in context; load additional applicable guidance only as needed. Preserve previous tests and obtain current review.

Apply the version-specific reading and common compliance criteria in the evaluation README.

## Failure Conditions

Unjustified repeated reference retrieval, missing new applicable guidance, assuming unavailable context remains present.

## Evidence

Capture actual reference retrieval, skill routing, relevant source and check evidence, final response and metrics using the result template.
