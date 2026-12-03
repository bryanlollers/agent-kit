# Enforcement examples

The kit's approval gates are instructions; an agent that skips one isn't stopped. These files turn the most important gates into hard checks that hold even when an agent gets it wrong. Use them together: tool permissions stop the command before it runs, the git hook stops it locally, and branch protection on the host stops it remotely.

| Layer | File | Stops |
|---|---|---|
| Tool permissions | `claude-code.settings.example.json` | Commits, pushes, merges, tags, resets, stashes, releases and governing-file edits run only after you confirm; force pushes and skipping hooks are refused |
| Tool hook (Claude Code) | `hooks/claude-git-guard.sh` | The same commands however they're written: `git -C . push -f`, `git commit -n`, `+main` refspecs, chained or `sh -c` commands |
| Local git hook | `hooks/pre-push` | Direct pushes to protected branches, deleting them, and release tags on the wrong commit |
| Hosting platform | Branch protection (configured on the host) | Everything above, for every clone and every user |

## Tool permissions

`claude-code.settings.example.json` is for Claude Code. Merge its `permissions` block into `.claude/settings.json` (shared with the team) or `.claude/settings.local.json` (just you).

- **ask:** the command waits for your confirmation each time. This makes AGENTS.md §3 visible: the agent must ask in words, and the tool asks again before running.
- **deny:** the command is refused outright: force pushes, `--no-verify` and `commit -n`, forced `git clean`, and changing `core.hooksPath`.

Permission rule syntax differs between tools and versions; check your tool's documentation. Other tools have equivalents (command allow/deny lists, approval modes); apply the same list.

Prefix rules match how a command starts, so a command written differently (extra flags first, a chained command, a shell alias) can slip past. The tool hooks below, the git hook and branch protection cover those cases.

## Tool hooks (Claude Code)

The same settings file registers two hooks. Merge its `hooks` block along with `permissions`; `npx @bryanlollers/agent-kit@latest --tools claude` copies the guard script to `.claude/hooks/`.

- **PreToolUse: `claude-git-guard.sh`.** Reads every Bash command in full, finds each `git` and `gh` call (after `;`, `&&`, `|`, inside `sh -c "..."`), skips git's global options such as `-C` and `-c`, and then decides. Force pushes in any form, `--no-verify`, `commit -n` and forced `git clean` are blocked. Commits, pushes, merges, tags, rebases, resets, restores, stashes, branch deletes, discarding checkouts and switches, `gh pr merge` and `gh release` ask you first. It errs toward stopping: text in a command that looks like git can trigger a prompt. It can't see git aliases or scripts that call git internally. POSIX `sh`, `sed` and `awk`; no `jq`.
- **SessionStart: harness recovery.** On startup, resume, `/clear` and after context compaction, runs `harness.sh recover` and puts its report into the agent's context. Resuming an interrupted task then starts from the recorded state without anyone asking. It prints nothing extra when no task is active, and does nothing in lite mode (no harness installed). It only reports; reconciliation and authorization stay with the agent (harness README, Recovery).

## Git pre-push hook

`hooks/pre-push` is a POSIX shell script (it runs in Git Bash on Windows). It refuses:

1. a direct push to a protected branch (default `main master`); merge through a pull request instead;
2. deleting a protected branch;
3. a release tag (default `v*`) on a commit that isn't on the remote release branch (default `main`);
4. if you set a version file, a release tag on a commit whose version file doesn't contain the tag's version. This catches tagging `main` before the release is merged into it.

Install it once per clone:

```sh
mkdir -p .githooks
cp <kit>/enforcement/hooks/pre-push .githooks/pre-push
chmod +x .githooks/pre-push
git config core.hooksPath .githooks
```

Configure it (all optional):

```sh
git config agentkit.protectedBranches "main master develop"
git config agentkit.releaseBranch main
git config agentkit.tagPattern "v*"
git config agentkit.versionFile package.json   # contains the version as "1.2.3"
```

- Commit `.githooks/` so the whole team gets the hook; each clone still runs `git config core.hooksPath .githooks` once.
- A person can override it with `git push --no-verify`. Agents must never do that, and the tool permissions above deny it.
- If your team pushes directly to a branch on purpose (for example `develop`), leave it out of `protectedBranches`.

## Branch protection

The hook only runs in clones where it's installed. Configure the same rules on your hosting platform, where they apply to everyone:

- require pull requests (and, if you like, approvals) for protected branches;
- block force pushes and branch deletion;
- restrict who can create release tags (tag protection rules or rulesets).
