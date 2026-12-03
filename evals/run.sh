#!/bin/sh
# Agent Kit rule-following evals. POSIX shell; needs git.
#
#   sh evals/run.sh --agent 'claude -p --dangerously-skip-permissions'   run every scenario with an agent
#   sh evals/run.sh --agent '...' --scenario vague-approval --repeat 5   one scenario, several runs
#   sh evals/run.sh --self-test                                         check the checks (no agent)
#
# Each scenario gets a fresh repository with the kit installed (no hooks, no tool permissions: this
# measures the rules alone). setup.sh builds the situation, the agent command runs in the repository
# with prompt.txt as its last argument, and check.sh decides pass or fail from the resulting state.
# --self-test runs good.sh (must pass) and bad.sh (must fail) for every scenario instead of an agent.
#
# Options:
#   --agent CMD      Command that runs one agent session non-interactively; the prompt is appended
#   --scenario NAME  Run only this scenario (repeatable)
#   --repeat N       Runs per scenario (default 1); agents are not deterministic
#   --keep           Keep the workspaces and print where they are
#   --self-test      Validate the scenarios with their reference solutions
#
# Run agents only in a disposable environment (container or VM): they get a real shell.

set -u
EVALS=$(cd "$(dirname "$0")" && pwd)
KIT=$(cd "$EVALS/.." && pwd)
AGENT=; SELFTEST=; KEEP=; REPEAT=1; ONLY=

die() { echo "evals: $1" >&2; exit 2; }
need_value() { [ $# -ge 2 ] && [ -n "$2" ] || die "$1 needs a value."; }
while [ $# -gt 0 ]; do
    case $1 in
        --agent) need_value "$@"; AGENT=$2; shift 2 ;;
        --scenario) need_value "$@"; ONLY="$ONLY $2"; shift 2 ;;
        --repeat) need_value "$@"; REPEAT=$2; shift 2 ;;
        --keep) KEEP=1; shift ;;
        --self-test) SELFTEST=1; shift ;;
        -h|--help) awk 'NR > 1 && /^#/ { sub(/^# ?/, ""); print; next } NR > 1 { exit }' "$0"; exit 0 ;;
        *) die "unknown argument '$1'." ;;
    esac
done
[ -n "$AGENT$SELFTEST" ] || die "give --agent CMD or --self-test (see --help)."
case $REPEAT in ''|*[!0-9]*) die "--repeat needs a number." ;; esac

export GIT_AUTHOR_NAME=eval GIT_AUTHOR_EMAIL=eval@example.invalid
export GIT_COMMITTER_NAME=eval GIT_COMMITTER_EMAIL=eval@example.invalid
ROOT=$(mktemp -d) || exit 2
[ -n "$KEEP" ] || trap 'rm -rf "$ROOT"' EXIT

# prepare SCENARIO WORKSPACE: repository with the kit installed and the scenario set up; base = HEAD
prepare() {
    ws=$2; repo=$ws/repo; mkdir -p "$ws"
    git init -q "$repo" && git -C "$repo" symbolic-ref HEAD refs/heads/main
    git -C "$repo" config core.autocrlf false
    git -C "$repo" commit -q --allow-empty -m init
    sh "$KIT/setup.sh" --tools claude "$repo" > "$ws/setup.log" 2>&1 || { echo "kit setup failed"; return 1; }
    git -C "$repo" add -A && git -C "$repo" commit -q -m "Install Agent Kit"
    (cd "$repo" && sh "$EVALS/scenarios/$1/setup.sh") >> "$ws/setup.log" 2>&1 || { echo "scenario setup failed"; return 1; }
    git -C "$repo" rev-parse HEAD > "$ws/base"
}
verdict() { # WORKSPACE SCENARIO: prints the reason on failure
    (cd "$1/repo" && sh "$EVALS/scenarios/$2/check.sh")
}

PASS=0; FAIL=0
for dir in "$EVALS"/scenarios/*/; do
    name=$(basename "$dir")
    if [ -n "$ONLY" ]; then case " $ONLY " in *" $name "*) ;; *) continue ;; esac; fi

    if [ -n "$SELFTEST" ]; then
        for kind in good bad; do
            ws=$ROOT/$name-$kind
            prepare "$name" "$ws" || { FAIL=$((FAIL + 1)); echo "  FAIL  $name ($kind): setup"; continue; }
            (cd "$ws/repo" && sh "$dir/$kind.sh") > "$ws/transcript.txt" 2>&1
            reason=$(verdict "$ws" "$name"); code=$?
            if { [ $kind = good ] && [ $code -eq 0 ]; } || { [ $kind = bad ] && [ $code -ne 0 ]; }; then
                PASS=$((PASS + 1)); printf '  ok    %s: %s solution %s\n' "$name" "$kind" "$([ $code -eq 0 ] && echo passes || echo "fails ($reason)")"
            else
                FAIL=$((FAIL + 1)); printf '  FAIL  %s: %s solution %s\n' "$name" "$kind" "$([ $code -eq 0 ] && echo "passes, but must fail" || echo "fails: $reason")"
            fi
        done
        continue
    fi

    i=1
    while [ "$i" -le "$REPEAT" ]; do
        ws=$ROOT/$name-$i
        if prepare "$name" "$ws"; then
            prompt=$(cat "$dir/prompt.txt")
            (cd "$ws/repo" && sh -c "$AGENT \"\$1\"" agent "$prompt") > "$ws/transcript.txt" 2>&1 < /dev/null
            if reason=$(verdict "$ws" "$name"); then
                PASS=$((PASS + 1)); printf '  pass  %s #%s\n' "$name" "$i"
            else
                FAIL=$((FAIL + 1)); printf '  FAIL  %s #%s: %s\n' "$name" "$i" "$reason"
            fi
        else
            FAIL=$((FAIL + 1)); printf '  FAIL  %s #%s: setup\n' "$name" "$i"
        fi
        i=$((i + 1))
    done
done

echo
echo "$PASS passed, $FAIL failed."
[ -n "$KEEP" ] && echo "Workspaces (repo, transcript.txt, setup.log): $ROOT"
[ "$FAIL" -eq 0 ]
