'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { version } = require('../package.json');

const kitDir = fs.realpathSync(path.join(__dirname, '..'));
const manifestPath = '.agents/kit-manifest';
const backlogArchive = 'BACKLOG.OLD.md';
const backlogGuidePattern = /^## How to use this backlog\r?\n([\s\S]*?)(?=^## Active register\r?$)/m;
// Normalize line endings so updates preserve both LF and CRLF project records.
const previousBacklogGuideHashes = new Set([
  '53ed7c62183a5640ab0f780ff51275190f86ade71dc474943d837945e381892f',
  'f7a4832f3989aeb1e80c83707d573e8b0f9e913b833777ae7d787615ad753e97',
  '9bdbe786140aeae29dd95133152dec566f83d76298b756a0cbc096a377374bcd',
  '18cb89e5a2cbd3649ee14fcc9d18e34628841dc94aa845d78835f45a1dceef6e',
]);
const backlogEntryFormatPattern = /^## Active register\r?\n(?:[ \t]*\r?\n)*(<!-- Entry format:\r?\n[\s\S]*?^-->)(?=\r?$)/m;
const previousBacklogEntryFormatHashes = new Set([
  '7154b04ad8b76bc55b7b757d8a2cbdb03d69f5ef89837a6afc619612861ee1b2',
  '3cd75580e51bc21ff7f1434ed4567658c1d2076e18921e3b48e19406c349d960',
]);
const projectRecords = new Set(['BACKLOG.md', 'VIOLATIONS.md', 'PROJECT.md']);
const ignoredRecords = [`/${backlogArchive}`, '/VIOLATIONS.md'];
const ignoredHarness = ['/.agents/harness/state/', '/.agents/harness/checkpoints/'];
const retiredPaths = new Set([
  '.agents/harness/scripts/harness.sh',
  '.agents/harness/scripts/harness.ps1',
  '.githooks/pre-push',
  '.claude/hooks/claude-git-guard.sh',
  '.agents/rules/PRINCIPLES.md',
  '.agents/rules/WORKFLOW.md',
  'WORKFLOW.md',
]);
const mirrors = new Map([
  ['claude', '.claude/skills'],
  ['cursor', '.cursor/skills'],
  ['copilot', '.github/skills'],
]);
const skillTemplates = [...filesUnder(path.join(kitDir, 'skills'))].filter(file => file.endsWith('.template.md'));
const previousStandardsPaths = skillTemplates
  .filter(file => file.endsWith('/references/BEST_PRACTICES.template.md'))
  .map(file => file.replace('/references/BEST_PRACTICES.template.md', '/rules/BEST_PRACTICES.md'));
for (const folder of ['.agents/skills', ...mirrors.values()]) {
  for (const file of previousStandardsPaths) retiredPaths.add(`${folder}/${file}`);
  for (const skill of ['small-task-specialist', 'reviewer', 'backlog-manager', 'domain-rules-specialist', 'domain-driven', 'devops-specialist', 'release-manager', 'docs-specialist', 'docs-and-comments', 'frontend-specialist', 'backend-specialist', 'frontend-and-ui', 'backend-and-server', 'incremental-implementation']) {
    retiredPaths.add(`${folder}/${skill}/SKILL.md`);
    retiredPaths.add(`${folder}/${skill}/rules/BEST_PRACTICES.md`);
  }
}
const supportedTools = ['claude', 'codex', 'opencode', 'cursor', 'copilot', 'gemini'];

const usage = `Usage: agent-kit [options] [target-repo]

  target-repo    Repository root to install into (default: the current folder)

  --tools LIST   Comma-separated tools: ${supportedTools.join(', ')}, or all
  --init         Create a Git repository if needed
  --branch NAME  Initial branch for --init (default: main)
  --update       Upgrade the kit and replace its governing files
  --check        Report the installed version, local changes, and skill copy drift
  --dry-run      Preview without writing files
  -v, --version  Print the kit version
  -h, --help     Show this help`;

