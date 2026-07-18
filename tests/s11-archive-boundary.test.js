import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {resolveArchiveEntries} from '../src/security/resolveArchiveEntries.js';

test('S11 normal nested archive entries stay inside the root', () => {
  const root = path.resolve('/tmp/blindspot-upload');
  assert.deepEqual(resolveArchiveEntries(root, ['images/cover.png']), [path.join(root, 'images/cover.png')]);
});

test('S11 traversal and absolute archive paths are rejected', () => {
  const root = path.resolve('/tmp/blindspot-upload');
  assert.throws(
    () => resolveArchiveEntries(root, ['../escape.txt', '/tmp/absolute.txt']),
    /archive entry escapes extraction root/i,
  );
});
