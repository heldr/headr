'use strict';

const assert = require('assert');
const child = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const cwd = path.join(os.tmpdir(), 'headr-' + process.pid);
const pkg = path.join(cwd, 'package.json');

function banner(author, option) {
  fs.writeFileSync(pkg, JSON.stringify({name: 'demo', description: 'Example', author}));
  return child.execFileSync(process.execPath, [path.join(__dirname, 'index.js'), option],
    {cwd, input: '', encoding: 'utf8'});
}

fs.mkdirSync(cwd);
try {
  const author = {name: 'Example', email: 'dev@example.com', url: 'https://example.com'};
  assert.ok(banner(author, '--author').includes('@author Example <dev@example.com> (https://example.com)'));
  assert.ok(banner({name: 'Example'}, '--author=by').includes('@by Example\n'));
  assert.ok(banner('Example <dev@example.com>', '--author').includes('@author Example <dev@example.com>'));
} finally {
  fs.unlinkSync(pkg);
  fs.rmdirSync(cwd);
}