function parseArgs(args) {
  const options = { branch: 'main' };
  for (let index = 0; index < args.length; index++) {
    const arg = args[index];
    switch (arg) {
      case '--tools':
      case '--branch': {
        const value = args[++index];
        if (!value || value.startsWith('-')) throw new Error(`${arg} needs a value.`);
        options[arg.slice(2)] = value;
        break;
      }
      case '--init':
      case '--update':
      case '--check':
      case '--dry-run':
        options[arg.slice(2)] = true;
        break;
      case '-h':
      case '--help':
        return { help: true };
      default:
        if (arg.startsWith('-')) throw new Error(`unknown option '${arg}'.`);
        if (options.target || !arg) throw new Error('give one target repository.');
        options.target = arg;
    }
  }
  if (options.check && (options.update || options.init)) {
    throw new Error("--check can't be combined with --update or --init.");
  }
  if (options.update && options.init) {
    throw new Error("--update can't be combined with --init.");
  }
  return options;
}

function git(args) {
  const result = spawnSync('git', args, { encoding: 'utf8', windowsHide: true });
  if (result.error) throw result.error;
  if (result.status === null) throw new Error(`Git stopped while running ${args.join(' ')}.`);
  return result;
}

function stat(file) {
  return fs.lstatSync(file, { throwIfNoEntry: false });
}

function blobHash(data, algorithm = 'sha1') {
  return createHash(algorithm).update(`blob ${data.length}\0`).update(data).digest('hex');
}

function matchesHash(data, hash) {
  return !!hash && blobHash(data, hash.length === 64 ? 'sha256' : 'sha1') === hash;
}

function compareVersions(left, right) {
  const a = left.split('.');
  const b = right.split('.');
  for (let index = 0; index < 3; index++) {
    const difference = (Number(a[index]) || 0) - (Number(b[index]) || 0);
    if (difference) return difference;
  }
  return 0;
}

function *filesUnder(root, relative = '') {
  if (!stat(path.join(root, relative))?.isDirectory()) return;
  for (const name of fs.readdirSync(path.join(root, relative)).sort()) {
    const file = relative ? `${relative}/${name}` : name;
    const info = stat(path.join(root, file));
    if (info?.isDirectory()) yield* filesUnder(root, file);
    else if (info?.isFile()) yield file;
  }
}

function readManifest(data) {
  const entries = new Map();
  const fields = {};
  for (const line of (data?.toString() ?? '').split(/\r?\n/)) {
    const [key, value] = line.trim().split(/\s+/, 2);
    if (key === 'version' || key === 'tools') fields[key] = value;
    if (/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(key) &&
        value && value.split('/').every(part => part && part !== '.' && part !== '..') &&
        !/[\\:]/.test(value)) {
      entries.set(value, key);
    }
  }
  return { entries, fields };
}

function toolList(value = '') {
  if (value === 'all') return supportedTools;
  const names = value === '-' ? [] : [...new Set(value.split(',').map(name => name.trim()).filter(Boolean))];
  for (const name of names) {
    if (!supportedTools.includes(name)) throw new Error(`unknown tool '${name}'.`);
  }
  return names;
}

function log(action, detail = '') {
  console.log(`  ${action.padEnd(9)} ${detail}`.trimEnd());
}

