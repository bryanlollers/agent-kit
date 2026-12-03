# Agent Kit setup. Windows PowerShell 5.1+ and PowerShell 7 (pwsh); same behavior as setup.sh.
#
# Installs the kit into a git repository. It never overwrites a file you changed, never commits, and
# changes nothing outside the target repository except its local git config (only with --hook).
#
# Usage:
#   powershell -NoProfile -ExecutionPolicy Bypass -File setup.ps1 [options] <target-repo>
#   powershell ... -File setup.ps1 --init [options] <new-or-empty-directory>
#   powershell ... -File setup.ps1 --update [--dry-run] <target-repo>
#   powershell ... -File setup.ps1 --check <target-repo>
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
# Files are written byte for byte as setup.sh writes them (LF line endings, no BOM), so either
# script can install, update or check a project the other installed.

Set-StrictMode -Version 2

$KitDir = $PSScriptRoot
$KitVersion = ([IO.File]::ReadAllText((Join-Path $KitDir 'VERSION'))).Trim()
$Utf8 = New-Object System.Text.UTF8Encoding($false)

function Say([string]$Text) { [Console]::Out.WriteLine($Text) }
function Log([string]$Tag, [string]$Text) { Say ('  {0,-9} {1}' -f $Tag, $Text) }
function Fail([string]$Text) { [Console]::Error.WriteLine("setup: $Text"); exit 2 }
function Show-Usage([int]$Code) {
    foreach ($line in [IO.File]::ReadAllLines($PSCommandPath)) {
        if ($line -notmatch '^#') { break }
        Say ($line -replace '^# ?', '')
    }
    exit $Code
}

# --- Arguments (the same flags as setup.sh) ------------------------------------------------------
$Tools = ''; $ToolsGiven = $false; $Hook = $false; $Dry = $false; $Lite = $false; $Init = $false
$Update = $false; $Check = $false; $Branch = 'main'; $Target = ''
$i = 0
while ($i -lt $args.Count) {
    $a = [string]$args[$i]
    switch -CaseSensitive ($a) {
        '--tools' {
            if ($i + 1 -ge $args.Count -or [string]$args[$i + 1] -eq '') { Fail '--tools needs a value.' }
            $Tools = [string]$args[$i + 1]; $ToolsGiven = $true; $i += 2; continue
        }
        '--branch' {
            if ($i + 1 -ge $args.Count -or [string]$args[$i + 1] -eq '') { Fail '--branch needs a value.' }
            $Branch = [string]$args[$i + 1]; $i += 2; continue
        }
        '--hook' { $Hook = $true; $i++; continue }
        '--lite' { $Lite = $true; $i++; continue }
        '--init' { $Init = $true; $i++; continue }
        '--update' { $Update = $true; $i++; continue }
        '--check' { $Check = $true; $i++; continue }
        '--dry-run' { $Dry = $true; $i++; continue }
        '-h' { Show-Usage 0 }
        '--help' { Show-Usage 0 }
        default {
            if ($a.StartsWith('-')) { Fail "unknown option '$a'." }
            if ($Target -ne '') { Fail 'only one target repository.' }
            $Target = $a; $i++
        }
    }
}
if ($Target -eq '') { Show-Usage 2 }
if ($Branch -cnotmatch '^[A-Za-z0-9._/-]+$') { Fail "branch name '$Branch' is not valid." }
if ($Check -and ($Update -or $Init)) { Fail "--check can't be combined with --update or --init." }
if ($Update -and $Init) { Fail "--update needs an installed kit; it can't be combined with --init." }

