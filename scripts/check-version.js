// Kit development only (not packed): fail when package.json and VERSION disagree, so a published
// package never installs a manifest version different from its npm version.
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const kitVersion = fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim();
const pkgVersion = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;

if (kitVersion !== pkgVersion) {
  console.error(`check-version: VERSION is ${kitVersion} but package.json is ${pkgVersion}; make them match.`);
  process.exit(1);
}
console.log(`check-version: ${kitVersion}`);
