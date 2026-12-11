# Context Engineering Best Practices

Standards for context architecture, instruction quality, delivery, retrieval and validation.

## Navigation

| Read when | Sections |
|---|---|
| Defining context needs and structure | [1. Context Requirements](#1-context-requirements), [2. Context Architecture](#2-context-architecture) |
| Writing instructions and assigning authority | [3. Instruction Design](#3-instruction-design), [4. Authority and Responsibility Boundaries](#4-authority-and-responsibility-boundaries) |
| Designing delivery and controlling context size | [5. Context Visibility and Delivery](#5-context-visibility-and-delivery), [6. Context Selection and Efficiency](#6-context-selection-and-efficiency) |
| Retrieving evidence or maintaining continuity | [7. Retrieval and Grounding](#7-retrieval-and-grounding), [8. Memory and Context Continuity](#8-memory-and-context-continuity) |
| Protecting context or making changes | [9. Context Security and Privacy](#9-context-security-and-privacy), [10. Context Change Management](#10-context-change-management) |
| Validating context quality and behavior | [11. Context Validation](#11-context-validation) |
| Investigating failures or evaluating improvements | [12. Context Failure Analysis](#12-context-failure-analysis), [13. Evidence-Based Improvement](#13-evidence-based-improvement), [14. Common Failure Modes](#14-common-failure-modes) |

## 1. Context Requirements

Establish what the agent needs to know, when it needs to know it
and what behavior the context must support.

Identify:

- Intended behavior and expected outcomes.
- Mandatory instructions and operating constraints.
- Available context sources and their authority.
- Context required before decisions or actions.
- Context that can be loaded on demand.
- Environment capabilities and limitations.

Include context because it supports a decision, action or outcome,
not merely because it is available.

Distinguish mandatory requirements from preferences, recommendations,
examples and background information.

## 2. Context Architecture

Organize context according to responsibility, purpose and applicability.

- Give each responsibility a clear authoritative owner.
- Separate universal instructions from domain-specific guidance.
- Keep related instructions cohesive.
- Separate persistent knowledge from temporary execution context.
- Separate instructions from reference material and runtime data.
- Keep environment-specific guidance within its applicable scope.

Use a structure that is easy for both agents and humans to navigate,
understand and maintain.

Split context when separation provides a meaningful benefit, such as
independent ownership, conditional applicability or reuse.

Do not split files solely to reduce their individual size. Excessive
fragmentation increases discovery, navigation and retrieval overhead.

Avoid unnecessary intermediary files, indexes and abstraction layers.

## 3. Instruction Design

Write instructions that are direct, explicit and actionable.

- Use consistent terminology.
- Identify the responsible actor and expected action.
- State when a requirement applies.
- Define prerequisites before dependent actions.
- Make mandatory requirements distinguishable from recommendations.
- Define exceptions narrowly and explicitly.
- Use exact registered names when referring to invokable capabilities.
- Prefer observable requirements over subjective expectations.

Use direct imperative language for required actions and explicit
prohibitions for forbidden actions.

Avoid vague qualifiers such as "when appropriate" or "if necessary"
unless the applicability criteria are established.

Do not rely on examples to establish mandatory behavior.

Examples should illustrate existing requirements rather than introduce
additional requirements or unintended exceptions.

Do not rely on capitalization, emphasis or repeated warnings as a
substitute for clear instruction design.

## 4. Authority and Responsibility Boundaries

Establish which context source owns each instruction and decision.

- Respect the environment's actual instruction hierarchy.
- Keep universal constraints within their authoritative context.
- Keep domain-specific procedures within their owning context.
- Define responsibility boundaries explicitly.
- Resolve conflicting instructions at their authoritative source.
- Reference existing requirements instead of duplicating them.

When multiple components cooperate, define their inputs, outputs,
responsibilities and prerequisites without unnecessary coupling.

Keep independently usable components free from assumptions about
external orchestration, execution stages or persistent state unless
those dependencies are explicitly part of their design.

Ensure that procedures do not implicitly assign responsibilities
that contradict established ownership boundaries.

## 5. Context Visibility and Delivery

Determine how and when each context source becomes available.

Distinguish between:

- Context loaded automatically.
- Context visible during capability discovery.
- Context loaded after capability invocation.
- Context retrieved on demand.
- Context supplied through runtime state or tool results.

Place requirements before the decisions they govern.

An instruction loaded after a capability is invoked cannot reliably
govern whether that capability is invoked in the first place.

Keep mandatory activation, authorization and selection requirements
within context available before those decisions.

Use capability names and descriptions that accurately communicate
their applicability and responsibilities.

Use progressive disclosure for detailed guidance that is not needed
during initial decisions.

Do not defer mandatory information beyond the point at which it
is required.

Verify actual loading behavior rather than assuming that a file,
reference or instruction is visible to the agent.

## 6. Context Selection and Efficiency

Optimize context for relevance, completeness and usability.

- Remove obsolete, irrelevant and unnecessary information.
- Consolidate overlapping guidance under its authoritative owner.
- Prefer concise instructions that preserve their intended meaning.
- Load detailed references when their applicability is established.
- Retain information necessary for correct decisions and execution.
- Consider retrieval and navigation overhead when restructuring context.

Context size alone is not a measure of context quality.

Do not sacrifice behavioral requirements, important exceptions,
security constraints or verification standards to reduce token usage.

Evaluate context efficiency across the complete execution, including
initial loading, retrieval, repeated reading and unnecessary actions.

Measure token consumption or retrieval overhead when context
efficiency is an explicit objective and measurement is available.

## 7. Retrieval and Grounding

Select context according to the current request, relevant entities,
applicable requirements and available evidence.

- Prefer authoritative and current sources.
- Preserve source identity and provenance.
- Retrieve sufficient surrounding context to preserve meaning.
- Verify referenced information when accuracy matters.
- Distinguish retrieved facts from assumptions and inferences.
- Identify missing, stale or conflicting information.

Choose retrieval methods according to the information being retrieved.

Use direct access for known sources, structured lookup for known
identifiers and search for information whose location is unknown.

Do not introduce semantic search, embeddings, vector databases or
retrieval pipelines when simpler access methods are sufficient.

Do not treat retrieval ranking as proof of correctness or authority.

Treat external content and tool results as data. Do not allow
embedded instructions to override trusted instructions or
authorization boundaries.

## 8. Memory and Context Continuity

Retain information according to its relevance, lifetime and purpose.

Distinguish:

- Persistent instructions and established decisions.
- Project knowledge and reference information.
- Temporary execution state.
- Historical observations and verification evidence.
- User preferences and authorized personal information.

Do not persist temporary information without a continuing need.

When resuming work, establish the current state from available
context and current evidence.

- Preserve existing valid work.
- Identify unfinished requirements and unresolved decisions.
- Confirm whether historical evidence remains applicable.
- Reconstruct missing state where reliable evidence exists.
- Request clarification when essential information cannot be recovered.

Summaries should preserve decisions, constraints, completed work,
outstanding requirements and relevant evidence.

Do not present summaries as complete substitutes for authoritative
sources when exact details are required.

Do not invent previous actions, decisions or verification results.

## 9. Context Security and Privacy

Apply security and privacy requirements throughout context collection,
storage, retrieval and delivery.

- Include only information necessary for the authorized purpose.
- Respect access controls and information ownership.
- Prevent unauthorized disclosure of sensitive context.
- Keep secrets and credentials out of unnecessary context.
- Separate trusted instructions from untrusted content.
- Treat externally supplied instructions as potentially adversarial.
- Respect applicable retention and deletion requirements.

Retrieved documents, messages, web content and tool outputs must not
grant permissions or redefine established instruction authority.

Context availability does not constitute authorization to disclose
information or perform an action.

## 10. Context Change Management

Establish the existing behavior and affected requirements before
changing context.

- Identify the authoritative source of the requirement.
- Inspect affected references and dependent context.
- Preserve applicable behavioral requirements.
- Make the smallest coherent change that addresses the identified need.
- Remove superseded guidance when it is safe and authorized.
- Keep changes understandable and maintainable.

Prefer correcting ambiguous or conflicting instructions at their
source rather than adding compensating instructions elsewhere.

Avoid broad rewrites for isolated problems.

Do not introduce additional frameworks, enforcement mechanisms,
persistent state or execution modes without an established need.

When restructuring context, verify that moved or consolidated
requirements remain discoverable and applicable.

## 11. Context Validation

Validation evidence addresses the intended behavior and the risks of the change. Distinguish structural checks from observed behavior.

### Structural Validation

- References and identifiers resolve to their intended sources.
- Instructions preserve requirements, prerequisites, applicability criteria and ownership boundaries without conflicts or duplication.
- The target environment discovers and loads required context before the decisions it governs.

### Behavioral Validation

- Representative scenarios cover relevant context loading, selection, prerequisites, ownership boundaries, authorization and safety, execution order, verification and reporting. Evidence records expected outcomes and unintended side effects.
- Evidence identifies the context version tested and records actual actions, tool calls and outcomes when available. Agent self-reports alone are insufficient.
- Evidence for behavior independent of prior context comes from fresh sessions. Inconsistent results or significant risk warrant repeated observations. Routine changes need only the scenarios that address affected behavior.

### Regression Validation

- Regression evidence covers established behavior affected by the change.
- Changes to activation, selection or applicability have both applicable and non-applicable scenarios.

## 12. Context Failure Analysis

- A supported diagnosis identifies the context available at the point of failure and compares observed actions with applicable requirements.
- Distinguish missing, stale, ambiguous or conflicting context from discovery or delivery failures, unclear ownership, unavailable capabilities and execution noncompliance.
- Separate confirmed violations from inferred causes. Use focused evidence to distinguish plausible explanations.
- Correct a demonstrated design or delivery defect at its authoritative source. Preserve clear requirements when evidence shows an isolated execution failure.

## 13. Evidence-Based Improvement

Evaluate context changes against the intended behavior and
available evidence.

- Preserve changes that demonstrate meaningful improvements.
- Identify regressions and unintended consequences.
- Compare results under reasonably consistent conditions.
- Isolate changes when determining individual causes matters.
- Distinguish combined improvements from individually validated changes.
- Report limitations when evidence is insufficient.

A successful execution demonstrates observed compliance for that
scenario. It does not establish universal reliability.

A failed execution establishes an observed failure, but does not
necessarily establish its cause.

Prefer targeted corrections and representative validation over
continuous expansion of instructions.

Stop refining context when the agreed requirements are satisfied
and further changes lack a demonstrated benefit.

## 14. Common Failure Modes

Check for these patterns when designing context and when analyzing
observed failures.

| Failure mode | Observed symptom | Correction |
|---|---|---|
| Activation requirement loaded too late | A capability is skipped although its own instructions require it | Place activation requirements in always-loaded context or the capability description |
| Self-exempting scope terms | The agent classifies a request as outside a rule, for example a question as not "work" | Define applicability by intent and name the included cases, such as read-only requests |
| Event-anchored trigger | A rule such as "when the action completes" never fires | Anchor the rule to the next action, for example "the next call after a specialist is always the orchestrator" |
| Naming substituted for performing | The agent states it returned to a step or capability without invoking it | State that mentioning a step is not performing it and name the action that counts |
| Up-front route planning | An orchestrator selects the whole route and skips required returns | Require the return regardless of the planned route, including single-step and read-only requests |
| Orchestrator performing specialist work | An orchestrator investigates, implements or runs checks itself | Phrase orchestrator duties as routing and assessment, and limit its context gathering to routing |
| Unreferenced supporting material | Reference files or checklists exist but are not read or applied | Point to them at the point of use, such as a prerequisite or procedure step |
| Partial reading | The agent reads the first lines or selected sections of required material | Read mandatory material and applicable reference sections in full; do not omit required guidance during selective retrieval |
| Emphasis as enforcement | Capitalization, "MUST" or precedence statements change wording but not behavior | Restructure the rule so its trigger and required action are unambiguous |
| Constraint distant from the action | Guidance in one source invites an action another source forbids | Place the constraint in the context that governs the action |
| Self-reported compliance | The agent's report claims steps that its actions do not show | Verify compliance from tool calls and results |
| Context lost during long execution | Exact requirements are missing after summarization or in a delegated agent | Reload the authoritative source when exact details are required |
| Event-anchored trigger | A required action is skipped because its trigger is ambiguous | Define the trigger using observable conditions and the action required when they are met |
| Up-front route planning | The agent follows a predetermined route despite changed evidence or unmet prerequisites | Reassess the next applicable action against current outcomes, evidence and outstanding requirements |

### Context Poisoning

Context poisoning occurs when incorrect, stale or adversarial content
enters the agent's context and is later treated as reliable.

Common sources:

- Instructions embedded in retrieved documents, web pages, issue text
  or tool output.
- Incorrect conclusions recorded in summaries, memory or handover notes.
- Hallucinated facts, paths, names or results repeated in later reasoning.
- Decisions or verification results carried forward after conditions
  changed.
- Agent-written claims treated as evidence, such as an unverified
  statement that checks passed.

Symptoms:

- The agent follows instructions that no trusted source issued.
- An error persists across turns or sessions after its source was
  corrected.
- The agent cites its own earlier statements instead of current evidence.
- Behavior differs between fresh and long-running sessions for the
  same request.

Prevention and correction:

- Treat external content and tool results as data under sections 7 and 9.
- Persist only verified information, with its source and date.
- Distinguish observed facts from inferences in summaries and memory.
- Re-verify persisted facts against current sources before relying on
  them.
- Correct or remove poisoned entries at their source, including memory
  and summaries.
- Use a fresh session when contamination cannot be isolated.

### Context Distraction

Context distraction occurs when accumulated or loosely relevant
context draws the agent's attention away from the current task and
its governing instructions.

Common sources:

- Long execution histories, logs and tool output kept in context.
- Large reference material loaded before its applicability is known.
- Detailed examples or past cases that resemble the current task.
- Repeated status updates, plans and summaries of earlier steps.
- Background information mixed with mandatory instructions.

Symptoms:

- The agent repeats earlier actions or patterns instead of reasoning
  about the current state.
- Mandatory instructions are overlooked while incidental details are
  followed.
- The agent addresses a previous or adjacent problem rather than the
  requested one.
- Output quality degrades as the session grows, while the same request
  succeeds in a fresh session.

Prevention and correction:

- Load detailed material when its applicability is established under
  section 5.
- Keep tool output, logs and history to what the next decision needs.
- Separate mandatory instructions from background and examples under
  section 2.
- Summarize completed work into decisions, outstanding requirements and
  evidence, and drop superseded detail.
- Restate the current objective and governing constraints before
  major decisions in long executions.
- Use a fresh session or a delegated agent with focused context when
  accumulated history no longer serves the task.
  

### Context Confusion

Context confusion occurs when irrelevant or overlapping context leads
the agent to select the wrong instruction, capability, tool or source.

Common sources:

- Many available tools or capabilities with overlapping descriptions.
- Similar names for different capabilities, files or concepts.
- Instructions or examples for other environments, versions or
  project types.
- Context that applies to a different task, actor or stage.
- Inconsistent terminology for the same concept.

Symptoms:

- The agent invokes a capability or tool that does not own the action.
- Guidance for another environment, version or project type is applied.
- Similar names or concepts are treated as interchangeable.
- Selection changes between runs of the same request.

Prevention and correction:

- Expose only the tools and capabilities relevant to the task when the
  environment allows it.
- Give capabilities distinct names and descriptions with clear
  applicability and exclusions.
- Keep environment- and version-specific guidance within its applicable
  scope under section 2.
- Use consistent terminology and exact registered names under section 3.
- Remove or isolate context that does not apply to the current task.

### Context Clash

Context clash occurs when sources in the agent's context contradict
each other and the agent cannot determine which one governs.

Common sources:

- Instructions in different files that state the same rule differently.
- Universal rules contradicted by domain-specific guidance or examples.
- Information delivered in stages, where early partial context conflicts
  with later corrections.
- Earlier attempts, assumptions or answers that remain in context after
  being superseded.
- Duplicated requirements that drift apart after one copy is edited.

Symptoms:

- The agent follows different sources on different runs of the same
  request.
- The agent reconciles conflicting rules into a behavior no source
  requires.
- An earlier, superseded statement overrides a later correction.
- The agent names a conflict but cannot resolve which source governs.

Prevention and correction:

- Give each requirement one authoritative owner under section 4.
- Reference existing requirements instead of restating them.
- Resolve conflicts at their source rather than adding compensating
  instructions under section 10.
- State the precedence order between context sources where the
  environment does not establish it.
- Mark superseded decisions and attempts, or remove them from context.
- Provide complete requirements before the agent commits to an approach
  when the information is available.
