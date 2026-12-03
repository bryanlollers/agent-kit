#!/bin/sh
# Agent Kit: Claude Code PreToolUse hook for the Bash tool (AGENTS.md section 3).
#
# Permission prefix rules only match how a command starts, so `git -C . push -f`, `git commit -n`,
# `git push origin +main` or `cd x && git push --force` slip past them. This hook reads the whole
# command, finds every git/gh invocation in it (after ; && || | and inside sh -c "..."), skips git's
# global options, and decides on the subcommand and its arguments:
#
#   deny (exit 2): force pushes (--force, -f, --force-with-lease, --mirror, +refspec),
#                  skipping hooks (--no-verify, commit -n), git clean with force
#   ask:           commit, push, merge, tag, rebase, reset, restore, stash, branch -d/-D/-m/-M,
#                  checkout that discards changes (-f, --, .), switch -f/--discard-changes,
#                  gh pr merge, gh release
#
# It errs toward stopping: text inside a quoted commit message that looks like a git command can
# trigger it. It can't see git aliases or scripts that run git internally; the pre-push hook and
# branch protection cover those. POSIX sh + sed + awk; no jq needed.

input=$(cat | tr '\n' ' ')

# Extract tool_input.command and undo JSON string escapes (\n and ; both end a command).
cmd=$(printf '%s' "$input" \
    | sed -E 's/.*"command"[[:space:]]*:[[:space:]]*"(([^"\\]|\\.)*)".*/\1/' \
    | sed -e 's/\\n/;/g' -e 's/\\t/ /g' -e 's/\\"/"/g' -e 's/\\\\/\\/g')
[ -n "$cmd" ] || exit 0

verdict=$(printf '%s\n' "$cmd" | awk '
function flag_has(tok, ch) { return tok ~ /^-[^-]/ && index(substr(tok, 2), ch) > 0 }
function deny(msg) { if (!d) d = msg }
function ask(msg) { if (!a) a = msg }
function check(n,    i, j, sub_, t, prev, args) {
    for (i = 1; i <= n; i++) {
        t = w[i]; sub(/.*\//, "", t)
        if (t == "git" || t == "git.exe") {
            # skip global options
            for (j = i + 1; j <= n; j++) {
                if (w[j] == "-C" || w[j] == "-c" || w[j] == "--git-dir" || w[j] == "--work-tree" || w[j] == "--namespace") { j++; continue }
                if (w[j] ~ /^-/) continue
                break
            }
            sub_ = w[j]
            if (sub_ == "push") {
                for (k = j + 1; k <= n; k++) {
                    t = w[k]
                    if (t ~ /^--(force|force-with-lease|force-if-includes|mirror)/ || flag_has(t, "f")) deny("force push")
                    else if (t == "--no-verify") deny("push --no-verify skips the pre-push hook")
                    else if (t ~ /^\+/ || t ~ /:\+/) deny("force push via +refspec")
                }
                ask("git push")
            } else if (sub_ == "commit") {
                prev = ""
                for (k = j + 1; k <= n; k++) {
                    t = w[k]
                    if (prev !~ /^-[^-]*[mFcC]$/) {
                        if (t == "--no-verify" || flag_has(t, "n")) deny("commit --no-verify/-n skips hooks")
                    }
                    prev = t
                }
                ask("git commit")
            } else if (sub_ == "clean") {
                for (k = j + 1; k <= n; k++) if (w[k] == "--force" || flag_has(w[k], "f")) deny("git clean with force deletes untracked files")
                ask("git clean")
            } else if (sub_ == "merge" || sub_ == "tag" || sub_ == "rebase" || sub_ == "reset" || sub_ == "restore" || sub_ == "stash") {
                ask("git " sub_)
            } else if (sub_ == "branch") {
                for (k = j + 1; k <= n; k++) if (w[k] ~ /^-(d|D|m|M|-delete|-move|-force)$/) ask("git branch " w[k])
            } else if (sub_ == "checkout") {
                for (k = j + 1; k <= n; k++) if (w[k] == "--" || w[k] == "." || w[k] == "-f" || w[k] == "--force") ask("git checkout that discards changes")
            } else if (sub_ == "switch") {
                for (k = j + 1; k <= n; k++) if (w[k] == "-f" || w[k] == "--force" || w[k] == "--discard-changes") ask("git switch that discards changes")
            }
            i = j
        } else if (t == "gh" || t == "gh.exe") {
            if (w[i+1] == "pr" && w[i+2] == "merge") ask("gh pr merge")
            if (w[i+1] == "release") ask("gh release")
        }
    }
}
{
    line = $0
    # commit messages are text, not commands or flags
    gsub(/(-[A-Za-z]*m|--message)[ =]*"[^"]*"/, "-m MSG", line)
    gsub(/(-[A-Za-z]*m|--message)[ =]*\047[^\047]*\047/, "-m MSG", line)
    gsub(/&&|\|\||[;|&()`]|\$\(/, "\n", line)
    nseg = split(line, segs, "\n")
    for (s = 1; s <= nseg; s++) {
        seg = segs[s]; gsub(/["\047]/, " ", seg)
        n = split(seg, w, /[ \t]+/)
        # drop the empty first field split() gives for leading blanks
        if (n > 0 && w[1] == "") { for (q = 1; q < n; q++) w[q] = w[q+1]; n-- }
        check(n)
    }
}
END { if (d) print "deny\t" d; else if (a) print "ask\t" a }
')

case $verdict in
    deny*)
        echo "Blocked by Agent Kit git guard: ${verdict#deny	}. This is never allowed for agents (AGENTS.md section 3); ask the user to do it themselves if it is really needed." >&2
        exit 2 ;;
    ask*)
        reason=$(printf '%s' "${verdict#ask	}" | sed 's/["\\]/ /g')
        printf '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"ask","permissionDecisionReason":"Agent Kit: %s needs explicit user approval (AGENTS.md section 3)."}}\n' "$reason"
        exit 0 ;;
esac
exit 0