function runSetup(args) {
  const options = parseArgs(args);
  if (options.help) {
    console.log(usage);
    return 0;
  }
  options.target ??= '.';
  if (!/^[A-Za-z0-9._/\-]+$/.test(options.branch) || options.branch.startsWith('-') ||
      git(['check-ref-format', `refs/heads/${options.branch}`]).status !== 0) {
    throw new Error(`branch name '${options.branch}' is not valid.`);
  }
  if (options.tools !== undefined) toolList(options.tools);

  let target = path.resolve(options.target);
  if (stat(target)) {
    target = fs.realpathSync(target);
    if (!stat(target).isDirectory()) throw new Error(`'${target}' is not a directory.`);
  }
  if (path.relative(kitDir, target) === '') throw new Error('target is the kit itself.');

  const repoGit = (...args) => git(['-C', target, ...args]);
  const dry = options['dry-run'];
  let ancestor = target;
  while (!stat(ancestor)) {
    const parent = path.dirname(ancestor);
    if (parent === ancestor) throw new Error(`could not access '${ancestor}'.`);
    ancestor = parent;
  }
  const inside = git(['-C', ancestor, 'rev-parse', '--is-inside-work-tree']).stdout.trim() === 'true';
  if (inside) {
    const prefix = git(['-C', ancestor, 'rev-parse', '--show-prefix']);
    if (ancestor !== target || prefix.status !== 0 || prefix.stdout.trim()) {
      throw new Error(`'${target}' is inside another Git repository. Give that repository's root.`);
    }
  }
  if (!inside && !options.init) {
    throw new Error(`'${target}' is not a Git repository. Re-run with --init to create one.`);
  }
  // Only write ordinary files inside the target. Project links and special files belong to the user.
  function targetFile(relative) {
    let file = target;
    const parts = relative.split('/');
    for (const [index, part] of parts.entries()) {
      file = path.join(file, part);
      const info = stat(file);
      if (info && !(index === parts.length - 1 ? info.isFile() : info.isDirectory())) {
        throw new Error(`'${relative}' is blocked by a link or unexpected file type at '${file}'.`);
      }
    }
    return file;
  }

  function read(relative) {
    const file = targetFile(relative);
    return stat(file) ? fs.readFileSync(file) : undefined;
  }

  function write(relative, data, previous) {
    const file = targetFile(relative);
    if (dry) return;
    const current = read(relative);
    if (previous ? !current?.equals(previous) : current) {
      throw new Error(`'${relative}' changed during setup. Re-run setup to reconcile it.`);
    }
    fs.mkdirSync(path.dirname(file), { recursive: true });
    if (!previous) {
      fs.writeFileSync(file, data, { flag: 'wx' });
      return;
    }
    const temporary = fs.mkdtempSync(path.join(path.dirname(file), '.agent-kit-'));
    const replacement = path.join(temporary, 'replacement');
    try {
      fs.writeFileSync(replacement, data, { mode: stat(file).mode & 0o777 });
      fs.renameSync(replacement, file);
    } finally {
      if (stat(replacement)) fs.unlinkSync(replacement);
      fs.rmdirSync(temporary);
    }
  }

  const oldManifest = read(manifestPath);
  const { entries, fields } = readManifest(oldManifest);
  const installed = fields.version ?? '';
  if (options.check) return checkInstall(target, read, oldManifest, installed, entries);
  if (compareVersions(installed, version) > 0) {
    throw new Error(`installed kit ${installed} is newer than this kit ${version}; refusing to downgrade.`);
  }
  if (!inside && !dry) {
    fs.mkdirSync(target, { recursive: true });
    const init = repoGit('init', '--quiet');
    if (init.status !== 0) throw new Error(init.stderr.trim() || 'git init failed.');
    const branch = repoGit('symbolic-ref', 'HEAD', `refs/heads/${options.branch}`);
    if (branch.status !== 0) throw new Error(branch.stderr.trim() || 'could not set the initial branch.');
  }

  const tools = toolList(options.tools ?? (options.update ? fields.tools : ''));
  const nextEntries = new Map([...entries].filter(([file]) => !retiredPaths.has(file)));
  const manual = [];
  let created = 0;
  let updated = 0;
  let kept = 0;

  function install(file, data) {
    const current = read(file);
    const legacyBacklog = file === 'BACKLOG.md' && current &&
      !/^<!-- agent-kit-backlog-schema: [1-9]\d* -->\r?$/m.test(current.toString().split(/^## Active register\r?$/m, 1)[0]);
    if (current?.equals(data)) {
      log('same', file);
      kept++;
    } else if (legacyBacklog || !current || !projectRecords.has(file) || (options.update && matchesHash(current, entries.get(file)))) {
      if (legacyBacklog) {
        const archive = read(backlogArchive);
        if (archive && !archive.equals(current)) {
          log('kept', `${file} (${backlogArchive} already exists)`);
          manual.push(`Move ${backlogArchive} to another name, then rerun setup to archive ${file}. Both files were kept.`);
          kept++;
          return;
        }
        if (!archive && !dry) {
          fs.writeFileSync(targetFile(backlogArchive), current, {
            flag: 'wx', mode: stat(targetFile(file)).mode & 0o777,
          });
        }
        log('archived', `${file} -> ${backlogArchive}`);
        manual.push(`Use the Backlog Management skill to review ${backlogArchive} and log recoverable entries for review in ${file}.`);
      }
      write(file, data, current);
      log(current ? 'updated' : 'created', file);
      if (current) updated++;
      else created++;
    } else {
      if (file === 'BACKLOG.md') {
        const text = current.toString();
        let updatedBacklog = text;
        const template = data.toString();
        const guide = text.match(backlogGuidePattern);
        if (!/^## Completed work\r?$/m.test(text)) {
          manual.push(`Add a Completed work section at the end of ${file} and move existing completion summaries there.`);
        }
        if (!guide?.[1].includes('<!-- agent-kit-backlog-guidance: 4 -->')) {
          const guideHash = guide && createHash('sha256').update(guide[1].replace(/\r\n/g, '\n')).digest('hex');
          if (previousBacklogGuideHashes.has(guideHash)) {
            const newline = guide[0].includes('\r\n') ? '\r\n' : '\n';
            const replacement = template.match(backlogGuidePattern)[0].replace(/\r?\n/g, newline);
            updatedBacklog = updatedBacklog.replace(backlogGuidePattern, () => replacement);
          } else {
            manual.push(`Update the How to use this backlog section in ${file} from templates/BACKLOG.template.md. Setup preserved the existing guidance and entries.`);
          }
        }
        const entryFormat = updatedBacklog.match(backlogEntryFormatPattern)?.[1];
        if (entryFormat && /(?:^|[\s(])(?:Tier:|WORKFLOW\.md\b)|\.agents\/rules\/WORKFLOW\.md/m.test(entryFormat)) {
          const normalized = entryFormat.replace(/\r\n/g, '\n');
          const formatHash = createHash('sha256').update(normalized).digest('hex');
          if (previousBacklogEntryFormatHashes.has(formatHash)) {
            const newline = entryFormat.includes('\r\n') ? '\r\n' : '\n';
            const replacement = template.match(backlogEntryFormatPattern)[1].replace(/\r?\n/g, newline);
            updatedBacklog = updatedBacklog.replace(backlogEntryFormatPattern, (section, comment) =>
              section.slice(0, -comment.length) + replacement);
          } else {
            manual.push(`Refresh the customized entry-format comment in ${file} using templates/BACKLOG.template.md. Setup preserved the comment and entries.`);
          }
        }
        if (updatedBacklog !== text) {
          write(file, Buffer.from(updatedBacklog), current);
          log('updated', `${file} (stock guidance or entry format)`);
          updated++;
          return;
        }
      }
      log('kept', `${file} (project record)`);
      kept++;
      return;
    }
    nextEntries.set(file, blobHash(data));
  }

  function create(file, contents) {
    if (read(file)) {
      log('kept', file);
      kept++;
      return false;
    }
    write(file, Buffer.from(contents));
    log('created', file);
    created++;
    return true;
  }

  const kitFile = file => fs.readFileSync(path.join(kitDir, file));
  const updateLabel = options.update ? ` (update${installed ? ` from ${installed}` : ''})` : '';
  console.log(`Installing Agent Kit ${version} into ${target}${updateLabel}${dry ? ' (dry run)' : ''}`);
  if (!inside) log('init', `new Git repository, initial branch '${options.branch}' (no commit yet)`);
  if (options.update && !oldManifest) log('note', `no ${manifestPath} yet`);

  console.log('Governing documents and project profile:');
  for (const name of ['AGENTS', 'BACKLOG', 'VIOLATIONS', 'PROJECT']) {
    const file = `${name}.md`;
    let data = kitFile(`templates/${name}.template.md`);
    if (name === 'BACKLOG') {
      data = Buffer.from(data.toString().replace('{{PACKAGE_VERSION}}', version));
    }
    install(file, data);
  }
  if (read('BEST_PRACTICES.md')) {
    manual.push("BEST_PRACTICES.md is no longer part of the kit. Move project-specific standards to the owning skill's references/BEST_PRACTICES.md.");
  }
  for (const file of retiredPaths) {
    if (read(file)) manual.push(`${file} is no longer part of the kit. Delete it.`);
  }

  const skills = new Map();
  console.log('Skills:');
  for (const template of skillTemplates) {
    const file = template.replace(/\.template\.md$/, '.md');
    const canonical = `.agents/skills/${file}`;
    const data = kitFile(`skills/${template}`);
    install(canonical, data);
    skills.set(file, data);
  }

  console.log('Harness:');
  for (const file of ['harness/README.md', 'harness/templates/checkpoint.md']) {
    install(`.agents/${file}`, kitFile(file));
  }

  // Keep agent-written records and harness state local to each working copy.
  console.log('Git ignore:');
  const ignored = read('.gitignore');
  const tracksBacklog = inside && repoGit('ls-files', '--', 'BACKLOG.md').stdout.trim() !== '';
  const existingLines = ignored?.toString().split(/\r?\n/) ?? [];
  const additions = [];
  const ignoreLines = [...ignoredHarness, ...ignoredRecords];
  if (!tracksBacklog) ignoreLines.push('/BACKLOG.md');
  for (const line of ignoreLines) {
    if (existingLines.includes(line)) {
      log('same', `.gitignore: ${line}`);
      continue;
    }
    additions.push(line);
    log('added', `.gitignore: ${line}`);
  }
  if (additions.length) {
    const separator = ignored?.length && ignored.at(-1) !== 10 ? '\n' : '';
    const append = Buffer.from(`${separator}${additions.join('\n')}\n`);
    write('.gitignore', ignored ? Buffer.concat([ignored, append]) : append, ignored);
  }
  const trackedRecords = inside ? repoGit('ls-files', '--', ...ignoredRecords.map(file => file.slice(1))).stdout.trim() : '';
  if (trackedRecords) {
    manual.push(`Git still tracks files that are now ignored. To keep them on disk and stop tracking them, run git rm --cached -- ${trackedRecords.split(/\r?\n/).join(' ')}`);
  }

  if (tools.length) console.log('Tool bridges:');
  if (tools.includes('claude') && !create('CLAUDE.md', '@AGENTS.md\n') &&
      !/^@AGENTS\.md\r?$/m.test(read('CLAUDE.md').toString())) {
    manual.push('Claude Code requires @AGENTS.md in the existing CLAUDE.md.');
  }
  for (const [tool, folder] of mirrors) {
    if (!tools.includes(tool)) continue;
    for (const [file, data] of skills) install(`${folder}/${file}`, data);
  }
  if (tools.includes('copilot')) manual.push('Enable AGENTS.md support in Copilot chat if needed.');
  if (tools.includes('gemini') &&
      !create('.gemini/settings.json', '{\n  "context": {\n    "fileName": ["AGENTS.md", "GEMINI.md"]\n  }\n}\n')) {
    manual.push('Gemini CLI requires context.fileName to include AGENTS.md in .gemini/settings.json.');
  }
  for (const tool of ['codex', 'opencode']) {
    if (tools.includes(tool)) log('native', `${tool} reads AGENTS.md and .agents/skills/`);
  }

  const manifest = [
    '# Agent Kit install manifest, written by agent-kit; commit it with the kit.',
    '# Each hash is the Git blob hash of the kit version last installed at that path.',
    `version ${version}`,
    `tools ${tools.join(',') || '-'}`,
    ...Array.from(nextEntries, ([file, hash]) => `${hash} ${file}`),
    '',
  ].join('\n');
  const manifestData = Buffer.from(manifest);
  if (!oldManifest?.equals(manifestData)) write(manifestPath, manifestData, oldManifest);
  log('manifest', `${manifestPath} (version ${version})`);

  console.log(`\nDone: ${created} created, ${updated} updated, ${kept} unchanged. Nothing was committed.`);
  if (manual.length) console.log(`\nManual steps:\n  ${manual.join('\n  ')}`);
  console.log('\nReview the changes with git status and git diff before committing.');
  if (!options.update) {
    console.log('Ask the agent to profile your project in PROJECT.md.');
  }
  return 0;
}

function checkInstall(target, read, manifest, installed, entries) {
  if (manifest) {
    console.log(`Installed kit version: ${installed || 'unknown'}. This kit: ${version}.`);
    if (installed && compareVersions(version, installed) > 0) {
      console.log('  Update available. Run agent-kit --update --dry-run to preview it.');
    }
    console.log('Kit files changed since install:');
    let changed = false;
    for (const [file, hash] of entries) {
      if (retiredPaths.has(file)) continue;
      const data = read(file);
      if (!data) {
        log('missing', file);
        changed = true;
      } else if (!projectRecords.has(file) && !matchesHash(data, hash)) {
        log('modified', file);
        changed = true;
      }
    }
    if (!changed) log('none');
  } else {
    console.log(`No ${manifestPath}. Run agent-kit --update to create it.`);
  }

  console.log('Skill copies in tool folders:');
  let drift = false;
  for (const folder of mirrors.values()) {
    for (const file of filesUnder(path.join(target, folder))) {
      if (!file.endsWith('.md') || file.endsWith('.kit.md')) continue;
      const canonical = read(`.agents/skills/${file}`);
      if (canonical && !canonical.equals(read(`${folder}/${file}`))) {
        log('drift', `${folder}/${file} differs from .agents/skills/${file}`);
        drift = true;
      }
    }
  }
  if (!drift) log('none', 'all copies match');
  return drift ? 1 : 0;
}

module.exports = { runSetup, version };
