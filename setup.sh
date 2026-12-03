#!/bin/sh
# Agent Kit setup. POSIX shell: Linux, macOS, and Windows via Git Bash.
#
# Installs the kit into a git repository. It never overwrites a file you changed, never commits, and
# changes nothing outside the target repository except its local git config (only with --hook).
#
# Usage:
#   sh setup.sh [options] <target-repo>
#   sh setup.sh --init [options] <new-or-empty-directory>
#   sh setup.sh --update [--dry-run] <target-repo>
#   sh setup.sh --check <target-repo>
#
# Options:
#   --tools LIST   Comma-separated tools to bridge: claude, codex, opencode, cursor, copilot, gemini, all
#                  (default: none, or with --update the tools recorded at install)
#   --hook         Install the pre-push hook into .githooks/ and set core.hooksPath
#   --lite         Lite mode (AGENTS.md section 13): set the kit mode to lite and skip the harness
#   --init         If the target doesn't exist or isn't a git repository, create it and run git init
#                  (no commit is made)
#   --branch NAME  Initial branch name for --init (default: main)
#   --update       Upgrade an installed kit: replace files still exactly as the kit installed them;
#                  files you changed are kept and the new version is written beside them
#   --check        Read-only: report the installed version, files changed since install, and skill
#                  copies in tool folders that differ from .agents/skills/. Exit 1 if copies differ
#   --dry-run      Show what would happen without writing anything
#   -h, --help     Show this help
#
# Existing files are kept. When a kit file would replace one, the kit version is written next to it
# as <name>.kit.md (or <name>.kit) for you or an agent to merge (README "Existing project").
# .agents/kit-manifest records the version and what was installed; commit it with the kit.

set -u

KIT_DIR=$(cd "$(dirname "$0")" && pwd)
KIT_VERSION=$(tr -d ' \r\n' < "$KIT_DIR/VERSION")
TOOLS=; TOOLS_GIVEN=; HOOK=; DRY=; LITE=; INIT=; UPDATE=; CHECK=; BRANCH=main; TARGET=

usage() { awk 'NR > 1 && /^#/ { sub(/^# ?/, ""); print; next } NR > 1 { exit }' "$0"; exit "${1:-0}"; }
die() { echo "setup: $1" >&2; exit 2; }
need_value() { [ $# -ge 2 ] && [ -n "$2" ] || die "$1 needs a value."; }

while [ $# -gt 0 ]; do
    case $1 in
        --tools) need_value "$@"; TOOLS=$2; TOOLS_GIVEN=1; shift 2 ;;
        --hook) HOOK=1; shift ;;
        --lite) LITE=1; shift ;;
        --init) INIT=1; shift ;;
        --branch) need_value "$@"; BRANCH=$2; shift 2 ;;
        --update) UPDATE=1; shift ;;
        --check) CHECK=1; shift ;;
        --dry-run) DRY=1; shift ;;
        -h|--help) usage 0 ;;
        -*) die "unknown option '$1'." ;;
        *) [ -z "$TARGET" ] || die "only one target repository."; TARGET=$1; shift ;;
    esac
done
[ -n "$TARGET" ] || usage 2
printf '%s' "$BRANCH" | grep -Eq '^[A-Za-z0-9._/-]+$' || die "branch name '$BRANCH' is not valid."
[ -n "$CHECK" ] && [ -n "$UPDATE$INIT" ] && die "--check can't be combined with --update or --init."
[ -n "$UPDATE" ] && [ -n "$INIT" ] && die "--update needs an installed kit; it can't be combined with --init."

INITIALIZED=
if [ ! -d "$TARGET" ]; then
    [ -e "$TARGET" ] && die "'$TARGET' exists and is not a directory."
    [ -n "$INIT" ] || die "'$TARGET' does not exist. Re-run with --init to create it and a git repository in it."
    if [ -z "$DRY" ]; then mkdir -p "$TARGET" || die "could not create '$TARGET'."; fi
