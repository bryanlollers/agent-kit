'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { version } = require('../package.json');
const skillInventory = require('./install-inventory.json');
const retiredReferences = require('./retired-references.json');

const kitDir = fs.realpathSync(path.join(__dirname, '..'));
const manifestPath = '.agents/kit-manifest';
const projectRecords = ['BACKLOG.md', 'BACKLOG.OLD.md', 'VIOLATIONS.md', 'PROJECT.md'];
const skillMasterPath = '.agents/skills/skill-master/SKILL.md';
const checkpointIgnore = '/.backlog/checkpoints/';
const agentDocsIgnore = '/.agent-docs/';
const retiredPaths = new Set([
  '.agents/rules/WORKFLOW.md',
  '.agents/harness/README.md',
  '.agents/harness/templates/checkpoint.md',
  '.agents/harness/scripts/harness.sh',
  '.agents/harness/scripts/harness.ps1',
  '.githooks/pre-push',
  '.claude/hooks/claude-git-guard.sh',
  '.agents/rules/PRINCIPLES.md',
  'WORKFLOW.md',
]);
const mirrors = new Map([
  ['claude', '.claude/skills'],
  ['cursor', '.cursor/skills'],
  ['copilot', '.github/skills'],
]);
const skillFolders = ['.agents/skills', ...mirrors.values()];
const instructionFile = /(?:^|\/)(?:SKILL|AGENTS|WORKFLOW|BEST_PRACTICES)\.md$/;
const skillFiles = skillInventory.flatMap(name => [
  `${name}/SKILL.md`,
  ...fs.readdirSync(path.join(kitDir, 'skills', name, 'references'), { withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name.endsWith('.md'))
    .map(entry => `${name}/references/${entry.name}`)
    .sort(),
]);
const renamedSkills = new Map([
  ['docs-and-comments', 'documentation-and-adrs'],
  ['documentation-and-comments', 'documentation-and-adrs'],
  ['test-driven', 'test-and-prove'],
]);
const referenceReplacements = new Map([
  ['WORKFLOW.md', skillMasterPath],
  ['.agents/rules/WORKFLOW.md', skillMasterPath],
  ['.agents/rules/PRINCIPLES.md', "the owning skill's references/BEST_PRACTICES.md"],
]);
for (const folder of skillFolders) {
  for (const [skill, references] of Object.entries(retiredReferences)) {
    for (const [previous, replacement] of Object.entries(references)) {
      if (skillFiles.includes(`${skill}/references/${previous}.md`)) continue;
      const file = `${folder}/${skill}/references/${previous}.md`;
      retiredPaths.add(file);
      referenceReplacements.set(file, replacement === 'rules/WORKFLOW.md' ? skillMasterPath : `.agents/${replacement}`);
    }
  }
  for (const skill of ['small-task-specialist', 'reviewer', 'backlog-manager', 'domain-rules-specialist', 'domain-driven', 'devops-specialist', 'release-manager', 'docs-specialist', 'docs-and-comments', 'frontend-specialist', 'backend-specialist', 'frontend-and-ui', 'backend-and-server', 'incremental-implementation', 'documentation-and-comments', 'test-driven']) {
    retiredPaths.add(`${folder}/${skill}/SKILL.md`);
    retiredPaths.add(`${folder}/${skill}/rules/BEST_PRACTICES.md`);
    if (renamedSkills.has(skill)) {
      referenceReplacements.set(`${folder}/${skill}/SKILL.md`, `.agents/skills/${renamedSkills.get(skill)}/SKILL.md`);
    }
  }
  for (const skill of skillInventory) {
    const file = `${folder}/${skill}/rules/BEST_PRACTICES.md`;
    retiredPaths.add(file);
    referenceReplacements.set(file, `.agents/skills/${skill}/references/BEST_PRACTICES.md`);
  }
}
const supportedTools = ['claude', 'codex', 'opencode', 'cursor', 'copilot', 'gemini'];

const bridges = new Map([
  ['claude', ['CLAUDE.md', '@AGENTS.md\n']],
  ['gemini', ['.gemini/settings.json', '{\n  "context": {\n    "fileName": ["AGENTS.md", "GEMINI.md"]\n  }\n}\n']],
]);

const usage = `Usage: agent-kit [options] [target-repo]

  target-repo    Repository root to install into (default: the current folder)

  --tools LIST   Comma-separated tools: ${supportedTools.join(', ')}, or all
  --init         Create a Git repository if needed
  --branch NAME  Initial branch for --init (default: main)
  --update       Refresh managed instructions and selected tool copies
  --check        Report the installed version, outdated files, local changes, and skill copy drift
  --backlog      Create BACKLOG.md in the repository root to enable backlog tracking and Git-ignore its checkpoints; nothing else changes
  --dry-run      Preview without writing files
  --replace-unmanaged PATH  Approve replacement of one unmanaged or modified governing file (repeatable)
  -v, --version  Print the kit version
  -h, --help     Show this help`;

function parseArgs(args) {
  const options = { branch: 'main', replacements: new Set() };
  for (let index = 0; index < args.length; index++) {
    const arg = args[index];
    switch (arg) {
      case '--tools':
      case '--replace-unmanaged':
      case '--branch': {
        const value = args[++index];
        if (!value || value.startsWith('-')) throw new Error(`${arg} needs a value.`);
        if (arg === '--replace-unmanaged') options.replacements.add(value.replace(/\\/g, '/'));
        else options[arg.slice(2)] = value;
        if (arg === '--branch') options.branchGiven = true;
        break;
      }
      case '--init':
      case '--update':
      case '--backlog':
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
  if (options.check && (options.update || options.init || options.replacements.size)) {
    throw new Error("--check can't be combined with --update, --init or --replace-unmanaged.");
  }
  if (options.backlog && (options.update || options.init || options.check || options.tools !== undefined ||
      options.branchGiven || options.replacements.size)) {
    throw new Error("--backlog can only be combined with --dry-run and a target repository.");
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

function splitProjectRules(data) {
  const heading = /^## \d+\. Project-Specific Rules[ \t]*(?:\r?\n|$)/im.exec(data.toString('latin1'));
  const end = heading ? heading.index + heading[0].length : data.length;
  return { managed: data.subarray(0, end), rules: heading ? data.subarray(end) : undefined };
}

function matchesGoverningHash(file, data, hash, template) {
  if (matchesHash(data, hash)) return true;
  if (file !== 'AGENTS.md' || !hash) return false;

  const { managed, rules } = splitProjectRules(data);
  if (!rules) return false;
  if (matchesHash(managed, hash)) return true;

  const defaultRules = splitProjectRules(template).rules;
  if (defaultRules && matchesHash(Buffer.concat([managed, defaultRules]), hash)) return true;

  const marker = /^<!-- Add project-specific rules or references below\. -->(?:\r?\n|$)/m.exec(rules.toString('latin1'));
  return !!marker && matchesHash(data.subarray(0, managed.length + marker.index + marker[0].length), hash);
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
  const fields = new Map();
  if (!data) return { entries, installed: '', rememberedTools: [] };
  function invalid(detail) {
    throw new Error(`Invalid ${manifestPath}: ${detail}. Restore a valid manifest from Git or a backup, then retry.`);
  }
  for (const [index, raw] of data.toString().split(/\r?\n/).entries()) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const record = /^(\S+)\s+(\S+)$/.exec(line);
    if (!record) invalid(`malformed entry on line ${index + 1}`);
    const [, key, value] = record;
    if (key === 'version' || key === 'tools') {
      if (fields.has(key)) invalid(`duplicate ${key} field`);
      fields.set(key, value);
    } else {
      if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(key) ||
          !value.split('/').every(part => /^[\w.-]+$/.test(part) && !part.endsWith('.') && part.toLowerCase() !== '.git') ||
          entries.has(value)) invalid(`invalid file entry on line ${index + 1}`);
      entries.set(value, key);
    }
  }
  const installed = fields.get('version');
  if (!/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/.test(installed ?? '')) invalid('missing or invalid version');
  const selection = fields.get('tools');
  const rememberedTools = selection === '-' ? [] : selection?.split(',');
  if (!rememberedTools || rememberedTools.length !== new Set(rememberedTools).size ||
      rememberedTools.some(tool => !supportedTools.includes(tool))) invalid('missing or invalid tool selection');
  if (!entries.has('AGENTS.md')) invalid('missing AGENTS.md ownership entry');
  return { entries, installed, rememberedTools };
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

function installationPlan(tools) {
  function template(file) {
    const source = path.join(kitDir, file);
    if (!stat(source)?.isFile()) throw new Error(`Missing required installation file: ${file}. Reinstall or rebuild the Agent Kit package.`);
    return fs.readFileSync(source);
  }
  const plan = new Map();
  function add(file, data, section) {
    plan.set(file, { data, section });
  }
  add('AGENTS.md', template('templates/AGENTS.md'), 'Governing instructions');
  const skills = new Map(skillFiles.map(file => [file, template(`skills/${file}`)]));
  for (const [file, data] of skills) add(`.agents/skills/${file}`, data, 'Skills');
  for (const [tool, [file, contents]] of bridges) {
    if (tools.includes(tool)) add(file, Buffer.from(contents), 'Tool bridges');
  }
  for (const [tool, folder] of mirrors) {
    if (!tools.includes(tool)) continue;
    for (const [file, data] of skills) add(`${folder}/${file}`, data, 'Skill mirrors');
  }
  return plan;
}

function bridgeIssue(file, data) {
  if (file === 'CLAUDE.md') {
    if (!/^[ \t]*@(?:\.\/)?AGENTS\.md[ \t]*\r?$/m.test(data.toString())) return 'Add @AGENTS.md to CLAUDE.md for Claude Code.';
    return;
  }
  try {
    const settings = JSON.parse(data.toString());
    if (!settings || typeof settings !== 'object' || Array.isArray(settings)) {
      return 'Expected a JSON object in .gemini/settings.json with context.fileName including AGENTS.md.';
    }
    const names = settings.context?.fileName;
    if (names === 'AGENTS.md' || (Array.isArray(names) && names.includes('AGENTS.md'))) return;
    return 'Add AGENTS.md to context.fileName in .gemini/settings.json for Gemini CLI.';
  } catch {
    return 'Invalid JSON in .gemini/settings.json. Repair it and include AGENTS.md in context.fileName.';
  }
}

function staleProjectReferences(file, data) {
  if (!data) return [];
  const text = data.toString();
  const references = new Map();
  if (/\]\((?:\.\/)?WORKFLOW\.md(?:[#)]|$)/m.test(text)) {
    references.set('WORKFLOW.md', skillMasterPath);
  }
  const oldStandards = '.agents/skills/*/rules/BEST_PRACTICES.md';
  if (text.includes(oldStandards)) {
    references.set(oldStandards, '.agents/skills/*/references/BEST_PRACTICES.md');
  }
  for (const name of ['TASK_LIFECYCLE', 'EVIDENCE_AND_REPORTING', 'BACKLOG_INTAKE']) {
    if (new RegExp(`(?:^|[\\s\`(])${name}\\.md\\b`, 'm').test(text)) references.set(`${name}.md`, skillMasterPath);
  }
  for (const old of retiredPaths) {
    if (!old.includes('/') || references.has(old) || !text.includes(old)) continue;
    if (referenceReplacements.has(old)) {
      references.set(old, referenceReplacements.get(old));
    } else {
      references.set(old, 'the current instructions for that operation');
    }
  }
  return [...references].map(([old, replacement]) =>
    `${file} still references ${old}. Update that reference to ${replacement} before removing the retired files. The record was preserved.`);
}

function isPreservedState(file) {
  return projectRecords.includes(file) || file.startsWith('.agents/harness/state/') ||
    file.startsWith('.agents/harness/checkpoints/');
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
  if (!inside && options.backlog) {
    throw new Error(`'${target}' is not a Git repository. Install Agent Kit before enabling backlog tracking.`);
  }
  if (!inside && !options.init) {
    throw new Error(`'${target}' is not a Git repository. Re-run with --init to create one.`);
  }
  // Only write ordinary files inside the target. Project links and special files belong to the user.
  function targetFile(relative, { optional = false, directory = false } = {}) {
    let file = target;
    const parts = relative.split('/');
    for (const [index, part] of parts.entries()) {
      file = path.join(file, part);
      const info = stat(file);
      if (info && !(index === parts.length - 1 && !directory ? info.isFile() : info.isDirectory())) {
        if (optional) return;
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

  if (options.backlog) return initializeBacklog(target, read, write, dry);

  const oldManifest = read(manifestPath);
  const { entries, installed, rememberedTools } = readManifest(oldManifest);
  const tools = options.check || options.tools === undefined ? rememberedTools : toolList(options.tools);
  const plan = installationPlan(tools);
  const obsolete = new Set(retiredPaths);
  for (const folder of mirrors.values()) {
    for (const skillFile of skillFiles) {
      const file = `${folder}/${skillFile}`;
      if (!plan.has(file)) obsolete.add(file);
    }
  }
  // Legacy Backlog Management instructions outside the current skill files are obsolete.
  for (const folder of skillFolders) {
    const backlogSkill = `${folder}/backlog-management`;
    const directory = targetFile(backlogSkill, { optional: true, directory: true });
    for (const file of directory ? filesUnder(directory) : []) {
      if (instructionFile.test(file) && !skillFiles.includes(`backlog-management/${file}`)) {
        obsolete.add(`${backlogSkill}/${file}`);
      }
    }
  }
  const obsoletePresent = new Map();
  for (const file of obsolete) {
    const location = targetFile(file, { optional: true });
    if (!location) obsoletePresent.set(file, { reason: 'link or unexpected file type' });
    else if (stat(location)) obsoletePresent.set(file, { data: read(file) });
  }
  if (options.check) return checkInstall(target, read, repoGit, installed, entries, plan, obsolete, obsoletePresent);
  if (compareVersions(installed, version) > 0) {
    throw new Error(`installed kit ${installed} is newer than this kit ${version}; refusing to downgrade.`);
  }

  const governing = file => plan.get(file)?.section !== 'Tool bridges';
  for (const file of options.replacements) {
    if (!plan.has(file) || !governing(file)) {
      throw new Error(`--replace-unmanaged must name a governing file in the installation plan: ${file}`);
    }
  }

  // Resolve predictable path and ownership conflicts before creating the repository or writing files.
  const existing = new Map();
  const conflicts = [];
  const bridgeIssues = [];
  for (const [file, { data, section }] of plan) {
    const current = read(file);
    existing.set(file, current);
    if (file === 'AGENTS.md' && current) {
      const { rules } = splitProjectRules(current);
      if (rules) plan.get(file).data = Buffer.concat([splitProjectRules(data).managed, rules]);
    }
    if (current && section === 'Tool bridges') {
      const issue = bridgeIssue(file, current);
      if (issue) bridgeIssues.push(issue);
    }
    if (governing(file) && current && !current.equals(plan.get(file).data) &&
        !matchesGoverningHash(file, current, entries.get(file), data) &&
        !options.replacements.has(file)) {
      conflicts.push(`  ${file}: ${entries.has(file) ? 'modified kit-managed' : 'unmanaged'} governing file. Move it aside or explicitly approve with --replace-unmanaged ${file}.`);
    }
  }
  if (conflicts.length || bridgeIssues.length) {
    throw new Error(`Installation preflight failed. No files were written.\n${[...conflicts, ...bridgeIssues].join('\n')}`);
  }
  const ignoreEntries = read('BACKLOG.md') ? [checkpointIgnore, agentDocsIgnore] : [agentDocsIgnore];
  const ignoreUpdate = planIgnoreUpdate(read('.gitignore'), ignoreEntries);
  const gitChanges = new Set();
  if (inside && obsoletePresent.size) {
    for (const args of [[], ['--cached']]) {
      const result = repoGit('diff', ...args, '--no-renames', '--name-only', '-z', '--');
      if (result.status !== 0) throw new Error('Could not verify local Git changes before retiring obsolete instructions.');
      for (const changed of result.stdout.split('\0')) gitChanges.add(changed);
    }
  }
  const retirement = new Map();
  const manual = [];
  let retirementBlocked = false;
  for (const [file, { data, reason }] of obsoletePresent) {
    const hash = entries.get(file);
    if (!reason && data && matchesHash(data, hash) && !gitChanges.has(file)) {
      retirement.set(file, data);
    } else {
      const detail = reason ?? (!hash ? 'unmanaged' : 'locally modified or staged');
      manual.push(`${file} is obsolete and was preserved (${detail}). Move it outside active instruction paths after reviewing it, then rerun setup.`);
      retirementBlocked = true;
    }
  }

  if (!inside && !dry) {
    fs.mkdirSync(target, { recursive: true });
    const init = repoGit('init', '--quiet');
    if (init.status !== 0) throw new Error(init.stderr.trim() || 'git init failed.');
    const branch = repoGit('symbolic-ref', 'HEAD', `refs/heads/${options.branch}`);
    if (branch.status !== 0) throw new Error(branch.stderr.trim() || 'could not set the initial branch.');
  }

  const nextEntries = new Map([...entries].filter(([file]) =>
    !isPreservedState(file) && (!obsolete.has(file) || (obsoletePresent.has(file) && !retirement.has(file)))));
  let created = 0;
  let updated = 0;
  let kept = 0;

  const updateLabel = options.update ? ` (update${installed ? ` from ${installed}` : ''})` : '';
  console.log(`Installing Agent Kit ${version} into ${target}${updateLabel}${dry ? ' (dry run)' : ''}`);
  if (!inside) log('init', `new Git repository, initial branch '${options.branch}' (no commit yet)`);
  if (options.update && !oldManifest) log('note', `no ${manifestPath} yet`);

  applyIgnoreUpdate(write, ignoreUpdate, dry);

  let previousSection;
  for (const [file, { data, section }] of plan) {
    if (section !== previousSection) console.log(`${section}:`);
    previousSection = section;
    const current = existing.get(file);
    if (current && (section === 'Tool bridges' || current.equals(data))) {
      log(section === 'Tool bridges' ? 'kept' : 'same', file);
      kept++;
    } else {
      write(file, data, current);
      log(current ? 'updated' : 'created', file);
      if (current) updated++;
      else created++;
    }
    if (section !== 'Tool bridges') {
      nextEntries.set(file, blobHash(file === 'AGENTS.md' ? splitProjectRules(data).managed : data));
    }
  }

  if (retirement.size) console.log('Obsolete instructions:');
  for (const [file, previous] of retirement) {
    if (!dry) {
      if (!read(file)?.equals(previous)) {
        throw new Error(`'${file}' changed during setup. Re-run setup to reconcile it.`);
      }
      fs.unlinkSync(targetFile(file));
    }
    log(dry ? 'retire' : 'retired', file);
  }
  for (const file of projectRecords) {
    const location = targetFile(file, { optional: true });
    if (location) manual.push(...staleProjectReferences(file, read(file)));
  }

  if (tools.includes('copilot')) manual.push('Enable AGENTS.md support in Copilot chat if needed.');
  for (const tool of ['codex', 'opencode']) {
    if (tools.includes(tool)) log('native', `${tool} reads AGENTS.md and .agents/skills/`);
  }

  const manifest = [
    '# Agent Kit install manifest, written by agent-kit; commit it with the kit.',
    '# Hashes cover kit-managed content. AGENTS.md excludes the body of Project-Specific Rules.',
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
  return retirementBlocked ? 1 : 0;
}

// Create only BACKLOG.md in the repository root and Git-ignore its checkpoints. An existing backlog is never changed.
function initializeBacklog(target, read, write, dry) {
  const file = 'BACKLOG.md';
  const source = path.join(kitDir, 'templates', file);
  if (!stat(source)?.isFile()) throw new Error(`Missing required installation file: templates/${file}. Reinstall or rebuild the Agent Kit package.`);
  const existing = read(file);
  const template = existing ? undefined : fs.readFileSync(source);
  const ignoreUpdate = planIgnoreUpdate(read('.gitignore'), [checkpointIgnore]);
  applyIgnoreUpdate(write, ignoreUpdate, dry);
  if (existing) {
    console.log(`${file} already exists in ${target}. It was preserved unchanged.`);
  } else {
    write(file, template);
    console.log(`${dry ? 'Would create' : 'Created'} ${file} in ${target}${dry ? ' (dry run)' : ''}. Backlog tracking is enabled.`);
  }
  console.log('Nothing was committed.');
  return 0;
}

function missingIgnoreEntries(data, entries) {
  const existing = new Set(data?.toString().split(/\r?\n/));
  return entries.filter(entry => !existing.has(entry));
}

function planIgnoreUpdate(previous, entries) {
  const missing = missingIgnoreEntries(previous, entries);
  if (!missing.length) return { previous, entries, missing };
  const separator = previous?.length && previous.at(-1) !== 10 ? '\n' : '';
  const append = Buffer.from(`${separator}${missing.join('\n')}\n`);
  const data = previous ? Buffer.concat([previous, append]) : append;
  return { previous, entries, missing, data };
}

function applyIgnoreUpdate(write, { previous, entries, missing, data }, dry) {
  if (data) write('.gitignore', data, previous);
  console.log('Git ignore entries:');
  const action = dry ? 'add' : 'added';
  for (const entry of entries) {
    log(missing.includes(entry) ? action : 'same', `.gitignore: ${entry}`);
  }
}

function checkLocalStateIgnores(read, repoGit) {
  const rules = [[agentDocsIgnore, '.agent-docs/PROJECT.md', '--update']];
  if (read('BACKLOG.md')) rules.push([checkpointIgnore, '.backlog/checkpoints/', '--backlog']);
  const ignored = read('.gitignore');
  const missing = missingIgnoreEntries(ignored, rules.map(([entry]) => entry));
  let failed = false;
  for (const [entry, localPath, repair] of rules) {
    if (missing.includes(entry)) {
      log('missing', `.gitignore: ${entry}. Run agent-kit ${repair} --dry-run to preview the repair.`);
      failed = true;
    } else {
      const result = repoGit('check-ignore', '--quiet', '--no-index', '--', localPath);
      if (result.status > 1) throw new Error(result.stderr.trim() || `Could not check Git ignore rules for ${localPath}.`);
      if (result.status === 1) {
        log('unignored', `${localPath} is not ignored by Git. Review the applicable ignore rules.`);
        failed = true;
      }
    }

    const indexed = repoGit('ls-files', '--cached', '-z', '--', localPath);
    if (indexed.status !== 0) throw new Error(indexed.stderr.trim() || `Could not check tracked files at ${localPath}.`);
    if (indexed.stdout) {
      log('tracked', `${localPath} has tracked content. Review the Git index; ignore rules do not apply to tracked files.`);
      failed = true;
    }
  }
  return failed;
}

function checkInstall(target, read, repoGit, installed, entries, plan, obsolete, obsoletePresent) {
  if (!installed) {
    console.log(`No ${manifestPath}. Run agent-kit --update to create it.`);
    return 1;
  }
  console.log(`Installed kit version: ${installed}. This kit: ${version}.`);
  const current = installed === version;
  if (compareVersions(version, installed) > 0) {
    console.log('  Update available. Run agent-kit --update --dry-run to preview it.');
  }

  const tracked = [...entries.keys()].filter(file => !isPreservedState(file) && (!current || !obsolete.has(file)));
  const required = new Set(['AGENTS.md', ...tracked]);
  for (const [file, { section }] of plan) {
    if (current || section === 'Tool bridges') required.add(file);
  }
  const observed = new Map();
  let failed = false;
  console.log('Required files and installed hashes:');
  if (current) {
    for (const file of obsoletePresent.keys()) {
      log('obsolete', `${file} is still present. Run agent-kit --update or review and move it outside active instruction paths.`);
      failed = true;
    }
  }
  for (const file of required) {
    const data = read(file);
    observed.set(file, data);
    const hash = entries.get(file);
    const planned = plan.get(file);
    if (!data) {
      log('missing', file);
      failed = true;
    } else if (planned?.section === 'Tool bridges') {
      const issue = bridgeIssue(file, data);
      if (issue) {
        log('manual', issue);
        failed = true;
      }
    } else if (!matchesGoverningHash(file, data, hash, planned?.data)) {
      log(hash ? 'modified' : 'untracked', file);
      failed = true;
    } else if (current && planned && !(file === 'AGENTS.md'
      ? splitProjectRules(data).managed.equals(splitProjectRules(planned.data).managed)
      : data.equals(planned.data))) {
      log('outdated', `${file} differs from this kit. Run agent-kit --update --dry-run to preview the update.`);
      failed = true;
    }
  }
  if (!failed) log('none');

  console.log('Skill copies in tool folders:');
  for (const folder of mirrors.values()) {
    for (const file of required) {
      if (!file.startsWith(`${folder}/`)) continue;
      const copy = observed.get(file);
      const canonicalFile = `.agents/skills/${file.slice(folder.length + 1)}`;
      const canonical = observed.has(canonicalFile) ? observed.get(canonicalFile) : read(canonicalFile);
      if (copy && (!canonical || !copy.equals(canonical))) {
        log('drift', `${file} differs from ${canonicalFile}`);
        failed = true;
      }
    }
  }
  if (current) {
    for (const folder of skillFolders) {
      for (const relative of filesUnder(path.join(target, folder))) {
        const file = `${folder}/${relative}`;
        if (required.has(file) || obsolete.has(file) ||
            !skillInventory.includes(relative.split('/')[0]) ||
            !instructionFile.test(relative)) continue;
        log('unexpected', `${file} is an unmanaged instruction in a kit skill directory`);
        failed = true;
      }
    }
  }
  if (!failed) log('none', 'all copies match');
  if (current && checkLocalStateIgnores(read, repoGit)) failed = true;
  return failed ? 1 : 0;
}

module.exports = { runSetup, version };
