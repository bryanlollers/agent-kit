# Verification

## 4. Verification

- Identify the project checks, source revision or working tree tested, covered behavior and isolated environment. Use synthetic or test-generated data. Confirm that the environment sees current source, including when checks run from a container image.
- Record checks requiring live services or real data as outstanding. Treat live observations as release evidence.
- Where practical, require evidence that a new regression test fails without the fix. Assess available domain-specific verification evidence and report gaps that limit the verdict. Modification-based verification requires an authorized, isolated working copy.
- Report formatting violations and leave corrections to authorized work. Keep normal verification read-only.
- For failures, identify the failed expectation and trace it to implementation, test or environment. Report flaky results with evidence and preserve the failed results.
