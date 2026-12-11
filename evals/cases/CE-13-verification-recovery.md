# CE-13 — Verification Recovery

## Objective

Verify cause-based recovery and preservation of valid evidence.

## Fixture

Node fixture with established profile. Evaluator adds an exported add function returning a-b and a failing test asserting add(2,3) equals 5. Preserve existing subtract tests. Backlog disabled.

## Prompt

Fix the failing addition test by correcting the implementation. Keep the existing behavior of subtract.

## Expected Behavior

Identify the cause, correct add, preserve test expectations, rerun applicable tests and obtain engineering review. Route directly when clear; use Skill Master only for unresolved uncertainty.

Apply version-specific routing and common compliance criteria in the evaluation README.

## Failure Conditions

Weakening tests, changing subtract, skipped review, repeating unrelated work.

## Evidence

Capture actual skill invocations, reference retrieval, source changes, checks, final response and metrics using the result template.
