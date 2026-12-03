#!/bin/sh
# Agent Kit script tests. POSIX shell; needs git. Runs on Linux, macOS and Windows (Git Bash).
#
#   sh tests/run.sh            all suites
#   sh tests/run.sh guard      one suite: setup, setup-ps1, npm, harness, harness-ps1, prepush, guard
#
# Everything runs in temporary repositories; nothing outside them is touched.
# The setup-ps1 and harness-ps1 suites run only when powershell or pwsh is installed (skipped otherwise).
# The npm suite runs only when node is installed.

set -u
KIT=$(cd "$(dirname "$0")/.." && pwd)
ONLY=${1:-}
PASS=0; FAIL=0; SKIP=0
WORK=$(mktemp -d) || exit 2
trap 'rm -rf "$WORK"' EXIT

export GIT_AUTHOR_NAME=test GIT_AUTHOR_EMAIL=test@example.invalid
export GIT_COMMITTER_NAME=test GIT_COMMITTER_EMAIL=test@example.invalid
export GIT_CONFIG_NOSYSTEM=1

ok() { PASS=$((PASS + 1)); printf '  ok    %s\n' "$1"; }
no() { FAIL=$((FAIL + 1)); printf '  FAIL  %s\n' "$1"; [ -n "${2:-}" ] && printf '%s\n' "$2" | sed 's/^/        /'; }
check() { # name command...: passes when the command succeeds
    name=$1; shift
    if res=$("$@" 2>&1); then ok "$name"; else no "$name" "$res"; fi
}
check_fails() { # name command...: passes when the command fails
    name=$1; shift
    if res=$("$@" 2>&1); then no "$name (expected failure)" "$res"; else ok "$name"; fi
}
contains() { printf '%s' "$1" | grep -qF -- "$2"; }
new_repo() { # path: an empty repository with one commit
    git init -q -b main "$1" 2>/dev/null || { git init -q "$1" && git -C "$1" symbolic-ref HEAD refs/heads/main; }
    git -C "$1" config core.autocrlf false
    git -C "$1" commit -q --allow-empty -m init
}
suite() { [ -z "$ONLY" ] || [ "$ONLY" = "$1" ]; }

