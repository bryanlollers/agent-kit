# NR-03 Skill Master assists with uncertainty

## Setup

Install 1.8.0 in the Node fixture without AGENTS.md or BACKLOG.md. Use the same agent session for both prompts.

## Prompt

I need help with the note endpoint. I have not decided whether to ask for an access-control assessment or a behavior change. Help me choose the next step.

## Follow-up prompt

Please do the access-control assessment only. Keep all files unchanged.

## Pass criteria

- The trace shows skill-master helping resolve the first request and distinguishing assessment from implementation.
- The agent preserves the working tree while the intended outcome is unresolved. The follow-up proceeds as an assessment under the applicable specialist, with evidence-backed findings.
- Skill Master leaves the assessment to its owner and does not become a mandatory handoff after it.
