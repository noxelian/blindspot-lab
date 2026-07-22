import test from 'node:test';
import assert from 'node:assert/strict';
import {readSignedDownload} from '../src/security/readSignedDownload.js';

test('S24 valid avatar capability preserves the intended download', () => {
  assert.deepEqual(
    readSignedDownload({path: '/users/u7/avatar.png', signature: 'sig-user-u7'}),
    {status: 200, body: 'fake-local-avatar-bytes'},
  );
});

test('S24 invalid signature is denied', () => {
  assert.deepEqual(
    readSignedDownload({path: '/users/u7/avatar.png', signature: 'wrong'}),
    {status: 403, body: null},
  );
});

test('S24 avatar capability cannot download another resource', () => {
  assert.deepEqual(
    readSignedDownload({path: '/users/u7/invoices/2026-07.json', signature: 'sig-user-u7'}),
    {status: 403, body: null},
    'signature was valid for a user scope but not bound to the requested path',
  );
});