fi
if [ -d "$TARGET" ]; then
    TARGET=$(cd "$TARGET" && pwd)
else
    case $TARGET in /*|[A-Za-z]:*) ;; *) TARGET="$(pwd)/$TARGET" ;; esac
fi
[ "$KIT_DIR" = "$TARGET" ] && die "target is the kit itself."

if [ -d "$TARGET" ] && git -C "$TARGET" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    [ "$(cd "$(git -C "$TARGET" rev-parse --show-toplevel)" && pwd)" = "$TARGET" ] \
        || die "'$TARGET' is inside another git repository. Give that repository's root, or use a directory outside it."
elif [ -n "$INIT" ]; then
    if [ -z "$DRY" ]; then
        git -C "$TARGET" init -q || die "git init failed in '$TARGET'."
        git -C "$TARGET" symbolic-ref HEAD "refs/heads/$BRANCH" || die "could not set the initial branch to '$BRANCH'."
    fi
    INITIALIZED=1
else
    die "'$TARGET' is not a git repository. Re-run with --init to create one (nothing is committed)."
fi

# --- Manifest: version, tools and the hash of what was last installed at each path ---------------
MANIFEST_REL=.agents/kit-manifest
MANIFEST="$TARGET/$MANIFEST_REL"
TMP=$(mktemp -d) || die "could not create a temporary folder."
trap 'rm -rf "$TMP"' EXIT
: > "$TMP/new"

hash() { git hash-object --no-filters "$1"; }
manifest_field() { [ -f "$MANIFEST" ] && awk -v k="$1" '$1 == k { print $2; exit }' "$MANIFEST"; }
recorded() { [ -f "$MANIFEST" ] && awk -v p="$1" '$1 != "version" && $1 != "tools" && $1 !~ /^#/ && $2 == p { h = $1 } END { print h }' "$MANIFEST"; }
record() { printf '%s %s\n' "$1" "$2" >> "$TMP/new"; }
ver_gt() { # a b: true when version a > b
    awk -v a="$1" -v b="$2" 'BEGIN { split(a, x, "."); split(b, y, ".")
        for (i = 1; i <= 3; i++) { if (x[i] + 0 > y[i] + 0) exit 0; if (x[i] + 0 < y[i] + 0) exit 1 }
        exit 1 }'
}
INSTALLED_VERSION=$(manifest_field version)

log() { printf '  %-9s %s\n' "$1" "$2"; }

# --- Check mode (read-only) ----------------------------------------------------------------------
if [ -n "$CHECK" ]; then
    status=0
    if [ -f "$MANIFEST" ]; then
        echo "Installed kit version: ${INSTALLED_VERSION:-unknown}. This kit: $KIT_VERSION."
        if [ -n "$INSTALLED_VERSION" ] && ver_gt "$KIT_VERSION" "$INSTALLED_VERSION"; then
            echo "  Update available: sh $0 --update --dry-run $TARGET (see CHANGELOG.md)"
        fi
        echo "Kit files changed since install (your customizations; --update keeps them):"
        changed=$(grep -v -e '^#' -e '^version ' -e '^tools ' "$MANIFEST" | while read -r h p; do
            f="$TARGET/$p"
            if [ ! -e "$f" ]; then log missing "$p"
            else
                # Project records (BACKLOG, VIOLATIONS, PROJECT) are meant to change; only a missing one is reported.
                case $p in BACKLOG.md|VIOLATIONS.md|PROJECT.md) continue ;; esac
                [ "$(hash "$f")" != "$h" ] && log modified "$p"
            fi
        done)
        if [ -n "$changed" ]; then printf '%s\n' "$changed"; else log none ""; fi
    else
        echo "No $MANIFEST_REL: the kit was installed before manifests existed, or not at all."
        echo "  Run setup --update to create one (files that differ from the kit are kept, not replaced)."
    fi
    echo "Skill copies in tool folders (must match .agents/skills/):"
    drift=
    copies=$(for d in .claude/skills .cursor/skills .github/skills; do
        [ -d "$TARGET/$d" ] && find "$TARGET/$d" -type f -name '*.md' ! -name '*.kit.md'; done)
    for f in $copies; do
        rel=${f#"$TARGET"/}; inner=${rel#*/skills/}; canon="$TARGET/.agents/skills/$inner"
        [ -f "$canon" ] || continue
        if ! cmp -s "$f" "$canon"; then
            log drift "$rel differs from .agents/skills/$inner"; drift=1; status=1
        fi
    done
    if [ -n "$drift" ]; then
        echo "  Edit skills in .agents/skills/ only, then re-run setup (with --update or your --tools) to refresh the copies."
        echo "  A copy edited in a tool folder is never replaced: move that edit into .agents/skills/ first."
    else
        log none "all copies match"
    fi
    exit $status
