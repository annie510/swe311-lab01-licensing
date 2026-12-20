// SPDX-License-Identifier: Apache-2.0
// Checks that every .js file in the project starts with the SPDX header.

'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const HEADER = '// SPDX-License-Identifier: Apache-2.0';
const ROOT = path.join(__dirname, '..');

function findJsFiles(dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findJsFiles(full, found);
    else if (entry.name.endsWith('.js')) found.push(full);
  }
  return found;
}

const files = findJsFiles(ROOT).sort();
for (const file of files) {
  const firstLine = fs.readFileSync(file, 'utf8').split('\n')[0].trim();
  assert.strictEqual(firstLine, HEADER, 'missing SPDX header in ' + path.relative(ROOT, file));
  console.log('OK  ' + path.relative(ROOT, file));
}
console.log('SPDX header present in all ' + files.length + ' source files.');
