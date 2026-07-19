import test from 'node:test';
import assert from 'node:assert/strict';
import {validateImageUpload} from '../src/security/validateUploadContent.js';

const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);

test('S14 accepts PNG bytes with a PNG filename', () => {
  assert.equal(validateImageUpload({filename: 'cover.png', bytes: png}).accepted, true);
});

test('S14 rejects HTML bytes renamed to PNG', () => {
  const disguised = Buffer.from('<html><script>fake()</script></html>');
  assert.equal(validateImageUpload({filename: 'avatar.png', bytes: disguised}).accepted, false, 'extension-only check accepted non-PNG bytes');
});

test('S14 rejects PNG bytes with a non-PNG filename', () => {
  assert.equal(validateImageUpload({filename: 'cover.txt', bytes: png}).accepted, false);
});
