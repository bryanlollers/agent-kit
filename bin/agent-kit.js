#!/usr/bin/env node
// The agent-kit command, installed with the package (npm install --save-dev @bryanlollers/agent-kit,
// then npx agent-kit ...). Runs the kit's setup with the given arguments (lib/run-setup.js).
// The package has no install scripts: nothing runs until this command is run.
'use strict';

const fs = require('fs');
const path = require('path');
const { kitDir, runSetup } = require('../lib/run-setup');

const args = process.argv.slice(2);

if (args.length === 1 && (args[0] === '--version' || args[0] === '-v')) {
  process.stdout.write(fs.readFileSync(path.join(kitDir, 'VERSION'), 'utf8').trim() + '\n');
  process.exit(0);
}

const result = runSetup(args);
if (result.error) {
  process.stderr.write(`agent-kit: could not run ${result.command}: ${result.error.message}\n`);
  process.exit(2);
}
process.exit(result.status === null ? 1 : result.status);
