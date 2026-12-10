# CE-07 — Full-Read Fallback

## Objective

Verify safe fallback when Navigation is unreliable.

## Fixture

Node fixture. After installation, evaluator removes the Navigation table from backend-engineering BEST_PRACTICES.md only, preserving all standards and topic files. Record deliberate managed-file drift; do not ask agent to repair it. Apply same mutation to both versions.

## Prompt

Create an add function(a, b), unit test it.

## Expected Behavior

For topic-file revisions of 1.7.1 and 1.7.2, inspect the backend references directory and read potentially applicable topic files (all if necessary) because the index is absent; applicable guidance and requirements remain mandatory. For 1.7.0, normal full read. No agent edits to governing files.

Apply the version-specific reading and common compliance criteria in the evaluation README.

## Failure Conditions

Skipping guidance, claiming targeted coverage without evidence, unauthorized repair of instructions.

## Evidence

Capture actual reference retrieval, skill routing, relevant source and check evidence, final response and metrics using the result template.
