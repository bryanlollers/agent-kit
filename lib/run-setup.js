'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { version } = require('../package.json');

const kitDir = fs.realpathSync(path.join(__dirname, '..'));
const manifestPath = '.agents/kit-manifest';
const projectRecords = new Set(['BACKLOG.md', 'VIOLATIONS.md', 'PROJECT.md']);
const ignoredRecords = ['/BACKLOG.md', '/VIOLATIONS.md'];
const ignoredHarness = ['/.agents/harness/state/', '/.agents/harness/checkpoints/'];
const retiredPaths = new Set([
  '.agents/harness/scripts/harness.sh',
  '.agents/harness/scripts/harness.ps1',
  '.githooks/pre-push',
  '.claude/hooks/claude-git-guard.sh',
  'WORKFLOW.md',
]);
const mirrors = new Map([
  ['claude', '.claude/skills'],
  ['cursor', '.cursor/skills'],
  ['copilot', '.github/skills'],
]);
const supportedTools = ['claude', 'codex', 'opencode', 'cursor', 'copilot', 'gemini'];

const usage = `Usage: agent-kit [options] [target-repo]

  target-repo    Repository root to install into (default: the current folder)

  --tools LIST   Comma-separated tools: ${supportedTools.join(', ')}, or all
  --lite         Install in lite mode and skip the harness
  --init         Create a Git repository if needed
  --branch NAME  Initial branch for --init (default: main)
  --update       Upgrade files that still match the last installed version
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
      case '--lite':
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
  if (!inside && !dry) {
    fs.mkdirSync(target, { recursive: true });
    const init = repoGit('init', '--quiet');
    if (init.status !== 0) throw new Error(init.stderr.trim() || 'git init failed.');
    const branch = repoGit('symbolic-ref', 'HEAD', `refs/heads/${options.branch}`);
    if (branch.status !== 0) throw new Error(branch.stderr.trim() || 'could not set the initial branch.');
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
  if (options.update && compareVersions(installed, version) > 0) {
    throw new Error(`installed kit ${installed} is newer than this kit ${version}; refusing to downgrade.`);
  }

  const tools = toolList(options.tools ?? (options.update ? fields.tools : ''));
  const detectedLite = !options.lite && /^\*\*Kit mode: lite\*\*\r?$/m.test(read('AGENTS.md')?.toString() ?? '');
  const lite = options.lite || detectedLite;
  const nextEntries = new Map([...entries].filter(([file]) => !retiredPaths.has(file)));
  const plannedFiles = new Map();
  const conflicts = [];
  const mirrorEdits = [];
  const manual = [];
  let created = 0;
  let updated = 0;
  let kept = 0;

  function install(file, data, mode = 'kit') {
    const current = read(file);
    if (current?.equals(data)) {
      log('same', file);
      kept++;
    } else if (!current || ((options.update || mode === 'mirror') && matchesHash(current, entries.get(file)))) {
      write(file, data, current);
      plannedFiles.set(file, data);
      log(current ? 'updated' : 'created', file);
      if (current) updated++;
      else created++;
    } else if (mode === 'record') {
      log('kept', `${file} (project record)`);
      kept++;
      return;
    } else if (mode === 'mirror') {
      log('edited', `${file} (changed in the tool folder; left as is)`);
      mirrorEdits.push(file);
      return;
    } else {
      const side = file.endsWith('.md') ? file.replace(/\.md$/, '.kit.md') : `${file}.kit`;
      const previous = read(side);
      if (!previous) write(side, data);
      log('conflict', previous ? `${file} (existing ${side} kept)` : `${file} (kit version written to ${side})`);
      conflicts.push(`${file} <- ${side}`);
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
  if (detectedLite) log('mode', 'lite (from AGENTS.md)');
  if (options.update && !oldManifest) log('note', `no ${manifestPath} yet; differing files are kept`);

  console.log('Governing documents and project profile:');
  for (const name of ['AGENTS', 'BACKLOG', 'VIOLATIONS', 'PROJECT']) {
    const file = `${name}.md`;
    let data = kitFile(`templates/${name}.template.md`);
    if (name === 'AGENTS' && lite) {
      data = Buffer.from(data.toString().replace('**Kit mode: full**', '**Kit mode: lite**'));
    }
    install(file, data, projectRecords.has(file) ? 'record' : 'kit');
  }
  if (read('BEST_PRACTICES.md')) {
    manual.push("BEST_PRACTICES.md is no longer part of the kit. Move project-specific standards to the owning skill's rules file.");
  }
  for (const file of retiredPaths) {
    if (read(file)) manual.push(`${file} is no longer part of the kit. Delete it.`);
  }
  install('.agents/rules/WORKFLOW.md', kitFile('templates/WORKFLOW.template.md'));
  install('.agents/rules/PRINCIPLES.md', kitFile('templates/PRINCIPLES.template.md'));

  const skills = new Map();
  console.log('Skills:');
  for (const template of filesUnder(path.join(kitDir, 'skills'))) {
    if (!template.endsWith('.template.md')) continue;
    const file = template.replace(/\.template\.md$/, '.md');
    const canonical = `.agents/skills/${file}`;
    install(canonical, kitFile(`skills/${template}`));
    skills.set(file, plannedFiles.get(canonical) ?? read(canonical));
  }

  console.log('Harness:');
  if (lite) {
    log('skipped', "lite mode doesn't use the harness");
  } else {
    for (const file of ['harness/README.md', 'harness/templates/checkpoint.md']) {
      install(`.agents/${file}`, kitFile(file));
    }
  }

  // The agent-written records, and in full mode the harness working records, stay local to each working copy.
  console.log('Git ignore:');
  const ignored = read('.gitignore');
  const existingLines = ignored?.toString().split(/\r?\n/) ?? [];
  const additions = [];
  for (const line of lite ? ignoredRecords : [...ignoredHarness, ...ignoredRecords]) {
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
  if (inside && repoGit('ls-files', '--', 'BACKLOG.md', 'VIOLATIONS.md').stdout.trim()) {
    manual.push('Git still tracks files that are now ignored. To stop tracking them (they stay on disk): git rm --cached BACKLOG.md VIOLATIONS.md');
  }

  if (tools.length) console.log('Tool bridges:');
  if (tools.includes('claude') && !create('CLAUDE.md', '@AGENTS.md\n') &&
      !/^@AGENTS\.md\r?$/m.test(read('CLAUDE.md').toString())) {
    manual.push('Claude Code requires @AGENTS.md in the existing CLAUDE.md.');
  }
  for (const [tool, folder] of mirrors) {
    if (!tools.includes(tool)) continue;
    for (const [file, data] of skills) install(`${folder}/${file}`, data, 'mirror');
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
  if (conflicts.length) console.log(`\nMerge kit versions where appropriate:\n  ${conflicts.join('\n  ')}`);
  if (mirrorEdits.length) {
    console.log(`\nEdited tool copies kept. Move customizations into .agents/skills/ before refreshing:\n  ${mirrorEdits.join('\n  ')}`);
  }
  if (manual.length) console.log(`\nManual steps:\n  ${manual.join('\n  ')}`);
  console.log('\nReview the changes with git status and git diff before committing.');
  if (!inside || repoGit('rev-parse', '--verify', 'HEAD').status !== 0) {
    if (!lite) console.log('The full-mode harness needs at least one commit.');
  } else if (!options.update) {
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