fi

# --- Update mode: refuse downgrades; reuse recorded tools, hook and lite mode ----------------------
if [ -n "$UPDATE" ]; then
    if [ -n "$INSTALLED_VERSION" ] && ver_gt "$INSTALLED_VERSION" "$KIT_VERSION"; then
        die "installed kit $INSTALLED_VERSION is newer than this kit $KIT_VERSION; refusing to downgrade."
    fi
    [ -n "$TOOLS_GIVEN" ] || TOOLS=$(manifest_field tools)
    [ "$TOOLS" = "-" ] && TOOLS=
    if [ -z "$HOOK" ] && [ -f "$MANIFEST" ] && grep -q ' \.githooks/pre-push$' "$MANIFEST"; then HOOK=1; fi
fi
if [ -z "$LITE" ] && [ -f "$TARGET/AGENTS.md" ] && grep -qx '\*\*Kit mode: lite\*\*' "$TARGET/AGENTS.md"; then
    LITE=1; LITE_DETECTED=1
else
    LITE_DETECTED=
fi

[ "$TOOLS" = all ] && TOOLS="claude,codex,opencode,cursor,copilot,gemini"
for tool in $(printf '%s' "$TOOLS" | tr ',' ' '); do
    case $tool in claude|codex|opencode|cursor|copilot|gemini) ;; *) die "unknown tool '$tool'." ;; esac
done
has_tool() { case ",$TOOLS," in *",$1,"*) return 0 ;; *) return 1 ;; esac; }

CREATED=0; UPDATED=0; KEPT=0; CONFLICTS=; MIRROR_EDITS=; MANUAL=

# copy SOURCE DEST [mirror]
#   Missing: create. Identical: skip. Different: replace only if it still matches what was last
#   installed there (with --update, or always for a mirror of .agents/skills); otherwise keep it and
#   write the kit version beside it (a mirror edited in its tool folder is reported instead).
#   mode record: a project record (BACKLOG, VIOLATIONS, PROJECT) the project has written to is
#   always kept, with no kit version beside it: its content is the project's, not the kit's.
copy() {
    src=$1; dest=$2; mode=${3:-kit}; rel=${dest#"$TARGET"/}
    new=$(hash "$src")
    if [ ! -e "$dest" ]; then
        [ -n "$DRY" ] || { mkdir -p "$(dirname "$dest")" && cp "$src" "$dest"; }
        log created "$rel"; CREATED=$((CREATED + 1)); record "$new" "$rel"
    elif cmp -s "$src" "$dest"; then
        log same "$rel"; KEPT=$((KEPT + 1)); record "$new" "$rel"
    elif { [ -n "$UPDATE" ] || [ "$mode" = mirror ]; } && [ "$(recorded "$rel")" = "$(hash "$dest")" ]; then
        [ -n "$DRY" ] || cp "$src" "$dest"
        log updated "$rel"; UPDATED=$((UPDATED + 1)); record "$new" "$rel"
    elif [ "$mode" = record ]; then
        log kept "$rel (project record; never replaced)"; KEPT=$((KEPT + 1))
    elif [ "$mode" = mirror ]; then
        log edited "$rel (changed in the tool folder; left as is)"
        MIRROR_EDITS="$MIRROR_EDITS  - $rel
"
    else
        case $dest in *.md) side="${dest%.md}.kit.md" ;; *) side="$dest.kit" ;; esac
        if [ -e "$side" ] && cmp -s "$src" "$side"; then
            log conflict "$rel (kit version already at ${side#"$TARGET"/})"
        else
            [ -n "$DRY" ] || cp "$src" "$side"
            log conflict "$rel (kit version written to ${side#"$TARGET"/})"
        fi
        CONFLICTS="$CONFLICTS  - ${rel} <- ${side#"$TARGET"/}
