'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');

const root = path.resolve(__dirname, '..');
const manifestPath = '.agents/kit-manifest';
const workflow = '.agents/rules/WORKFLOW.md';
const standards = 'skill-master/rules/BEST_PRACTICES.md';
const integrations = {
  codex: null, opencode: null, claude: '.claude/skills', cursor: '.cursor/skills',
  copilot: '.github/skills', gemini: null,
};

function fixture(t) {
  const parent = fs.realpathSync(os.tmpdir());
  const directory = fs.mkdtempSync(path.join(parent, 'agent-kit-test-'));
  t.after(() => {
    assert.equal(path.dirname(fs.realpathSync(directory)), parent);
    fs.rmSync(directory, { recursive: true, force: true });
  });
  return directory;
}

function setup(target, args = [], source = root) {
  return spawnSync(process.execPath, [path.join(source, 'bin/agent-kit.js'), ...args, target], { encoding: 'utf8' });
}

function pass(result) {
  assert.equal(result.status, 0, result.stderr || result.stdout);
  return result.stdout;
}

function read(target, file) {
  return fs.readFileSync(path.join(target, file), 'utf8');
}

function write(target, file, contents) {
  const destination = path.join(target, file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, contents);
}

function filesUnder(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(file) : [file];
  });
}

function snapshot(target) {
  return filesUnder(target).sort().map(file => [path.relative(target, file), fs.readFileSync(file).toString('base64')]);
}

test('preflight preserves unmanaged instructions and requires an exact replacement choice', t => {
  const target = path.join(fixture(t), 'project');
  const skill = '.agents/skills/skill-master/SKILL.md';
  write(target, 'AGENTS.md', 'Own policy');
  write(target, skill, 'Own skill');
  const before = snapshot(target);
  for (const args of [
    ['--init'],
    ['--init', '--dry-run'],
    ['--init', '--replace-unmanaged', 'AGENTS.md'],
  ]) {
    const result = setup(target, args);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /--replace-unmanaged \.agents\/skills\/skill-master\/SKILL\.md/);
    assert.deepEqual(snapshot(target), before);
    assert.equal(fs.existsSync(path.join(target, '.git')), false);
  }
  pass(setup(target, ['--init', '--replace-unmanaged', 'AGENTS.md', '--replace-unmanaged', skill]));
  assert.equal(read(target, 'AGENTS.md'), read(root, 'templates/AGENTS.template.md'));
  assert.equal(read(target, skill), read(root, 'skills/skill-master/SKILL.template.md'));
  write(target, 'AGENTS.md', 'Local edit to kit-managed policy');
  pass(setup(target, ['--update']));
  assert.equal(read(target, 'AGENTS.md'), read(root, 'templates/AGENTS.template.md'));
});

test('missing packaged shared workflow fails preflight without creating the target', t => {
  const directory = fixture(t);
  const source = path.join(directory, 'package');
  fs.mkdirSync(source);
  for (const folder of ['bin', 'lib', 'templates', 'skills', 'harness']) {
    fs.cpSync(path.join(root, folder), path.join(source, folder), { recursive: true });
  }
  fs.copyFileSync(path.join(root, 'package.json'), path.join(source, 'package.json'));
  fs.unlinkSync(path.join(source, 'templates/WORKFLOW.template.md'));
  const target = path.join(directory, 'project');
  const result = setup(target, ['--init', '--tools', 'all'], source);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Missing required installation file: templates\/WORKFLOW\.template\.md/);
  assert.equal(fs.existsSync(target), false);
});

test('late path collision fails before any project writes and can be retried', t => {
  const target = path.join(fixture(t), 'project');
  write(target, '.github/skills', 'Existing file');
  const before = snapshot(target);
  const result = setup(target, ['--init', '--tools', 'all']);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /blocked by a link or unexpected file type/);
  assert.deepEqual(snapshot(target), before);
  assert.equal(fs.existsSync(path.join(target, '.git')), false);
  fs.unlinkSync(path.join(target, '.github/skills'));
  pass(setup(target, ['--init', '--tools', 'all']));
  pass(setup(target, ['--check']));
});

test('health check detects missing canonical and mirror files, missing mirror directory and drift', t => {
  const target = path.join(fixture(t), 'project');
  pass(setup(target, ['--init', '--tools', 'claude']));
  const paths = [workflow, '.agents/skills/' + standards, '.claude/skills/' + standards];
  for (const file of paths) {
    fs.unlinkSync(path.join(target, file));
    const result = setup(target, ['--check']);
    assert.equal(result.status, 1);
    assert.ok(result.stdout.includes('missing   ' + file));
    assert.doesNotMatch(result.stdout, /all copies match/);
    pass(setup(target, ['--update']));
  }
  const mirror = path.join(target, '.claude/skills');
  const saved = path.join(target, 'saved-mirror');
  assert.ok(path.resolve(saved).startsWith(path.resolve(target) + path.sep));
  fs.renameSync(mirror, saved);
  const missing = setup(target, ['--check']);
  assert.equal(missing.status, 1);
  assert.match(missing.stdout, /missing\s+\.claude\/skills\/skill-master\/SKILL\.md/);
  fs.renameSync(saved, mirror);
  write(target, paths[2], 'Mirror drift');
  const drift = setup(target, ['--check']);
  assert.equal(drift.status, 1);
  assert.match(drift.stdout, /drift\s+\.claude\/skills\//);
});

test('health check distinguishes unexpected kit instructions from retained retired files and custom skills', t => {
  const target = path.join(fixture(t), 'project');
  pass(setup(target, ['--init', '--tools', 'claude']));
  write(target, '.agents/skills/skill-master/references/TASK_LIFECYCLE.md', 'Retired and preserved');
  write(target, '.claude/skills/custom-skill/SKILL.md', 'Unmanaged unrelated skill');
  pass(setup(target, ['--check']));
  write(target, '.claude/skills/skill-master/AGENTS.md', 'Unexpected active instruction');
  const result = setup(target, ['--check']);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /unexpected\s+\.claude\/skills\/skill-master\/AGENTS\.md/);
});

