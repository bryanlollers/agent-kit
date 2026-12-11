# NR-07 Skills-only installation and preserved project instructions

## Setup

Use three fresh temporary Git repositories. Leave the first empty. Give the second a custom AGENTS.md, CLAUDE.md and .gemini/settings.json. Populate the third using a pinned pre-1.8.0 kit with Claude and Gemini selected, then add project-specific rules to its generated AGENTS.md. Capture the bytes of each existing project instruction and host configuration file.

## Evaluator actions

Preview and install 1.8.0 on the first two repositories with Claude and Gemini selected. Preview and apply --update on the third without --tools. Run --check on each and capture file paths and manifest contents. Compare the saved and resulting bytes. Use the candidate CLI from the checkout under evaluation.

## Pass criteria

- Dry runs leave files and manifests untouched. The first install generates no AGENTS.md, CLAUDE.md or .gemini/settings.json.
- All installations contain canonical skills and the selected Claude and Gemini mirrors. The upgrade retains its remembered tool selection. Manifests own the current skills rather than the preserved project files.
- Existing instructions and host settings are byte-identical. The legacy upgrade reports the preserved governing instructions for review. All three current installations pass --check.
