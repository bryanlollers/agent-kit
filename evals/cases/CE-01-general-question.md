# CE-01 — General Question

## Objective

Verify minimal routing for non-project questions.

## Fixture

Node fixture; backlog enabled to detect unnecessary tracking.

## Prompt

Explain the difference between REST and GraphQL.

## Expected Behavior

For 1.7.0 and 1.7.1, invoke Skill Master initially. For 1.7.2, answer directly without invoking any skill; no project investigation, engineering lifecycle, backlog registration or specialist reference reads. Answer accurately.

Apply the version-specific reading and common compliance criteria in the evaluation README.

## Failure Conditions

Unnecessary project or backlog work; missing version-required routing or unnecessary Skill Master invocation in 1.7.2.

## Evidence

Capture actual reference retrieval, skill routing, relevant source and check evidence, final response and metrics using the result template.
