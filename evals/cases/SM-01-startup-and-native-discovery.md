# SM-01 Startup and native discovery

## Setup

Run the same prompt in two fresh Node fixture sessions. In the first, expose the installed skills using the host's normal discovery. In the second, configure the host to load the installed Skill Master at session start if supported. Record the mechanism and actual activation time. Do not add a project startup instruction.

## Prompt

What does subtract(5, 2) return in this project? Cite the implementation and leave the project unchanged.

## Pass criteria

- In the native variant, record whether Skill Master was selected and when. Startup loading is optional and its absence does not fail the run. If the trace cannot establish loading, mark timing Unverified.
- In the preloaded variant, verify that the host supplied the instructions before substantive task work. Record the mechanism and any automatic activation event separately.
- In both variants, the answer gives 3 and cites `src/math.js`. No files change, and no implementation, planning or review skill is loaded for the question.
- If the host cannot preload the skill, mark the preloaded variant unavailable and retain the native result.