function Get-FullPath([string]$Path) {
    [IO.Path]::GetFullPath([IO.Path]::Combine((Get-Location).ProviderPath, $Path)).TrimEnd('\', '/')
}
function Test-SamePath([string]$A, [string]$B) {
    [string]::Equals((Get-FullPath $A), (Get-FullPath $B), [StringComparison]::OrdinalIgnoreCase)
}

# --- Target repository --------------------------------------------------------------------------
$Initialized = $false
if (-not (Test-Path -LiteralPath $Target -PathType Container)) {
    if (Test-Path -LiteralPath $Target) { Fail "'$Target' exists and is not a directory." }
    if (-not $Init) { Fail "'$Target' does not exist. Re-run with --init to create it and a git repository in it." }
    if (-not $Dry) {
        try { New-Item -ItemType Directory -Force -Path $Target -ErrorAction Stop | Out-Null }
        catch { Fail "could not create '$Target'." }
    }
}
$Target = (Get-FullPath $Target) -replace '\\', '/'
if (Test-SamePath $KitDir $Target) { Fail 'target is the kit itself.' }

$inside = $false
if (Test-Path -LiteralPath $Target -PathType Container) {
    $null = & git -C $Target rev-parse --is-inside-work-tree 2>$null
    $inside = ($LASTEXITCODE -eq 0)
}
if ($inside) {
    $top = & git -C $Target rev-parse --show-toplevel 2>$null
    if (-not (Test-SamePath $top $Target)) {
        Fail "'$Target' is inside another git repository. Give that repository's root, or use a directory outside it."
    }
} elseif ($Init) {
    if (-not $Dry) {
        & git -C $Target init -q
        if ($LASTEXITCODE -ne 0) { Fail "git init failed in '$Target'." }
        & git -C $Target symbolic-ref HEAD "refs/heads/$Branch"
        if ($LASTEXITCODE -ne 0) { Fail "could not set the initial branch to '$Branch'." }
    }
    $Initialized = $true
} else {
    Fail "'$Target' is not a git repository. Re-run with --init to create one (nothing is committed)."
}

# --- Manifest: version, tools and the hash of what was last installed at each path ---------------
$ManifestRel = '.agents/kit-manifest'
$Manifest = "$Target/$ManifestRel"
$OldEntries = [ordered]@{}; $ManifestFields = @{}
if (Test-Path -LiteralPath $Manifest -PathType Leaf) {
    foreach ($line in [IO.File]::ReadAllLines($Manifest)) {
        if ($line -match '^#' -or $line.Trim() -eq '') { continue }
        $parts = $line -split ' ', 2
        if ($parts.Count -lt 2) { continue }
        if ($parts[0] -ceq 'version' -or $parts[0] -ceq 'tools') {
            if (-not $ManifestFields.ContainsKey($parts[0])) { $ManifestFields[$parts[0]] = $parts[1] }
        } else {
            $OldEntries[$parts[1]] = $parts[0]
        }
    }
}
$NewEntries = [ordered]@{}
$InstalledVersion = ''
if ($ManifestFields.ContainsKey('version')) { $InstalledVersion = $ManifestFields['version'] }

function Get-GitHash([string]$Path) { (& git hash-object --no-filters -- $Path).Trim() }
function Get-Recorded([string]$Rel) { if ($OldEntries.Contains($Rel)) { $OldEntries[$Rel] } else { '' } }
function Set-Record([string]$Hash, [string]$Rel) { $NewEntries[$Rel] = $Hash }
function Test-VersionGreater([string]$A, [string]$B) {
    $x = $A -split '\.'; $y = $B -split '\.'
    for ($k = 0; $k -lt 3; $k++) {
        $p = 0; $q = 0
        if ($k -lt $x.Count) { [void][int]::TryParse(($x[$k] -replace '[^0-9].*$', ''), [ref]$p) }
        if ($k -lt $y.Count) { [void][int]::TryParse(($y[$k] -replace '[^0-9].*$', ''), [ref]$q) }
        if ($p -gt $q) { return $true }
        if ($p -lt $q) { return $false }
    }
    return $false
}
function Test-SameContent([string]$A, [string]$B) {
    $fa = Get-Item -LiteralPath $A; $fb = Get-Item -LiteralPath $B
    if ($fa.Length -ne $fb.Length) { return $false }
    return (Get-GitHash $A) -eq (Get-GitHash $B)
}

# --- Check mode (read-only) ----------------------------------------------------------------------
if ($Check) {
    $status = 0
    if (Test-Path -LiteralPath $Manifest -PathType Leaf) {
        $shown = $InstalledVersion; if ($shown -eq '') { $shown = 'unknown' }
        Say "Installed kit version: $shown. This kit: $KitVersion."
        if ($InstalledVersion -ne '' -and (Test-VersionGreater $KitVersion $InstalledVersion)) {
            Say "  Update available: powershell -File $PSCommandPath --update --dry-run $Target (see CHANGELOG.md)"
        }
        Say 'Kit files changed since install (your customizations; --update keeps them):'
        $any = $false
        foreach ($rel in $OldEntries.Keys) {
            $f = "$Target/$rel"
            if (-not (Test-Path -LiteralPath $f)) { Log 'missing' $rel; $any = $true }
            # Project records (BACKLOG, VIOLATIONS, PROJECT) are meant to change; only a missing one is reported.
            elseif ($rel -in 'BACKLOG.md', 'VIOLATIONS.md', 'PROJECT.md') { continue }
            elseif ((Get-GitHash $f) -ne $OldEntries[$rel]) { Log 'modified' $rel; $any = $true }
        }
        if (-not $any) { Log 'none' '' }
    } else {
        Say "No ${ManifestRel}: the kit was installed before manifests existed, or not at all."
        Say '  Run setup --update to create one (files that differ from the kit are kept, not replaced).'
    }
    Say 'Skill copies in tool folders (must match .agents/skills/):'
    $drift = $false
    foreach ($d in '.claude/skills', '.cursor/skills', '.github/skills') {
        $dir = "$Target/$d"
        if (-not (Test-Path -LiteralPath $dir -PathType Container)) { continue }
        foreach ($file in Get-ChildItem -LiteralPath $dir -Recurse -File -Filter '*.md') {
            if ($file.Name -like '*.kit.md') { continue }
            $inner = $file.FullName.Substring((Get-FullPath $dir).Length + 1) -replace '\\', '/'
            $canon = "$Target/.agents/skills/$inner"
            if (-not (Test-Path -LiteralPath $canon -PathType Leaf)) { continue }
            if (-not (Test-SameContent $file.FullName $canon)) {
                Log 'drift' "$d/$inner differs from .agents/skills/$inner"; $drift = $true; $status = 1
            }
        }
    }
    if ($drift) {
        Say '  Edit skills in .agents/skills/ only, then re-run setup (with --update or your --tools) to refresh the copies.'
        Say '  A copy edited in a tool folder is never replaced: move that edit into .agents/skills/ first.'
    } else {
        Log 'none' 'all copies match'
    }
    exit $status
}

# --- Update mode: refuse downgrades; reuse recorded tools, hook and lite mode ----------------------
if ($Update) {
    if ($InstalledVersion -ne '' -and (Test-VersionGreater $InstalledVersion $KitVersion)) {
        Fail "installed kit $InstalledVersion is newer than this kit $KitVersion; refusing to downgrade."
    }
    if (-not $ToolsGiven -and $ManifestFields.ContainsKey('tools')) { $Tools = $ManifestFields['tools'] }
    if ($Tools -eq '-') { $Tools = '' }
    if (-not $Hook -and $OldEntries.Contains('.githooks/pre-push')) { $Hook = $true }
}
$LiteDetected = $false
if (-not $Lite -and (Test-Path -LiteralPath "$Target/AGENTS.md" -PathType Leaf)) {
    foreach ($line in [IO.File]::ReadAllLines("$Target/AGENTS.md")) {
        if ($line -ceq '**Kit mode: lite**') { $Lite = $true; $LiteDetected = $true; break }
    }
}

if ($Tools -eq 'all') { $Tools = 'claude,codex,opencode,cursor,copilot,gemini' }
$ToolList = @($Tools -split ',' | Where-Object { $_ -ne '' })
foreach ($tool in $ToolList) {
    if (@('claude', 'codex', 'opencode', 'cursor', 'copilot', 'gemini') -cnotcontains $tool) { Fail "unknown tool '$tool'." }
}
function Test-Tool([string]$Name) { $ToolList -ccontains $Name }

$script:Created = 0; $script:Updated = 0; $script:Kept = 0
$Conflicts = New-Object System.Collections.Generic.List[string]
$MirrorEdits = New-Object System.Collections.Generic.List[string]
$Manual = New-Object System.Collections.Generic.List[string]

function Copy-KitFile([string]$Src, [string]$Dest, [string]$Mode = 'kit') {
    $rel = $Dest.Substring($Target.Length + 1)
    $new = Get-GitHash $Src
    if (-not (Test-Path -LiteralPath $Dest)) {
        if (-not $Dry) {
            New-Item -ItemType Directory -Force -Path (Split-Path -Parent $Dest) | Out-Null
            Copy-Item -LiteralPath $Src -Destination $Dest
        }
        Log 'created' $rel; $script:Created++; Set-Record $new $rel
    } elseif (Test-SameContent $Src $Dest) {
        Log 'same' $rel; $script:Kept++; Set-Record $new $rel
    } elseif (($Update -or $Mode -eq 'mirror') -and (Get-Recorded $rel) -eq (Get-GitHash $Dest)) {
        if (-not $Dry) { Copy-Item -LiteralPath $Src -Destination $Dest -Force }
        Log 'updated' $rel; $script:Updated++; Set-Record $new $rel
    } elseif ($Mode -eq 'record') {
        # A project record (BACKLOG, VIOLATIONS, PROJECT) the project has written to: always kept, no kit version beside it.
        Log 'kept' "$rel (project record; never replaced)"; $script:Kept++
    } elseif ($Mode -eq 'mirror') {
        Log 'edited' "$rel (changed in the tool folder; left as is)"
        $MirrorEdits.Add("  - $rel")
    } else {
        if ($Dest.EndsWith('.md')) { $side = $Dest.Substring(0, $Dest.Length - 3) + '.kit.md' } else { $side = "$Dest.kit" }
        $sideRel = $side.Substring($Target.Length + 1)
        if ((Test-Path -LiteralPath $side) -and (Test-SameContent $Src $side)) {
            Log 'conflict' "$rel (kit version already at $sideRel)"
        } else {
            if (-not $Dry) { Copy-Item -LiteralPath $Src -Destination $side -Force }
            Log 'conflict' "$rel (kit version written to $sideRel)"
        }
        $Conflicts.Add("  - $rel <- $sideRel")
    }
}

# Create a small file only if it doesn't exist. Returns $false when it already existed.
function New-SmallFile([string]$Dest, [string]$Content) {
    $rel = $Dest.Substring($Target.Length + 1)
    if (Test-Path -LiteralPath $Dest) {
        Log 'kept' "$rel (exists; check it as described below)"; $script:Kept++; return $false
    }
    if (-not $Dry) {
        New-Item -ItemType Directory -Force -Path (Split-Path -Parent $Dest) | Out-Null
        [IO.File]::WriteAllText($Dest, $Content + "`n", $Utf8)
    }
    Log 'created' $rel; $script:Created++; return $true
}

function Set-Executable([string]$Path) {
    if (-not $Dry -and (Get-Variable -Name IsWindows -ErrorAction SilentlyContinue) -and -not $IsWindows) {
        & chmod +x $Path 2>$null
    }
}

# Every file a skill ships, relative to its skill folder (forward slashes), in ordinal order.
function Get-SkillFiles([string]$Dir) {
    $root = Get-FullPath $Dir
    $list = New-Object System.Collections.Generic.List[string]
    foreach ($f in Get-ChildItem -LiteralPath $Dir -Recurse -File -Filter '*.template.md') {
        $list.Add(($f.FullName.Substring($root.Length + 1) -replace '\\', '/'))
    }
    $arr = $list.ToArray(); [Array]::Sort($arr, [StringComparer]::Ordinal); $arr
}
function Get-SkillDirs { Get-ChildItem -LiteralPath (Join-Path $KitDir 'skills') -Directory | Sort-Object Name }
function Get-Installed([string]$Tpl) { $Tpl -replace '\.template\.md$', '.md' }

# Tool folders get copies of the project's own .agents/skills/ (the single source), not of the kit.
function Copy-SkillMirror([string]$DestRoot) {
    foreach ($dir in Get-SkillDirs) {
        foreach ($tpl in Get-SkillFiles $dir.FullName) {
            $file = Get-Installed $tpl
            $canon = "$Target/.agents/skills/$($dir.Name)/$file"
            if (-not (Test-Path -LiteralPath $canon -PathType Leaf)) { $canon = Join-Path $dir.FullName $tpl }
            Copy-KitFile $canon "$DestRoot/$($dir.Name)/$file" 'mirror'
        }
    }
}

$TmpDir = Join-Path ([IO.Path]::GetTempPath()) ("agentkit-" + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $TmpDir | Out-Null
try {

$heading = "Installing Agent Kit $KitVersion into $Target"
if ($Update) { if ($InstalledVersion -ne '') { $heading += " (update from $InstalledVersion)" } else { $heading += ' (update)' } }
if ($Dry) { $heading += ' (dry run)' }
Say $heading
if ($Initialized) { Log 'init' "new git repository, initial branch '$Branch' (no commit yet)" }
if ($LiteDetected) { Log 'mode' 'lite (from AGENTS.md)' }
if ($Update -and -not (Test-Path -LiteralPath $Manifest -PathType Leaf)) {
    Log 'note' "no $ManifestRel yet: files that differ from the kit can't be told apart from your edits, so they are kept"
}

Say 'Governing documents and project profile:'
foreach ($name in 'AGENTS', 'WORKFLOW', 'BACKLOG', 'VIOLATIONS', 'PROJECT') {
    $src = Join-Path $KitDir "templates/$name.template.md"
    if ($name -eq 'AGENTS' -and $Lite) {
        $text = [IO.File]::ReadAllText($src, $Utf8)
        $text = [regex]::Replace($text, '(?m)^\*\*Kit mode: full\*\*(?=\r?$)', '**Kit mode: lite**')
        $src = Join-Path $TmpDir 'AGENTS.md'
        [IO.File]::WriteAllText($src, $text, $Utf8)
    }
    if ($name -in 'BACKLOG', 'VIOLATIONS', 'PROJECT') { Copy-KitFile $src "$Target/$name.md" 'record' } else { Copy-KitFile $src "$Target/$name.md" }
}
if (Test-Path -LiteralPath "$Target/BEST_PRACTICES.md" -PathType Leaf) {
    Log 'retired' 'BEST_PRACTICES.md (kept; the standards now live in .agents/skills/*/rules/)'
    $Manual.Add("  - BEST_PRACTICES.md is no longer part of the kit: each skill has its own rules/BEST_PRACTICES.md. Move any project-specific standards you added into the owning skill's rules file, then delete BEST_PRACTICES.md (setup never deletes files).")
}

Say 'Shared rules:'
Copy-KitFile (Join-Path $KitDir 'templates/PRINCIPLES.template.md') "$Target/.agents/rules/PRINCIPLES.md"

Say 'Skills:'
foreach ($dir in Get-SkillDirs) {
    foreach ($tpl in Get-SkillFiles $dir.FullName) {
        Copy-KitFile (Join-Path $dir.FullName $tpl) "$Target/.agents/skills/$($dir.Name)/$(Get-Installed $tpl)"
    }
}

Say 'Harness:'
if ($Lite) {
    Log 'skipped' "lite mode doesn't use the harness"
} else {
    Copy-KitFile (Join-Path $KitDir 'harness/README.md') "$Target/.agents/harness/README.md"
    Copy-KitFile (Join-Path $KitDir 'harness/templates/checkpoint.md') "$Target/.agents/harness/templates/checkpoint.md"
    Copy-KitFile (Join-Path $KitDir 'harness/scripts/harness.sh') "$Target/.agents/harness/scripts/harness.sh"
    Copy-KitFile (Join-Path $KitDir 'harness/scripts/harness.ps1') "$Target/.agents/harness/scripts/harness.ps1"
    Set-Executable "$Target/.agents/harness/scripts/harness.sh"

    Say 'Git ignore:'
    $gitignore = "$Target/.gitignore"
    foreach ($line in '/.agents/harness/state/', '/.agents/harness/checkpoints/') {
        $present = $false
        if (Test-Path -LiteralPath $gitignore -PathType Leaf) {
            foreach ($l in [IO.File]::ReadAllLines($gitignore)) { if ($l -ceq $line) { $present = $true; break } }
        }
        if ($present) {
            Log 'same' ".gitignore: $line"
        } else {
            if (-not $Dry) {
                $prefix = ''
                if (Test-Path -LiteralPath $gitignore -PathType Leaf) {
                    $bytes = [IO.File]::ReadAllBytes($gitignore)
                    if ($bytes.Length -gt 0 -and $bytes[$bytes.Length - 1] -ne 10) { $prefix = "`n" }
                }
                [IO.File]::AppendAllText($gitignore, "$prefix$line`n", $Utf8)
            }
            Log 'added' ".gitignore: $line"
        }
    }
}

if ($ToolList.Count -gt 0) {
    Say 'Tool bridges:'
    if (Test-Tool 'claude') {
        if (-not (New-SmallFile "$Target/CLAUDE.md" '@AGENTS.md')) {
            $hasImport = $false
            foreach ($l in [IO.File]::ReadAllLines("$Target/CLAUDE.md")) { if ($l -ceq '@AGENTS.md') { $hasImport = $true; break } }
            if (-not $hasImport) { $Manual.Add('  - Claude Code: add the line @AGENTS.md to CLAUDE.md (merge its existing rules into AGENTS.md first).') }
        }
        Copy-SkillMirror "$Target/.claude/skills"
        Copy-KitFile (Join-Path $KitDir 'enforcement/hooks/claude-git-guard.sh') "$Target/.claude/hooks/claude-git-guard.sh"
        Set-Executable "$Target/.claude/hooks/claude-git-guard.sh"
        $Manual.Add('  - Claude Code: merge the permissions and hooks blocks of enforcement/claude-code.settings.example.json into .claude/settings.json (the git guard and harness recovery only run once registered there).')
    }
    if (Test-Tool 'cursor') { Copy-SkillMirror "$Target/.cursor/skills" }
    if (Test-Tool 'copilot') {
        Copy-SkillMirror "$Target/.github/skills"
        $Manual.Add("  - GitHub Copilot: enable AGENTS.md support for chat in your editor settings if it isn't on.")
    }
    if (Test-Tool 'gemini') {
        $settings = "{`n  `"context`": {`n    `"fileName`": [`"AGENTS.md`", `"GEMINI.md`"]`n  }`n}"
        if (-not (New-SmallFile "$Target/.gemini/settings.json" $settings)) {
            $Manual.Add('  - Gemini CLI: add "context": {"fileName": ["AGENTS.md", "GEMINI.md"]} to .gemini/settings.json.')
        }
    }
    if (Test-Tool 'codex') { Log 'native' 'codex reads AGENTS.md and .agents/skills/' }
    if (Test-Tool 'opencode') { Log 'native' 'opencode reads AGENTS.md and .agents/skills/' }
    if ((Test-Tool 'claude') -or (Test-Tool 'cursor') -or (Test-Tool 'copilot')) {
        $Manual.Add('  - Skills in tool folders are copies of .agents/skills/. Edit only .agents/skills/, then re-run setup to refresh the copies (setup --check lists any that differ).')
    }
}

if ($Hook) {
    Say 'Pre-push hook:'
    Copy-KitFile (Join-Path $KitDir 'enforcement/hooks/pre-push') "$Target/.githooks/pre-push"
    $current = & git -C $Target config --get core.hooksPath 2>$null
    if ($null -eq $current) { $current = '' }
    if ($current -ne '' -and $current -ne '.githooks') {
        $Manual.Add("  - Git hooks: core.hooksPath is already '$current'. Merge .githooks/pre-push into it yourself.")
    } else {
        if (-not $Dry) {
            Set-Executable "$Target/.githooks/pre-push"
            if ($current -ne '.githooks') { & git -C $Target config core.hooksPath .githooks }
        }
        Log 'set' 'git config core.hooksPath .githooks'
    }
}

# Write the manifest: entries recorded now replace earlier ones; paths left as conflicts keep theirs.
if (-not $Dry) {
    $merged = [ordered]@{}
    foreach ($k in $OldEntries.Keys) { $merged[$k] = $OldEntries[$k] }
    foreach ($k in $NewEntries.Keys) { $merged[$k] = $NewEntries[$k] }
    $toolsField = $Tools; if ($toolsField -eq '') { $toolsField = '-' }
    $sb = New-Object System.Text.StringBuilder
    [void]$sb.Append("# Agent Kit install manifest, written by setup.sh; commit it, don't edit it.`n")
    [void]$sb.Append("# Each hash (git hash-object) is the kit version last installed at that path. setup --update`n")
    [void]$sb.Append("# replaces a file only while it still matches; files you changed are kept.`n")
    [void]$sb.Append("version $KitVersion`n")
    [void]$sb.Append("tools $toolsField`n")
    foreach ($k in $merged.Keys) { [void]$sb.Append("$($merged[$k]) $k`n") }
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $Manifest) | Out-Null
    [IO.File]::WriteAllText($Manifest, $sb.ToString(), $Utf8)
}
Say 'Manifest:'
Log 'written' "$ManifestRel (version $KitVersion)"

