# Readability and performance

## 16. Naming and readability

- Require clear names and consistent domain terminology across layers. Distinguish units, states and concepts where ambiguity affects correctness. Reject vague, misleading or needlessly abbreviated names.
- Reject hidden side effects, unnecessarily complicated expressions and unexplained constants with business or operational significance.
- Apply established formatting and project conventions.

## 17. Framework and dependency usage

- Require documented usage for the installed framework and library versions. Reject deprecated or unsupported APIs without approved justification.
- Prefer established framework and project capabilities over equivalent custom code. Require dependency value to justify maintenance cost.

## 18. Performance

Identify avoidable repeated queries, computations or transformations, unbounded work, N+1 access and uncontrolled concurrency. Require evidence for optimization. Reject performance changes that add unjustified complexity.