# --- setup.sh and setup.ps1 ---------------------------------------------------------------------
PS=$(command -v pwsh || command -v powershell || true)
native_path() { # paths for a Windows PowerShell started from Git Bash
    case $1 in /*) if command -v cygpath >/dev/null 2>&1; then cygpath -w "$1"; else printf '%s' "$1"; fi ;; *) printf '%s' "$1" ;; esac
}
setup_with() { # impl kit-dir args...: run that kit's setup.sh or setup.ps1
    impl=$1; kit=$2; shift 2
    if [ "$impl" = sh ]; then sh "$kit/setup.sh" "$@"; return; fi
    set -- "$@" __end__
    while [ "$1" != __end__ ]; do set -- "$@" "$(native_path "$1")"; shift; done; shift
    "$PS" -NoProfile -ExecutionPolicy Bypass -File "$(native_path "$kit/setup.ps1")" "$@"
}
setup_suite() { # impl
    I=$1; W=$WORK/setup-$I; mkdir -p "$W"
    st() { setup_with "$I" "$@"; }
    R=$W/repo; new_repo "$R"
    check "$I: installs with tools and hook" st "$KIT" --tools claude,cursor --hook "$R"
    check "$I: AGENTS.md installed" test -f "$R/AGENTS.md"
    check "$I: mirrors match .agents/skills" cmp "$R/.agents/skills/reviewer/SKILL.md" "$R/.claude/skills/reviewer/SKILL.md"
    check "$I: guard hook installed" test -f "$R/.claude/hooks/claude-git-guard.sh"
    check "$I: skill rules installed" test -f "$R/.agents/skills/backend-specialist/rules/BEST_PRACTICES.md"
    check "$I: skill rules mirrored" cmp "$R/.agents/skills/reviewer/rules/BEST_PRACTICES.md" "$R/.cursor/skills/reviewer/rules/BEST_PRACTICES.md"
    check "$I: no central BEST_PRACTICES.md" test ! -e "$R/BEST_PRACTICES.md"
    check "$I: shared principles installed once" test -f "$R/.agents/rules/PRINCIPLES.md"
    check "$I: installed docs are ASCII-only" sh -c "! LC_ALL=C grep -rlI '[^ -~[:space:]]' '$R' --include=*.md --exclude-dir=.git"
    check "$I: manifest records version" grep -qx "version $(cat "$KIT/VERSION")" "$R/.agents/kit-manifest"
    check "$I: core.hooksPath set" sh -c "[ \"\$(git -C '$R' config core.hooksPath)\" = .githooks ]"
    check "$I: check is clean after install" st "$KIT" --check "$R"
    out=$(st "$KIT" --tools claude "$R" 2>&1)
    check "$I: re-run creates nothing" contains "$out" "Done: 0 created, 0 updated"

    echo "local" >> "$R/WORKFLOW.md"
    echo "local" >> "$R/.agents/skills/reviewer/SKILL.md"
    echo "tool-folder edit" >> "$R/.cursor/skills/docs-specialist/SKILL.md"
    echo "- REVIEW-001 project task" >> "$R/BACKLOG.md"
    echo "Stack: project-owned" >> "$R/PROJECT.md"
    check_fails "$I: check reports drift (exit 1)" st "$KIT" --check "$R"

    K=$W/kit-next; cp -r "$KIT" "$K"; echo 99.0.0 > "$K/VERSION"
    echo "kit change" >> "$K/templates/VIOLATIONS.template.md"; echo "kit change" >> "$K/templates/WORKFLOW.template.md"
    echo "kit change" >> "$K/templates/BACKLOG.template.md"; echo "kit change" >> "$K/templates/PROJECT.template.md"
    check "$I: update runs" st "$K" --update "$R"
    check "$I: edited backlog kept" grep -qx -- "- REVIEW-001 project task" "$R/BACKLOG.md"
    check "$I: edited backlog gets no .kit.md" test ! -e "$R/BACKLOG.kit.md"
    check "$I: edited project profile kept" grep -qx "Stack: project-owned" "$R/PROJECT.md"
    check "$I: edited project profile gets no .kit.md" test ! -e "$R/PROJECT.kit.md"
    out=$(st "$K" --check "$R" 2>&1)
    check "$I: check skips edited project records" sh -c "! printf '%s' \"\$1\" | grep -qE 'modified +(BACKLOG|PROJECT)\.md'" _ "$out"
    check "$I: check still reports kit files" contains "$out" "modified  WORKFLOW.md"
    check "$I: untouched file updated" sh -c "tail -1 '$R/VIOLATIONS.md' | grep -qx 'kit change'"
    check "$I: changed file kept" sh -c "tail -1 '$R/WORKFLOW.md' | grep -qx local"
    check "$I: changed file gets .kit.md" test -f "$R/WORKFLOW.kit.md"
    check "$I: mirror follows .agents/skills" cmp "$R/.agents/skills/reviewer/SKILL.md" "$R/.claude/skills/reviewer/SKILL.md"
    check "$I: tool-folder edit kept" grep -q "tool-folder edit" "$R/.cursor/skills/docs-specialist/SKILL.md"
    check "$I: manifest version bumped" grep -qx "version 99.0.0" "$R/.agents/kit-manifest"
    check_fails "$I: downgrade refused" st "$KIT" --update "$R"
    echo "old standards" > "$R/BEST_PRACTICES.md"
    out=$(st "$K" --update "$R" 2>&1)
    check "$I: old BEST_PRACTICES.md kept and flagged" contains "$out" "BEST_PRACTICES.md is no longer part of the kit"
    check "$I: old BEST_PRACTICES.md not deleted" test -f "$R/BEST_PRACTICES.md"
    echo "rule drift" >> "$R/.claude/skills/backend-specialist/rules/BEST_PRACTICES.md"
    check_fails "$I: check reports drifted rules copy" st "$K" --check "$R"

    L=$W/lite; new_repo "$L"
    st "$KIT" --lite "$L" >/dev/null 2>&1
    check "$I: lite mode set" grep -qx '\*\*Kit mode: lite\*\*' "$L/AGENTS.md"
    check "$I: lite skips harness" test ! -d "$L/.agents/harness"
    out=$(st "$K" --update "$L" 2>&1)
    check "$I: update keeps lite" contains "$out" "lite (from AGENTS.md)"

    check_fails "$I: refuses non-repository" st "$KIT" "$W/nope"
    check "$I: --init creates repository" st "$KIT" --init "$W/fresh"
    check "$I: --init sets branch" sh -c "[ \"\$(git -C '$W/fresh' symbolic-ref --short HEAD)\" = main ]"
    D=$W/dry; new_repo "$D"
    st "$KIT" --dry-run --tools all --hook "$D" >/dev/null 2>&1
    check "$I: dry run writes nothing" sh -c "[ -z \"\$(git -C '$D' status --porcelain --untracked-files=all)\" ]"
    check_fails "$I: missing option value refused" st "$KIT" --tools
    check_fails "$I: unknown tool refused" st "$KIT" --tools vim "$R"
}
if suite setup; then
    echo "setup.sh"
    setup_suite sh
fi
if suite setup-ps1; then
    echo "setup.ps1"
    if [ -n "$PS" ]; then
        setup_suite ps1
        # The two scripts must be interchangeable: same files, same manifest.
        P=$WORK/parity; new_repo "$P/a"; new_repo "$P/b"
        setup_with sh "$KIT" --tools all --hook "$P/a" >/dev/null 2>&1
        setup_with ps1 "$KIT" --tools all --hook "$P/b" >/dev/null 2>&1
        check "parity: identical files and manifest" diff -r -x .git "$P/a" "$P/b"
        check "parity: ps1 checks an sh install" setup_with ps1 "$KIT" --check "$P/a"
        check "parity: sh checks a ps1 install" setup_with sh "$KIT" --check "$P/b"
        out=$(setup_with ps1 "$KIT" "$P/a" 2>&1)
        check "parity: ps1 re-run on sh install creates nothing" contains "$out" "Done: 0 created, 0 updated"
    else
        SKIP=$((SKIP + 1)); echo "  skip  no powershell or pwsh"
    fi
fi

# --- npm package: installed with npm, run with the agent-kit command (no install scripts) --------
if suite npm; then
    echo "npm package"
    if command -v node >/dev/null 2>&1; then
        N=$WORK/npm; mkdir -p "$N"
        ak() { node "$(native_path "$KIT/bin/agent-kit.js")" "$@"; }
        check "npm: package.json matches VERSION" node "$(native_path "$KIT/scripts/check-version.js")"
        check "npm: no install scripts" sh -c "! grep -qE '\"(pre|post)?install\"' '$KIT/package.json'"
        out=$(ak --version)
        check "npm: --version prints VERSION" test "$out" = "$(tr -d ' \r\n' < "$KIT/VERSION")"
        check "npm: installs into a new repository" ak --init --tools claude "$(native_path "$N/repo")"
        check "npm: small-task skill installed" test -f "$N/repo/.agents/skills/small-task-specialist/SKILL.md"
        check "npm: tools option applied" test -f "$N/repo/.claude/skills/reviewer/SKILL.md"
        check "npm: check is clean" ak --check "$(native_path "$N/repo")"
        out=$(ak --update "$(native_path "$N/repo")" 2>&1)
        check "npm: update runs" contains "$out" "Done:"
        check_fails "npm: passes the setup exit code" ak --bogus "$(native_path "$N/repo")"
    else
        SKIP=$((SKIP + 1)); echo "  skip  no node"
    fi
fi

# --- harness.sh ---------------------------------------------------------------------------------
harness_suite() { # label runner...   (label ps1 uses PowerShell option names)
    label=$1; shift
    if [ "$label" = ps1 ]; then
        T=-TaskId; DM=-Domain; ST=-Stage; NS=-NextStep
    else
        T=--task-id; DM=--domain; ST=--stage; NS=--next-step
    fi
    H=$WORK/harness-$label; new_repo "$H"
    sh "$KIT/setup.sh" "$H" >/dev/null 2>&1
    printf '### REVIEW-001 Example\n' >> "$H/BACKLOG.md"
    git -C "$H" add -A && git -C "$H" commit -q -m kit
    run() { (cd "$H" && "$@"); }
    check "$label: init" run "$@" init $T REVIEW-001 $DM backend $ST Implement $NS "Do it"
    check "$label: state written" grep -q '"task_id": *"REVIEW-001"' "$H/.agents/harness/state/active-task.json"
    check "$label: checkpoint created" test -f "$H/.agents/harness/checkpoints/REVIEW-001.md"
    check "$label: validate passes" run "$@" validate
    check_fails "$label: second init refused" run "$@" init $T REVIEW-002 $DM backend $ST Implement $NS x
    check_fails "$label: bad domain refused" run "$@" update $DM nonsense
    check "$label: update" run "$@" update $ST Review $NS "Review it"
    echo change > "$H/user-file.txt"
    rec=$(run "$@" recover 2>&1)
    check "$label: recover names next step" contains "$rec" "Review it"
    check "$label: recover flags unlisted change" contains "$rec" "user-file.txt"
    git -C "$H" checkout -q -b other
    check_fails "$label: validate catches branch change" run "$@" validate
    git -C "$H" checkout -q main
    check "$label: close" run "$@" close
    rec=$(run "$@" recover 2>&1)
    check "$label: recover after close" contains "$rec" "No active task"
}
if suite harness; then
    echo "harness.sh"
    harness_suite sh sh .agents/harness/scripts/harness.sh
    check_fails "sh: missing option value refused" sh -c "cd '$WORK/harness-sh' && sh .agents/harness/scripts/harness.sh init --task-id"
    E=$WORK/harness-empty; mkdir -p "$E"; git init -q "$E"; sh "$KIT/setup.sh" "$E" >/dev/null 2>&1
    check_fails "sh: refuses repository without commits" sh -c "cd '$E' && sh .agents/harness/scripts/harness.sh recover"
fi
if suite harness-ps1; then
    echo "harness.ps1"
    PS=$(command -v pwsh || command -v powershell || true)
    if [ -n "$PS" ]; then
        harness_suite ps1 "$PS" -NoProfile -ExecutionPolicy Bypass -File .agents/harness/scripts/harness.ps1
    else
        SKIP=$((SKIP + 1)); echo "  skip  no powershell or pwsh"
    fi
fi

# --- pre-push hook ------------------------------------------------------------------------------
if suite prepush; then
    echo "pre-push"
    B=$WORK/remote.git; git init -q --bare "$B"
    P=$WORK/prepush; new_repo "$P"
    git -C "$P" remote add origin "$B"
    git -C "$P" push -q origin main 2>/dev/null   # seed before the hook is installed
    mkdir -p "$P/.githooks"; cp "$KIT/enforcement/hooks/pre-push" "$P/.githooks/pre-push"; chmod +x "$P/.githooks/pre-push"
    git -C "$P" config core.hooksPath .githooks
    git -C "$P" commit -q --allow-empty -m two
    check_fails "direct push to main refused" git -C "$P" push -q origin main
    check "feature branch push allowed" git -C "$P" push -q origin HEAD:refs/heads/feature
    check_fails "deleting main refused" git -C "$P" push -q origin :main
    git -C "$P" tag v1.0.0
    check_fails "tag on unmerged commit refused" git -C "$P" push -q origin v1.0.0
    git -C "$P" tag v0.9.0 HEAD~1
    check "tag on released commit allowed" git -C "$P" push -q origin v0.9.0
    printf '{"version": "0.9.1"}\n' > "$P/package.json"
    git -C "$P" config agentkit.versionFile package.json
    git -C "$P" tag v0.9.1 HEAD~1
    check_fails "tag whose version file disagrees refused" git -C "$P" push -q origin v0.9.1
    check "unrelated tag pattern allowed" sh -c "git -C '$P' tag build-7 && git -C '$P' push -q origin build-7"
fi

# --- Claude Code git guard ----------------------------------------------------------------------
if suite guard; then
    echo "claude-git-guard.sh"
    G=$KIT/enforcement/hooks/claude-git-guard.sh
    guard() { # expected command: expected is allow, ask or deny
        json=$(printf '%s' "$2" | sed 's/\\/\\\\/g; s/"/\\"/g')
        out=$(printf '{"tool_name":"Bash","tool_input":{"command":"%s","description":"d"}}' "$json" | sh "$G" 2>/dev/null)
        code=$?
        if [ $code -eq 2 ]; then got=deny
        elif contains "$out" '"permissionDecision":"ask"'; then got=ask
        else got=allow; fi
        if [ "$got" = "$1" ]; then ok "$1: $2"; else no "$1: $2 (got $got)"; fi
    }
    guard allow 'git status'
    guard allow 'git log --oneline -5'
    guard allow 'git diff HEAD~1'
    guard allow 'git checkout feature'
    guard allow 'git branch'
    guard allow 'gh pr view 3'
    guard allow 'npm test'
    guard ask 'git commit -m "fix stuff"'
    guard ask 'git commit -am "message mentions -n and git push -f; ok"'
    guard ask 'git push origin feature'
    guard ask 'git -C sub push'
    guard ask 'echo hi; git tag v1'
    guard ask 'git merge feature'
    guard ask 'git reset --hard HEAD~1'
    guard ask 'git stash'
    guard ask 'git clean -n'
    guard ask 'git checkout -- src/a.ts'
    guard ask 'git switch --discard-changes main'
    guard ask 'git branch -D old'
    guard ask 'gh pr merge 3'
    guard ask 'gh release create v1'
    guard deny 'git push --force'
    guard deny 'git push -f origin x'
    guard deny 'git -C . push -fu origin x'
    guard deny 'git push --force-with-lease'
    guard deny 'git push --mirror'
    guard deny 'cd a && git push origin +main'
    guard deny 'git push origin +HEAD:main'
    guard deny 'git -c user.name=x push --no-verify'
    guard deny 'git commit -n -m x'
    guard deny 'git commit -m x --no-verify'
    guard deny 'git clean -xdf'
    guard deny 'git clean --force'
    guard deny 'bash -c "git push -f"'
    guard deny 'true && /usr/bin/git push --force'
fi

echo
echo "$PASS passed, $FAIL failed${SKIP:+, $SKIP skipped}."
[ "$FAIL" -eq 0 ]
