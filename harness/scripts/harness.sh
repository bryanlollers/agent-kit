#!/bin/sh
# Agent execution harness (see .agents/harness/README.md). POSIX shell: Linux, macOS, and Windows via Git Bash.
#
# Writes only .agents/harness/state/active-task.json and .agents/harness/checkpoints/*.md.
# Never commits, pushes, deploys, runs tests or builds, or changes any other file.
# Records grant no authorization (AGENTS.md section 2).
#
# Commands:
#   init      --task-id ID --domain D --stage S --next-step "..." [--title "..."] [--verification V] [--replace]
#   update    [--domain D] [--stage S] [--verification V] [--next-step "..."]
#   close     Clear the active task (keeps its checkpoint).
#   recover   Read-only: report what a fresh session needs to resume (README "Recovery" steps 2-5).
#   validate  Read-only: check the state against BACKLOG.md and git. Exit code 1 on problems.
#
# Example:
#   sh .agents/harness/scripts/harness.sh init --task-id REVIEW-001 --domain backend --stage Implement --next-step "Add the ownership check"

set -u

# Closed sets come from the governing documents: skills (WORKFLOW.md section 8), stages (section 2), verification terms (section 7).
DOMAINS="domain-rules backend frontend docs reviewer release"
STAGES="Understand Analyze Design Plan Implement Review Verify Write Report"
VERIFICATION_TERMS="Passed|Failed|Blocked|Not executed|Deferred|N/A"
SCHEMA=1

HARNESS_DIR=$(cd "$(dirname "$0")/.." && pwd)
REPO_ROOT=$(cd "$HARNESS_DIR/../.." && pwd)
STATE="$HARNESS_DIR/state/active-task.json"
CHECKPOINT_DIR="$HARNESS_DIR/checkpoints"
TEMPLATE="$HARNESS_DIR/templates/checkpoint.md"
BACKLOG="$REPO_ROOT/BACKLOG.md"

die() { echo "harness: $1" >&2; exit 2; }
need_value() { [ $# -ge 2 ] && [ -n "$2" ] || die "$1 needs a value."; }

in_words() { # value list
    for item in $2; do [ "$item" = "$1" ] && return 0; done
    return 1
}

valid_verification() {
    old_ifs=$IFS; IFS='|'
    for item in $VERIFICATION_TERMS; do
        if [ "$item" = "$1" ]; then IFS=$old_ifs; return 0; fi
    done
    IFS=$old_ifs; return 1
}

check_set() { # name value
    [ -z "$2" ] && return 0
    case $1 in
        domain) in_words "$2" "$DOMAINS" || die "domain '$2' is not one of: $DOMAINS." ;;
        stage) in_words "$2" "$STAGES" || die "stage '$2' is not one of: $STAGES." ;;
        verification) valid_verification "$2" || die "verification '$2' is not one of: $VERIFICATION_TERMS." ;;
    esac
}

git_branch() { git -C "$REPO_ROOT" branch --show-current 2>/dev/null; }
git_revision() { git -C "$REPO_ROOT" rev-parse --short HEAD 2>/dev/null; }
utc_now() { date -u +%Y-%m-%dT%H:%M:%SZ; }
rel_path() { printf '%s' "${1#"$REPO_ROOT"/}"; }

# --- JSON state (fixed layout, one field per line) ---------------------------

json_value() { # empty -> null, otherwise an escaped string
    if [ -z "$1" ]; then printf 'null'; else
        printf '"%s"' "$(printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g')"
    fi
}

state_get() { # field -> value ("" for null or missing)
    [ -f "$STATE" ] || return 0
    raw=$(sed -n "s/^ *\"$1\": *//p" "$STATE" | head -n 1 | sed 's/, *$//')
    case $raw in
        null|'') printf '' ;;
        \"*) printf '%s' "$raw" | sed 's/^"//; s/"$//; s/\\"/"/g; s/\\\\/\\/g' ;;
        *) printf '%s' "$raw" ;;
    esac
}

