// Runs the kit's setup script for the agent-kit command (bin/agent-kit.js): setup.ps1 on Windows (no Git Bash needed), setup.sh elsewhere.
// Both take the same options and produce the same files and manifest.
'use strict';

const { spawnSync } = require('child_process');
const path = require('path');

const kitDir = path.resolve(__dirname, '..');

// Returns { status, error } from running setup with args; output goes to this process's stdio.
function runSetup(args) {
  let command;
  let commandArgs;
  if (process.platform === 'win32') {
    command = 'powershell.exe';
    commandArgs = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(kitDir, 'setup.ps1'), ...args];
  } else {
    command = 'sh';
    commandArgs = [path.join(kitDir, 'setup.sh'), ...args];
  }
  const result = spawnSync(command, commandArgs, { stdio: 'inherit' });
  return { status: result.status, error: result.error, command };
}

module.exports = { kitDir, runSetup };
