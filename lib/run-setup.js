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
const backlogArchive = 'BACKLOG.OLD.md';
const backlogGuidePattern = /^## How to use this backlog\r?\n([\s\S]*?)(?=^## Active register\r?$)/m;
// Normalize line endings so updates preserve both LF and CRLF project records.
const previousBacklogGuideHashes = new Set([
  '45d02cfe82ed7ca492efe1b1ea757f0aa25f72be57bc94deb0c45a580a740710',
  'a12a20e41853da728ea5e284b6abe1b08c51d3d3186c42e5ee2a3eddc18935c9',
  '53ed7c62183a5640ab0f780ff51275190f86ade71dc474943d837945e381892f',
  'f7a4832f3989aeb1e80c83707d573e8b0f9e913b833777ae7d787615ad753e97',
  '9bdbe786140aeae29dd95133152dec566f83d76298b756a0cbc096a377374bcd',
  '18cb89e5a2cbd3649ee14fcc9d18e34628841dc94aa845d78835f45a1dceef6e',
]);
const backlogEntryFormatPattern = /^## Active register\r?\n(?:[ \t]*\r?\n)*(<!-- Entry format:\r?\n[\s\S]*?^-->)(?=\r?$)/m;
const previousBacklogEntryFormatHashes = new Set([
  '91b8dedd8cd05a18e34482f7c148b2b20b4eced6b08fd00e2be55c9df1a56f85',
  'd1d82e8935b055d5e99431cb355d53b3f4a172c28345d963cceabd8c6177c4fc',
  'c2c96e278a29efa51df5b3672b0c28943390281be7cc8629b59536082030d559',
  '7154b04ad8b76bc55b7b757d8a2cbdb03d69f5ef89837a6afc619612861ee1b2',
  '3cd75580e51bc21ff7f1434ed4567658c1d2076e18921e3b48e19406c349d960',
]);
const projectRecords = new Set(['BACKLOG.md', 'VIOLATIONS.md', 'PROJECT.md']);
const rootFiles = ['AGENTS.md', ...projectRecords];
const workflowPath = '.agents/rules/WORKFLOW.md';
const harnessFiles = ['harness/README.md', 'harness/templates/checkpoint.md'];
const ignoredRecords = [`/${backlogArchive}`, '/VIOLATIONS.md'];
const ignoredHarness = ['/.agents/harness/state/', '/.agents/harness/checkpoints/'];
const retiredPaths = new Set([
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
const skillFiles = skillInventory.flatMap(name => [
  `${name}/SKILL.md`,
  `${name}/rules/BEST_PRACTICES.md`,
]);
const referenceReplacements = new Map([
  ['WORKFLOW.md', workflowPath],
  ['.agents/rules/PRINCIPLES.md', "the owning skill's rules/BEST_PRACTICES.md"],
]);
for (const folder of ['.agents/skills', ...mirrors.values()]) {
  for (const [skill, references] of Object.entries(retiredReferences)) {
    for (const [previous, replacement] of Object.entries(references)) {
      const file = `${folder}/${skill}/references/${previous}.md`;
      retiredPaths.add(file);
      referenceReplacements.set(file, `.agents/${replacement}`);
    }
  }
  for (const skill of ['small-task-specialist', 'reviewer', 'backlog-manager', 'domain-rules-specialist', 'domain-driven', 'devops-specialist', 'release-manager', 'docs-specialist', 'docs-and-comments', 'frontend-specialist', 'backend-specialist', 'frontend-and-ui', 'backend-and-server', 'incremental-implementation']) {
    retiredPaths.add(`${folder}/${skill}/SKILL.md`);
    retiredPaths.add(`${folder}/${skill}/rules/BEST_PRACTICES.md`);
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
  --update       Upgrade the kit and replace its governing files
  --check        Report the installed version, local changes, and skill copy drift
  --dry-run      Preview without writing files
  --replace-unmanaged PATH  Approve replacement of one unmanaged governing file (repeatable)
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
  if (options.check && (options.update || options.init || options.replacements.size)) {
    throw new Error("--check can't be combined with --update, --init or --replace-unmanaged.");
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

function hasBacklogSchema(data) {
  return /^<!-- agent-kit-backlog-schema: [1-9]\d* -->\r?$/m.test(data.toString().split(/^## Active register\r?$/m, 1)[0]);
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
  for (const file of rootFiles) {
    let data = template(`templates/${file.replace(/\.md$/, '.template.md')}`);
    if (file === 'BACKLOG.md') data = Buffer.from(data.toString().replace('{{PACKAGE_VERSION}}', version));
    add(file, data, 'Governing documents and project profile');
  }
  add(workflowPath, template('templates/WORKFLOW.template.md'), 'Shared rules');
  const skills = new Map(skillFiles.map(file => [file, template(`skills/${file.replace(/\.md$/, '.template.md')}`)]));
  for (const [file, data] of skills) add(`.agents/skills/${file}`, data, 'Skills');
  for (const file of harnessFiles) add(`.agents/${file}`, template(file), 'Harness');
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
    references.set('WORKFLOW.md', workflowPath);
  }
  const oldStandards = '.agents/skills/*/references/BEST_PRACTICES.md';
  if (text.includes(oldStandards)) {
    references.set(oldStandards, '.agents/skills/*/rules/BEST_PRACTICES.md');
  }
  for (const name of ['TASK_LIFECYCLE', 'EVIDENCE_AND_REPORTING', 'BACKLOG_INTAKE']) {
    if (new RegExp(`(?:^|[\\s\`(])${name}\\.md\\b`, 'm').test(text)) references.set(`${name}.md`, workflowPath);
  }
  for (const old of retiredPaths) {
    if (!old.includes('/') || references.has(old) || !text.includes(old)) continue;
    if (old.endsWith('/docs-and-comments/SKILL.md')) {
      references.set(old, '.agents/skills/documentation-and-comments/SKILL.md');
    } else if (referenceReplacements.has(old)) {
      references.set(old, referenceReplacements.get(old));
    } else {
      references.set(old, 'the current instructions for that operation');
    }
  }
  return [...references].map(([old, replacement]) =>
    `${file} still references ${old}. Update that reference to ${replacement} before removing the retired files. The record was preserved.`);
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

  const projectResults = new Map();
  function write(relative, data, previous) {
    if (projectRecords.has(relative)) projectResults.set(relative, data);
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
  const { entries, installed, rememberedTools } = readManifest(oldManifest);
  const tools = options.check || options.tools === undefined ? rememberedTools : toolList(options.tools);
  const plan = installationPlan(tools);
  if (options.check) return checkInstall(target, read, installed, entries, plan);
  if (compareVersions(installed, version) > 0) {
    throw new Error(`installed kit ${installed} is newer than this kit ${version}; refusing to downgrade.`);
  }

  const governing = file => !projectRecords.has(file) && plan.get(file)?.section !== 'Tool bridges';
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
    if (current && section === 'Tool bridges') {
      const issue = bridgeIssue(file, current);
      if (issue) bridgeIssues.push(issue);
    }
    if (governing(file) && current && !current.equals(data) && !entries.has(file) && !options.replacements.has(file)) {
      conflicts.push(file);
    }
  }
  if (conflicts.length || bridgeIssues.length) {
    const choices = conflicts.map(file => `  ${file}: unmanaged governing file. Move it aside or explicitly approve with --replace-unmanaged ${file}.`);
    throw new Error(`Installation preflight failed. No files were written.\n${[...choices, ...bridgeIssues].join('\n')}`);
  }
  const ignored = read('.gitignore');
  const retired = [...retiredPaths].filter(file => read(file));
  const oldBestPractices = read('BEST_PRACTICES.md');
  if (existing.get('BACKLOG.md') && !hasBacklogSchema(existing.get('BACKLOG.md'))) read(backlogArchive);

  if (!inside && !dry) {
    fs.mkdirSync(target, { recursive: true });
    const init = repoGit('init', '--quiet');
    if (init.status !== 0) throw new Error(init.stderr.trim() || 'git init failed.');
    const branch = repoGit('symbolic-ref', 'HEAD', `refs/heads/${options.branch}`);
    if (branch.status !== 0) throw new Error(branch.stderr.trim() || 'could not set the initial branch.');
  }

  const nextEntries = new Map([...entries].filter(([file]) => !retiredPaths.has(file)));
  const manual = [];
  let created = 0;
  let updated = 0;
  let kept = 0;

  function install(file, data) {
    const current = existing.get(file);
    const legacyBacklog = file === 'BACKLOG.md' && current && !hasBacklogSchema(current);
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
        const stockGuide = template.match(backlogGuidePattern);
        const normalizedGuide = guide?.[1].replace(/\r\n/g, '\n');
        if (normalizedGuide !== stockGuide[1].replace(/\r\n/g, '\n')) {
          const guideHash = normalizedGuide && createHash('sha256').update(normalizedGuide).digest('hex');
          if (previousBacklogGuideHashes.has(guideHash)) {
            const newline = guide[0].includes('\r\n') ? '\r\n' : '\n';
            const replacement = stockGuide[0].replace(/\r?\n/g, newline);
            updatedBacklog = updatedBacklog.replace(backlogGuidePattern, () => replacement);
          } else {
            manual.push(`Update the How to use this backlog section in ${file} from templates/BACKLOG.template.md. Setup preserved the existing guidance and entries.`);
          }
        }
        const entryFormat = updatedBacklog.match(backlogEntryFormatPattern)?.[1];
        const stockFormat = template.match(backlogEntryFormatPattern)[1];
        const normalizedFormat = entryFormat?.replace(/\r\n/g, '\n');
        if (normalizedFormat && normalizedFormat !== stockFormat.replace(/\r\n/g, '\n')) {
          const formatHash = createHash('sha256').update(normalizedFormat).digest('hex');
          if (previousBacklogEntryFormatHashes.has(formatHash)) {
            const newline = entryFormat.includes('\r\n') ? '\r\n' : '\n';
            const replacement = stockFormat.replace(/\r?\n/g, newline);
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

  const updateLabel = options.update ? ` (update${installed ? ` from ${installed}` : ''})` : '';
  console.log(`Installing Agent Kit ${version} into ${target}${updateLabel}${dry ? ' (dry run)' : ''}`);
  if (!inside) log('init', `new Git repository, initial branch '${options.branch}' (no commit yet)`);
  if (options.update && !oldManifest) log('note', `no ${manifestPath} yet`);

  let previousSection;
  for (const [file, { data, section }] of plan) {
    if (section !== previousSection) console.log(`${section}:`);
    previousSection = section;
    if (section === 'Tool bridges' && existing.get(file)) {
      log('kept', file);
      kept++;
    } else if (section === 'Tool bridges') {
      write(file, data);
      log('created', file);
      created++;
    } else {
      install(file, data);
    }
  }
  for (const file of projectRecords) {
    manual.push(...staleProjectReferences(file, projectResults.get(file) ?? existing.get(file)));
  }
  if (oldBestPractices) {
    manual.push("BEST_PRACTICES.md is no longer part of the kit. Move project-specific standards to the owning skill's rules/BEST_PRACTICES.md.");
  }
  for (const file of retired) {
    const replacement = referenceReplacements.get(file);
    const destination = replacement ? ` Its Kit guidance now lives in ${replacement}.` : '';
    manual.push(`${file} is no longer part of the kit.${destination} Review any project-specific guidance and references before removing it.`);
  }

  // Keep agent-written records and harness state local to each working copy.
  console.log('Git ignore:');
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

  if (tools.includes('copilot')) manual.push('Enable AGENTS.md support in Copilot chat if needed.');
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

function checkInstall(target, read, installed, entries, plan) {
  if (!installed) {
    console.log(`No ${manifestPath}. Run agent-kit --update to create it.`);
    return 1;
  }
  console.log(`Installed kit version: ${installed}. This kit: ${version}.`);
  const current = installed === version;
  if (compareVersions(version, installed) > 0) {
    console.log('  Update available. Run agent-kit --update --dry-run to preview it.');
  }

  const tracked = [...entries.keys()].filter(file => !current || !retiredPaths.has(file));
  const required = new Set([...rootFiles, ...tracked]);
  for (const [file, { section }] of plan) {
    if (current || section === 'Tool bridges') required.add(file);
  }
  const observed = new Map();
  let failed = false;
  console.log('Required files and installed hashes:');
  for (const file of current ? entries.keys() : []) {
    if (!referenceReplacements.has(file) || !retiredPaths.has(file)) continue;
    log('retired', `${file} is still managed. Run agent-kit --update to reconcile the layout.`);
    failed = true;
  }
  for (const file of required) {
    const data = read(file);
    observed.set(file, data);
    const hash = entries.get(file);
    const bridge = plan.get(file)?.section === 'Tool bridges';
    if (!data) {
      log('missing', file);
      failed = true;
    } else if (bridge) {
      const issue = bridgeIssue(file, data);
      if (issue) {
        log('manual', issue);
        failed = true;
      }
    } else if (!projectRecords.has(file) && (!hash || !matchesHash(data, hash))) {
      log(hash ? 'modified' : 'untracked', file);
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
    for (const folder of ['.agents/skills', ...mirrors.values()]) {
      for (const relative of filesUnder(path.join(target, folder))) {
        const file = `${folder}/${relative}`;
        if (required.has(file) || retiredPaths.has(file) ||
            !skillInventory.includes(relative.split('/')[0]) ||
            !/(?:^|\/)(?:SKILL|AGENTS|WORKFLOW|BEST_PRACTICES)\.md$/.test(relative)) continue;
        log('unexpected', `${file} is an unmanaged instruction in a kit skill directory`);
        failed = true;
      }
    }
  }
  if (!failed) log('none', 'all copies match');
  return failed ? 1 : 0;
}

module.exports = { runSetup, version };