write_state() { # task_id branch revision domain stage checkpoint verification next_step updated_at
    mkdir -p "$(dirname "$STATE")"
    {
        printf '{\n'
        printf '  "schema": %s,\n' "$SCHEMA"
        printf '  "task_id": %s,\n' "$(json_value "$1")"
        printf '  "branch": %s,\n' "$(json_value "$2")"
        printf '  "revision": %s,\n' "$(json_value "$3")"
        printf '  "domain": %s,\n' "$(json_value "$4")"
        printf '  "stage": %s,\n' "$(json_value "$5")"
        printf '  "checkpoint": %s,\n' "$(json_value "$6")"
        printf '  "verification": %s,\n' "$(json_value "$7")"
        printf '  "next_step": %s,\n' "$(json_value "$8")"
        printf '  "updated_at": %s\n' "$(json_value "$9")"
        printf '}\n'
    } > "$STATE.tmp" && mv "$STATE.tmp" "$STATE"
}

load_state() {
    S_TASK=$(state_get task_id); S_BRANCH=$(state_get branch); S_REVISION=$(state_get revision)
    S_DOMAIN=$(state_get domain); S_STAGE=$(state_get stage); S_CHECKPOINT=$(state_get checkpoint)
    S_VERIFICATION=$(state_get verification); S_NEXT=$(state_get next_step); S_UPDATED=$(state_get updated_at)
}

save_state() {
    write_state "$S_TASK" "$S_BRANCH" "$S_REVISION" "$S_DOMAIN" "$S_STAGE" "$S_CHECKPOINT" "$S_VERIFICATION" "$S_NEXT" "$S_UPDATED"
}

# --- Checkpoints ---------------------------------------------------------------

sed_escape() { printf '%s' "$1" | sed 's/[\\|&]/\\&/g'; }

set_checkpoint_header() { # path
    [ -f "$1" ] || return 0
    sed -e "s|^- \*\*Updated:\*\* .*|- **Updated:** $(sed_escape "$S_UPDATED")|" \
        -e "s|^- \*\*Branch / revision:\*\* .*|- **Branch / revision:** $(sed_escape "$S_BRANCH") @ $(sed_escape "$S_REVISION")|" \
        -e "s|^- \*\*Domain / stage:\*\* .*|- **Domain / stage:** $(sed_escape "$S_DOMAIN") / $(sed_escape "$S_STAGE")|" \
        "$1" > "$1.tmp" && mv "$1.tmp" "$1"
}