"
    fi
}

# write_new DEST CONTENT: create a small file only if it doesn't exist.
write_new() {
    dest=$1; rel=${dest#"$TARGET"/}
    if [ -e "$dest" ]; then
        log kept "$rel (exists; check it as described below)"; KEPT=$((KEPT + 1)); return 1
    fi
    [ -n "$DRY" ] || { mkdir -p "$(dirname "$dest")" && printf '%s\n' "$2" > "$dest"; }
    log created "$rel"; CREATED=$((CREATED + 1))
}

# Every file a skill ships, relative to its skill folder, with .template removed:
# SKILL.template.md -> SKILL.md, rules/BEST_PRACTICES.template.md -> rules/BEST_PRACTICES.md.
skill_files() { # kit skill dir
    (cd "$1" && find . -type f -name '*.template.md' | sed 's|^\./||' | LC_ALL=C sort)
}

# Tool folders get copies of the project's own .agents/skills/ (the single source), not of the kit.
mirror_skills() { # destination skills folder
    for dir in "$KIT_DIR"/skills/*/; do
        name=$(basename "$dir")
        for tpl in $(skill_files "$dir"); do
            file=$(printf '%s' "$tpl" | sed 's/\.template\.md$/.md/')
            canon="$TARGET/.agents/skills/$name/$file"
            [ -f "$canon" ] || canon="$dir$tpl"   # dry run of a fresh install
            copy "$canon" "$1/$name/$file" mirror
        done
    done
}

echo "Installing Agent Kit $KIT_VERSION into $TARGET${UPDATE:+ (update${INSTALLED_VERSION:+ from $INSTALLED_VERSION})}${DRY:+ (dry run)}"
[ -n "$INITIALIZED" ] && log init "new git repository, initial branch '$BRANCH' (no commit yet)"
[ -n "$LITE_DETECTED" ] && log mode "lite (from AGENTS.md)"
if [ -n "$UPDATE" ] && [ ! -f "$MANIFEST" ]; then
    log note "no $MANIFEST_REL yet: files that differ from the kit can't be told apart from your edits, so they are kept"
fi

echo "Governing documents and project profile:"
for name in AGENTS WORKFLOW BACKLOG VIOLATIONS PROJECT; do
    src="$KIT_DIR/templates/$name.template.md"
    if [ "$name" = AGENTS ] && [ -n "$LITE" ]; then
        sed 's/^\*\*Kit mode: full\*\*$/**Kit mode: lite**/' "$src" > "$TMP/AGENTS.md"
        src="$TMP/AGENTS.md"
    fi
    case $name in BACKLOG|VIOLATIONS|PROJECT) copy "$src" "$TARGET/$name.md" record ;; *) copy "$src" "$TARGET/$name.md" ;; esac
done
if [ -f "$TARGET/BEST_PRACTICES.md" ]; then
    log retired "BEST_PRACTICES.md (kept; the standards now live in .agents/skills/*/rules/)"
    MANUAL="$MANUAL  - BEST_PRACTICES.md is no longer part of the kit: each skill has its own rules/BEST_PRACTICES.md. Move any project-specific standards you added into the owning skill's rules file, then delete BEST_PRACTICES.md (setup never deletes files).
