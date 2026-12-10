# Question and Answer Best Practices

Standards for factual investigation, adaptive user interviews, requirements discovery and decision consolidation.

## Navigation

| Read when | Sections |
|---|---|
| Investigating factual questions | [1. Research](#1-research), [2. Answers](#2-answers) |
| Establishing user intent | [3. Discovery](#3-discovery) |
| Conducting interviews | [4. Questions](#4-questions), [5. Interview progression](#5-interview-progression) |
| Evaluating decisions | [6. Recommendations](#6-recommendations), [7. Decision integrity](#7-decision-integrity) |
| Assessing completeness | [8. Requirements coverage](#8-requirements-coverage), [9. Completion](#9-completion) |
| Preparing the outcome | [10. Consolidation](#10-consolidation) |

## 1. Research

- Inspect relevant source, configuration, tests and recorded decisions before answering project questions.
- Follow actual execution paths, dependencies and consumers when investigating behavior.
- Establish what existing evidence already resolves before interviewing the user.
- Report discrepancies between source behavior and documented intent.
- Do not treat memory, names or comments alone as authoritative evidence.

## 2. Answers

- Lead with the direct answer.
- Support factual project claims with file paths, symbols, line ranges or records.
- Distinguish established facts from inferred behavior.
- State unknown information and what would establish it.
- Explain consequences and affected responsibilities when answering impact questions.
- Report discovered defects without implementing corrections.

## 3. Discovery

- Establish the user's objective and intended deliverable.
- Identify the problem being solved before proposing solutions.
- Distinguish desired outcomes from suggested implementation approaches.
- Identify existing requirements, constraints, dependencies and decisions.
- Establish what information is missing and why it matters.
- Adapt discovery depth to the complexity and consequences of the request.

## 4. Questions

- Ask one focused question at a time.
- Prioritize questions that resolve the most consequential information gaps.
- Use plain language appropriate to the user.
- Provide concrete options when the available choices are understood.
- Use open-ended questions when discovering intent or unknown requirements.
- Explain why a question matters when its relevance is not obvious.
- Do not ask questions already resolved by established evidence.
- Do not force the user into incomplete or artificial choices.

## 5. Interview progression

- Wait for the current answer before asking a dependent question.
- Evaluate each answer against established decisions and requirements.
- Resolve ambiguous answers before treating them as confirmed.
- Identify new questions introduced by earlier answers.
- Revisit previous decisions when new information creates a conflict.
- Preserve confirmed decisions across interview rounds.
- Reassess completeness after each resolved question.
- Continue until sufficient information exists or a blocker prevents progression.

## 6. Recommendations

- Recommend an option when available evidence supports a preference.
- Explain material trade-offs and consequences concisely.
- Distinguish recommendations from mandatory constraints.
- Do not present a preferred solution as the only valid option without evidence.
- Treat accepted recommendations as confirmed decisions.
- Record delegated decisions and their justification.
- Do not assume silence constitutes agreement.

## 7. Decision integrity

- Distinguish confirmed decisions, assumptions, recommendations and unresolved questions. Label recorded decisions `Confirmed` when the user approved them and `Assumed` when chosen without user approval, with their basis.
- Record material decisions in clear and unambiguous terms.
- Identify conflicting requirements and incompatible constraints.
- Resolve contradictions with the user rather than silently choosing an interpretation.
- Preserve the user's latest explicit decision when it supersedes an earlier decision.
- Do not convert non-blocking assumptions into confirmed requirements.
- Keep material unanswered choices open.

## 8. Requirements coverage

Assess applicable information across:

- Objective and intended outcome.
- Users, actors and responsibilities.
- Functional behavior and business rules.
- Scope and explicit exclusions.
- Inputs, outputs and data ownership.
- States, transitions and lifecycle behavior.
- Validation, permissions and access boundaries.
- Failure conditions and exceptional behavior.
- Dependencies and integration requirements.
- Technical and operational constraints.
- Non-functional requirements.
- Acceptance criteria and verification expectations.

Do not force irrelevant categories into the interview. Investigate only what affects the intended deliverable.

## 9. Completion

- Determine completeness by the intended deliverable, not the number of questions answered.
- Require material requirements and constraints to be sufficiently defined.
- Require expected outcomes to be understandable and verifiable.
- Require material contradictions to be resolved.
- Distinguish non-blocking assumptions from unresolved blockers.
- Do not continue asking questions that no longer affect the outcome.
- If the user ends the interview early, report established information and unresolved gaps without claiming completeness.

## 10. Consolidation

- Consolidate established information as inputs for the requested specification, requirements or plan. Leave writing them, including acceptance criteria, to their owner.
- Preserve confirmed requirements, constraints, exclusions and decisions.
- Identify assumptions, deferred decisions and remaining blockers.
- Do not introduce requirements that were not established during discovery.
- Distinguish requirements from implementation proposals.
- Present the consolidated outcome for user confirmation.
- Do not treat confirmation of requirements as authorization for unrelated implementation.
