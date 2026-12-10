# Code Review And Quality — readability and performance

## 16. Naming and readability

- Require names that communicate purpose and use consistent domain terminology across layers. Reject vague, misleading or needlessly abbreviated names.
- Require names to distinguish units, states and concepts where ambiguity affects correctness.
- Reject excessive nesting, hidden side effects, unnecessarily complicated expressions and unexplained constants with business or operational significance.
- Require established formatting and project conventions. Do not impose personal preferences the project does not support.

## 17. Framework and dependency usage

- Require framework and library usage to match installed versions and documented behavior.
- Reject deprecated or unsupported APIs without approved justification.
- Reject dependencies whose value does not justify their maintenance cost, and custom code duplicating established project capabilities.

## 18. Performance

- Identify avoidable repeated queries, computations and transformations, unbounded operations, N+1 queries and uncontrolled concurrency.
- Require optimization decisions to be supported by evidence. Reject performance changes that add unjustified complexity.