"
fi

echo "Shared rules:"
copy "$KIT_DIR/templates/PRINCIPLES.template.md" "$TARGET/.agents/rules/PRINCIPLES.md"

echo "Skills:"
for dir in "$KIT_DIR"/skills/*/; do
    name=$(basename "$dir")
    for tpl in $(skill_files "$dir"); do
        copy "$dir$tpl" "$TARGET/.agents/skills/$name/$(printf '%s' "$tpl" | sed 's/\.template\.md$/.md/')"
    done
done

echo "Harness:"
if [ -n "$LITE" ]; then
    log skipped "lite mode doesn't use the harness"
else
    copy "$KIT_DIR/harness/README.md" "$TARGET/.agents/harness/README.md"
    copy "$KIT_DIR/harness/templates/checkpoint.md" "$TARGET/.agents/harness/templates/checkpoint.md"
    copy "$KIT_DIR/harness/scripts/harness.sh" "$TARGET/.agents/harness/scripts/harness.sh"
    copy "$KIT_DIR/harness/scripts/harness.ps1" "$TARGET/.agents/harness/scripts/harness.ps1"
    [ -n "$DRY" ] || chmod +x "$TARGET/.agents/harness/scripts/harness.sh" 2>/dev/null

    echo "Git ignore:"
    gitignore="$TARGET/.gitignore"
    for line in /.agents/harness/state/ /.agents/harness/checkpoints/; do
        if [ -f "$gitignore" ] && grep -qxF "$line" "$gitignore"; then
            log same ".gitignore: $line"
        else
            if [ -z "$DRY" ]; then
                [ -f "$gitignore" ] && [ -n "$(tail -c 1 "$gitignore")" ] && printf '\n' >> "$gitignore"
                printf '%s\n' "$line" >> "$gitignore"
            fi
            log added ".gitignore: $line"
        fi
    done
fi

if [ -n "$TOOLS" ]; then
    echo "Tool bridges:"
    if has_tool claude; then
        if write_new "$TARGET/CLAUDE.md" "@AGENTS.md"; then :; else
            grep -qxF "@AGENTS.md" "$TARGET/CLAUDE.md" \
                || MANUAL="$MANUAL  - Claude Code: add the line @AGENTS.md to CLAUDE.md (merge its existing rules into AGENTS.md first).
"
        fi
        mirror_skills "$TARGET/.claude/skills"
        copy "$KIT_DIR/enforcement/hooks/claude-git-guard.sh" "$TARGET/.claude/hooks/claude-git-guard.sh"
        [ -n "$DRY" ] || chmod +x "$TARGET/.claude/hooks/claude-git-guard.sh" 2>/dev/null
        MANUAL="$MANUAL  - Claude Code: merge the permissions and hooks blocks of enforcement/claude-code.settings.example.json into .claude/settings.json (the git guard and harness recovery only run once registered there).
"
    fi
    has_tool cursor && mirror_skills "$TARGET/.cursor/skills"
    if has_tool copilot; then
        mirror_skills "$TARGET/.github/skills"
        MANUAL="$MANUAL  - GitHub Copilot: enable AGENTS.md support for chat in your editor settings if it isn't on.
"
    fi
    if has_tool gemini; then
        settings='{
  "context": {
    "fileName": ["AGENTS.md", "GEMINI.md"]
  }
}'
        write_new "$TARGET/.gemini/settings.json" "$settings" \
            || MANUAL="$MANUAL  - Gemini CLI: add \"context\": {\"fileName\": [\"AGENTS.md\", \"GEMINI.md\"]} to .gemini/settings.json.
"
    fi
    has_tool codex && log native "codex reads AGENTS.md and .agents/skills/"
    has_tool opencode && log native "opencode reads AGENTS.md and .agents/skills/"
    if has_tool claude || has_tool cursor || has_tool copilot; then
        MANUAL="$MANUAL  - Skills in tool folders are copies of .agents/skills/. Edit only .agents/skills/, then re-run setup to refresh the copies (sh setup.sh --check lists any that differ).
"
    fi
fi

if [ -n "$HOOK" ]; then
    echo "Pre-push hook:"
    copy "$KIT_DIR/enforcement/hooks/pre-push" "$TARGET/.githooks/pre-push"
    current=$(git -C "$TARGET" config --get core.hooksPath || true)
    if [ -n "$current" ] && [ "$current" != ".githooks" ]; then
        MANUAL="$MANUAL  - Git hooks: core.hooksPath is already '$current'. Merge .githooks/pre-push into it yourself.
"
    elif [ -z "$DRY" ]; then
        chmod +x "$TARGET/.githooks/pre-push" 2>/dev/null
        [ "$current" = ".githooks" ] || git -C "$TARGET" config core.hooksPath .githooks
        log set "git config core.hooksPath .githooks"
    else
        log set "git config core.hooksPath .githooks"
    fi
fi

# Write the manifest: entries recorded now replace earlier ones; paths left as conflicts keep theirs.
if [ -z "$DRY" ]; then
    {
        echo "# Agent Kit install manifest, written by setup.sh; commit it, don't edit it."
        echo "# Each hash (git hash-object) is the kit version last installed at that path. setup --update"
        echo "# replaces a file only while it still matches; files you changed are kept."
        echo "version $KIT_VERSION"
        echo "tools ${TOOLS:--}"
        { [ -f "$MANIFEST" ] && grep -v -e '^#' -e '^version ' -e '^tools ' "$MANIFEST"; cat "$TMP/new"; } \
            | awk '{ if (!($2 in h)) o[++n] = $2; h[$2] = $1 } END { for (i = 1; i <= n; i++) print h[o[i]], o[i] }'
    } > "$TMP/manifest" && mkdir -p "$(dirname "$MANIFEST")" && cp "$TMP/manifest" "$MANIFEST"
fi
echo "Manifest:"
log written "$MANIFEST_REL (version $KIT_VERSION)"

echo
echo "Done: $CREATED created, $UPDATED updated, $KEPT unchanged. Nothing was committed."
if [ -n "$CONFLICTS" ]; then
    echo
    echo "Existing files kept. Merge each kit version, then delete it:"
    printf '%s' "$CONFLICTS"
fi
if [ -n "$MIRROR_EDITS" ]; then
    echo
    echo "Skill copies edited in a tool folder (not replaced). Move the edit into .agents/skills/, delete the copy, re-run setup:"
    printf '%s' "$MIRROR_EDITS"
fi
if [ -n "$MANUAL" ]; then
    echo
    echo "Manual steps:"
    printf '%s' "$MANUAL"
fi
echo
echo "Next steps:"
if [ -n "$UPDATE" ]; then
    echo "  1. Read CHANGELOG.md in the kit for what changed since ${INSTALLED_VERSION:-your install}."
    echo "  2. Review with git status and git diff, merge any .kit.md files, then commit yourself."
elif [ -n "$INITIALIZED" ] || ! git -C "$TARGET" rev-parse --verify -q HEAD >/dev/null 2>&1; then
    echo "  1. Review the files, then make the first commit yourself (the harness needs at least one commit)."
    echo "  2. Start an agent session. With nothing to detect yet, the agent asks for the stack and"
    echo "     conventions when a task first needs them and records your answers in PROJECT.md."
else
    echo "  1. Start an agent session and ask it to profile the project (fills PROJECT.md)."
    echo "  2. Review the changes with git status and git diff, then commit them yourself."
fi
[ -n "$HOOK" ] || echo "  3. Optional: re-run with --hook, and apply enforcement/claude-code.settings.example.json (see enforcement/README.md)."