checkpoint_files() { # paths listed under "## Modified files" as "- `path` - change"
    [ -f "$1" ] || return 0
    awk '/^## /{ in_section = ($0 == "## Modified files"); next }
         in_section && /^- `/ { line = $0; sub(/^- `/, "", line); sub(/`.*/, "", line); print line }' "$1"
}

working_tree_files() {
    git -C "$REPO_ROOT" status --porcelain --untracked-files=all 2>/dev/null \
        | cut -c4- | sed 's/.* -> //; s/^"//; s/"$//'
}

backlog_has() { [ -f "$BACKLOG" ] && grep -Eq "^### $1([[:space:]]|$)" "$BACKLOG"; }
is_backlog_id() { printf '%s' "$1" | grep -Eq '^[A-Z]+-[0-9]+$'; }

# --- Arguments ------------------------------------------------------------------

COMMAND=${1:-}
[ -n "$COMMAND" ] || die "usage: harness.sh init|update|close|recover|validate [options]"
git -C "$REPO_ROOT" rev-parse --verify -q HEAD >/dev/null 2>&1 \
    || die "the repository has no commits yet. Make the first commit, then start the harness."
shift
TASK_ID=; TITLE=; DOMAIN=; STAGE=; VERIFICATION=; NEXT_STEP=; REPLACE=
while [ $# -gt 0 ]; do
    case $1 in
        --task-id) need_value "$@"; TASK_ID=$2; shift 2 ;;
        --title) need_value "$@"; TITLE=$2; shift 2 ;;
        --domain) need_value "$@"; DOMAIN=$2; shift 2 ;;
        --stage) need_value "$@"; STAGE=$2; shift 2 ;;
        --verification) need_value "$@"; VERIFICATION=$2; shift 2 ;;
        --next-step) need_value "$@"; NEXT_STEP=$2; shift 2 ;;
        --replace) REPLACE=1; shift ;;
        *) die "unknown option '$1'." ;;
    esac
done

case $COMMAND in
init)
    [ -n "$TASK_ID" ] || die "init needs --task-id (a BACKLOG.md ID, or a short slug for work outside the backlog)."
    printf '%s' "$TASK_ID" | grep -Eq '^[A-Za-z0-9][A-Za-z0-9-]*$' || die "task id '$TASK_ID' may only contain letters, digits and hyphens."
    [ -n "$DOMAIN" ] && [ -n "$STAGE" ] && [ -n "$NEXT_STEP" ] || die "init needs --domain, --stage and --next-step."
    [ -n "$VERIFICATION" ] || VERIFICATION="Not executed"
    check_set domain "$DOMAIN"; check_set stage "$STAGE"; check_set verification "$VERIFICATION"

    current=$(state_get task_id)
    if [ -n "$current" ] && [ "$current" != "$TASK_ID" ] && [ -z "$REPLACE" ]; then
        die "task $current is still active. Close it first, or pass --replace."
    fi
    if is_backlog_id "$TASK_ID" && ! backlog_has "$TASK_ID"; then
        echo "harness: warning: $TASK_ID is not in BACKLOG.md. Continue only if the task is meant to be outside the backlog." >&2
    fi

    checkpoint="$CHECKPOINT_DIR/$TASK_ID.md"
    if [ ! -f "$checkpoint" ]; then
        mkdir -p "$CHECKPOINT_DIR"
        label=${TITLE:-"<short title>"}
        sed -e "s|<TASK-ID>|$(sed_escape "$TASK_ID")|" -e "s|<short title>|$(sed_escape "$label")|" "$TEMPLATE" > "$checkpoint"
        echo "Created $(rel_path "$checkpoint") from the template."
    else
        echo "Kept existing $(rel_path "$checkpoint")."
    fi

    S_TASK=$TASK_ID; S_BRANCH=$(git_branch); S_REVISION=$(git_revision); S_DOMAIN=$DOMAIN; S_STAGE=$STAGE
    S_CHECKPOINT=$(rel_path "$checkpoint"); S_VERIFICATION=$VERIFICATION; S_NEXT=$NEXT_STEP; S_UPDATED=$(utc_now)
    save_state
    set_checkpoint_header "$checkpoint"
    echo "Active task: $S_TASK ($S_DOMAIN / $S_STAGE) on $S_BRANCH @ $S_REVISION."
    ;;

update)
    load_state
    [ -n "$S_TASK" ] || die "no active task. Use init first."
    check_set domain "$DOMAIN"; check_set stage "$STAGE"; check_set verification "$VERIFICATION"
    branch=$(git_branch)
    [ "$branch" = "$S_BRANCH" ] || die "branch is '$branch' but the active task is on '$S_BRANCH'. Switch back, or close and re-init."
    [ -n "$DOMAIN" ] && S_DOMAIN=$DOMAIN
    [ -n "$STAGE" ] && S_STAGE=$STAGE
    [ -n "$VERIFICATION" ] && S_VERIFICATION=$VERIFICATION
    [ -n "$NEXT_STEP" ] && S_NEXT=$NEXT_STEP
    S_REVISION=$(git_revision); S_UPDATED=$(utc_now)
    save_state
    set_checkpoint_header "$REPO_ROOT/$S_CHECKPOINT"
    echo "Updated $S_TASK: $S_DOMAIN / $S_STAGE, verification $S_VERIFICATION."
    echo "Now update the checkpoint body (completed work, modified files, next step)."
    ;;

close)
    load_state
    if [ -z "$S_TASK" ]; then echo "No active task."; exit 0; fi
    closed=$S_TASK
    S_TASK=; S_NEXT=; S_UPDATED=$(utc_now)
    save_state
    echo "Closed $closed. Its checkpoint stays at $S_CHECKPOINT until the backlog entry is removed."
    ;;

recover)
    load_state
    echo "1. Read the governing documents AGENTS.md section 1 requires for this task before acting (no summaries)."
    if [ -z "$S_TASK" ]; then
        echo "2. No active task in the harness state. Check BACKLOG.md for an In progress task and its checkpoint."
        exit 0
    fi
    echo "2. Active task: $S_TASK ($S_DOMAIN / $S_STAGE), verification $S_VERIFICATION."
    echo "   Next step: $S_NEXT"
    echo "3. Read its BACKLOG.md entry, then $S_CHECKPOINT."
    echo "4. Working copy:"
    branch=$(git_branch)
    if [ "$branch" != "$S_BRANCH" ]; then
        echo "   STOP: branch is '$branch', the task is on '$S_BRANCH'. Ask before continuing."
    else
        echo "   Branch $branch matches."
    fi
    since=$(git -C "$REPO_ROOT" log --oneline "$S_REVISION..HEAD" 2>/dev/null)
    if [ -n "$since" ]; then
        echo "   Commits since $S_REVISION:"
        printf '%s\n' "$since" | sed 's/^/     /'
    else
        echo "   No commits since $S_REVISION."
    fi

    recorded=$(checkpoint_files "$REPO_ROOT/$S_CHECKPOINT")
    actual=$(working_tree_files | grep -v '^\.agents/harness/\(state\|checkpoints\)/')
    unlisted=$(printf '%s\n' "$actual" | while IFS= read -r f; do
        [ -n "$f" ] && ! printf '%s\n' "$recorded" | grep -qxF "$f" && printf '%s\n' "$f"; done)
    missing=$(printf '%s\n' "$recorded" | while IFS= read -r f; do
        [ -n "$f" ] && ! printf '%s\n' "$actual" | grep -qxF "$f" && printf '%s\n' "$f"; done)
    echo "5. Reconcile the checkpoint with git:"
    if [ -n "$unlisted" ]; then
        echo "   Changed in the working tree but not in the checkpoint (may be user changes: preserve, and ask before touching):"
        printf '%s\n' "$unlisted" | sed 's/^/     /'
    fi
    if [ -n "$missing" ]; then
        echo "   In the checkpoint but not changed in the working tree (committed since, or lost: check the commits above and the source):"
        printf '%s\n' "$missing" | sed 's/^/     /'
    fi
    [ -z "$unlisted" ] && [ -z "$missing" ] && echo "   Checkpoint modified files match the working tree."
    echo "6. Load the $S_DOMAIN skill."
    echo "7. Confirm the next step is within the recorded authorization, then continue."
    ;;

validate)
    problems=
    add() { problems="$problems$1
"; }
    if [ ! -f "$STATE" ]; then
        add "No state file at $(rel_path "$STATE")."
    else
        load_state
        for field in schema task_id branch revision domain stage checkpoint verification next_step updated_at; do
            grep -q "^ *\"$field\":" "$STATE" || add "Missing field '$field'."
        done
        [ "$(state_get schema)" = "$SCHEMA" ] || add "Schema $(state_get schema) is not $SCHEMA."
        if [ -n "$S_TASK" ]; then
            in_words "$S_DOMAIN" "$DOMAINS" || add "Unknown domain '$S_DOMAIN'."
            in_words "$S_STAGE" "$STAGES" || add "Unknown stage '$S_STAGE'."
            valid_verification "$S_VERIFICATION" || add "Unknown verification '$S_VERIFICATION'."
            [ -n "$S_NEXT" ] || add "next_step is empty."
            [ -f "$REPO_ROOT/$S_CHECKPOINT" ] || add "Checkpoint $S_CHECKPOINT does not exist."
            if is_backlog_id "$S_TASK" && ! backlog_has "$S_TASK"; then add "Task $S_TASK is not in BACKLOG.md."; fi
            branch=$(git_branch)
            [ "$branch" = "$S_BRANCH" ] || add "Branch is '$branch', state says '$S_BRANCH'."
            git -C "$REPO_ROOT" cat-file -e "$S_REVISION^{commit}" 2>/dev/null || add "Revision $S_REVISION is not in this repository."
        fi
    fi
    if [ -z "$problems" ]; then echo "Harness state is valid."; exit 0; fi
    printf '%s' "$problems" | sed 's/^/PROBLEM: /'
    exit 1
    ;;

*) die "unknown command '$COMMAND'. Use init, update, close, recover or validate." ;;
esac