test('malformed manifest and invalid metadata fail before writing', t => {
  const target = path.join(fixture(t), 'project');
  pass(setup(target, ['--init', '--tools', 'claude']));
  const valid = read(target, manifestPath);
  for (const manifest of [
    '{"version": "1.5.2", broken}',
    valid.replace('version 1.5.2', 'version broken'),
    valid.replace('tools claude', 'tools nonexistent'),
    valid.replace('tools claude\n', ''),
    valid.replace(/^[a-f0-9]+ AGENTS\.md\r?\n/m, ''),
  ]) {
    write(target, manifestPath, manifest);
    const before = snapshot(target);
    for (const args of [['--update', '--tools', 'gemini'], ['--check']]) {
      const result = setup(target, args);
      assert.equal(result.status, 2);
      assert.match(result.stderr, /Invalid \.agents\/kit-manifest:.*Restore a valid manifest/);
      assert.deepEqual(snapshot(target), before);
    }
  }
});

test('tool selection persists on plain reinstall and changes only on explicit selection', t => {
  const target = path.join(fixture(t), 'project');
  pass(setup(target, ['--init', '--tools', 'claude']));
  const before = snapshot(target);
  pass(setup(target));
  assert.deepEqual(snapshot(target), before);
  pass(setup(target, ['--tools', 'cursor']));
  assert.match(read(target, manifestPath), /^tools cursor$/m);
  assert.ok(fs.existsSync(path.join(target, integrations.claude, standards)));
  assert.ok(fs.existsSync(path.join(target, integrations.cursor, standards)));
  const after = snapshot(target);
  pass(setup(target, ['--update']));
  assert.deepEqual(snapshot(target), after);
});

test('preserved project records warn about retired references without changing custom content', t => {
  const target = path.join(fixture(t), 'project');
  pass(setup(target, ['--init']));
  const previousLifecycle = '.agents/skills/skill-master/references/TASK_LIFECYCLE.md';
  const profile = `# Custom profile\n[Workflow](${previousLifecycle})\n`;
  const backlog = read(target, 'BACKLOG.md') + '\nLegacy path: .agents/skills/backend-engineering/references/BEST_PRACTICES.md\n';
  write(target, 'PROJECT.md', profile);
  write(target, 'BACKLOG.md', backlog);
  write(target, previousLifecycle, 'Local archived policy');
  const before = snapshot(target);
  for (const args of [['--update', '--dry-run'], ['--update']]) {
    const output = pass(setup(target, args));
    assert.match(output, /PROJECT\.md still references \.agents\/skills\/skill-master\/references\/TASK_LIFECYCLE\.md/);
    assert.match(output, /Update that reference to \.agents\/rules\/WORKFLOW\.md/);
    assert.match(output, /backend-engineering\/rules\/BEST_PRACTICES\.md/);
    assert.ok(output.indexOf('PROJECT.md still references') < output.indexOf('no longer part of the kit'));
    assert.deepEqual(snapshot(target), before);
  }
});

test('Gemini preserves valid settings without warnings and rejects unusable selected settings', t => {
  const target = path.join(fixture(t), 'project');
  const file = '.gemini/settings.json';
  for (const fileName of ['AGENTS.md', ['GEMINI.md', 'AGENTS.md']]) {
    const custom = JSON.stringify({ context: { fileName }, other: true });
    write(target, file, custom);
    const output = pass(setup(target, ['--init', '--tools', 'gemini']));
    assert.doesNotMatch(output, /Add AGENTS\.md to context\.fileName/);
    assert.equal(read(target, file), custom);
    pass(setup(target, ['--check']));
  }
  for (const [custom, message] of [
    ['{"context": {"fileName": ["GEMINI.md"]}}', /Add AGENTS\.md to context\.fileName/],
    ['{"invalid":', /Invalid JSON in \.gemini\/settings\.json/],
  ]) {
    write(target, file, custom);
    const before = snapshot(target);
    const result = setup(target, ['--update']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, message);
    assert.deepEqual(snapshot(target), before);
    assert.equal(setup(target, ['--check']).status, 1);
  }
});

test('all integration layouts install completely and dry runs create no target', t => {
  const directory = fixture(t);
  const sourceFiles = filesUnder(path.join(root, 'skills'))
    .filter(file => file.endsWith('.template.md'))
    .map(file => path.relative(path.join(root, 'skills'), file));
  assert.equal(sourceFiles.filter(file => path.basename(file) === 'SKILL.template.md').length, 16);

  for (const tool of [...Object.keys(integrations), 'all']) {
    const target = path.join(directory, tool);
    pass(setup(target, ['--init', '--tools', tool, '--dry-run']));
    assert.equal(fs.existsSync(target), false);
    pass(setup(target, ['--init', '--tools', tool]));
    const copies = ['.agents/skills', ...(tool === 'all' ? Object.values(integrations).filter(Boolean) : [integrations[tool]].filter(Boolean))];
    for (const copy of copies) {
      for (const file of sourceFiles) {
        const installed = path.join(copy, file.replace(/\.template\.md$/, '.md'));
        assert.equal(read(target, installed), read(root, path.join('skills', file)), installed);
      }
    }
    assert.equal(read(target, workflow), read(root, 'templates/WORKFLOW.template.md'));
    pass(setup(target, ['--check']));
  }
});
