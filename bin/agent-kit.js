#!/usr/bin/env node
// The agent-kit command, run with npx without installing the package:
// npx @bryanlollers/agent-kit@latest <options> <repo>. Runs the kit's setup with the given arguments (lib/run-setup.js).
// The package has no install scripts: nothing runs until this command is run.
'use strict';

const { runSetup, version } = require('../lib/run-setup');

const args = process.argv.slice(2);

try {
  if (args.length === 1 && (args[0] === '--version' || args[0] === '-v')) {
    console.log(version);
  } else {
    process.exitCode = runSetup(args);
  }
} catch (error) {
  console.error(`agent-kit: ${error.message}`);
  process.exitCode = 2;
}
