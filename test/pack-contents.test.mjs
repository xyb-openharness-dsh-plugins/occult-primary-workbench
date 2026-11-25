import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('npm pack --dry-run includes required runtime files and excludes secrets/node_modules', () => {
  const out = execFileSync('npm', ['pack', '--dry-run', '--json'], { cwd: ROOT, encoding: 'utf8' });
  const parsed = JSON.parse(out);
  const files = parsed[0].files.map((f) => f.path);
  for (const req of ['dsh/index.js', 'lib/client.js', 'lib/version.js', 'public/index.html', 'public/demo-data.js', 'schema/0001_initial.sql', 'cordis.patch.yml']) {
    assert.ok(files.includes(req), `Missing packed file: ${req}`);
  }
  for (const bad of files) {
    assert.ok(!bad.includes('.secrets'), `Secret leaked: ${bad}`);
    assert.ok(!bad.startsWith('node_modules/'), `node_modules leaked: ${bad}`);
  }
});