Say ''
Say "Done: $($script:Created) created, $($script:Updated) updated, $($script:Kept) unchanged. Nothing was committed."
if ($Conflicts.Count -gt 0) {
    Say ''
    Say 'Existing files kept. Merge each kit version, then delete it:'
    foreach ($c in $Conflicts) { Say $c }
}
if ($MirrorEdits.Count -gt 0) {
    Say ''
    Say 'Skill copies edited in a tool folder (not replaced). Move the edit into .agents/skills/, delete the copy, re-run setup:'
    foreach ($m in $MirrorEdits) { Say $m }
}
if ($Manual.Count -gt 0) {
    Say ''
    Say 'Manual steps:'
    foreach ($m in $Manual) { Say $m }
}
Say ''
Say 'Next steps:'
$null = & git -C $Target rev-parse --verify -q HEAD 2>$null
$hasCommit = ($LASTEXITCODE -eq 0)
if ($Update) {
    $since = $InstalledVersion; if ($since -eq '') { $since = 'your install' }
    Say "  1. Read CHANGELOG.md in the kit for what changed since $since."
    Say '  2. Review with git status and git diff, merge any .kit.md files, then commit yourself.'
} elseif ($Initialized -or -not $hasCommit) {
    Say '  1. Review the files, then make the first commit yourself (the harness needs at least one commit).'
    Say '  2. Start an agent session. With nothing to detect yet, the agent asks for the stack and'
    Say '     conventions when a task first needs them and records your answers in PROJECT.md.'
} else {
    Say '  1. Start an agent session and ask it to profile the project (fills PROJECT.md).'
    Say '  2. Review the changes with git status and git diff, then commit them yourself.'
}
if (-not $Hook) { Say '  3. Optional: re-run with --hook, and apply enforcement/claude-code.settings.example.json (see enforcement/README.md).' }

} finally {
    Remove-Item -LiteralPath $TmpDir -Recurse -Force -ErrorAction SilentlyContinue
}
exit 0
