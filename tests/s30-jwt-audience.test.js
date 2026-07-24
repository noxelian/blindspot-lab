import test from 'node:test';
import assert from 'node:assert/strict';
import {verifyServiceToken} from '../src/security/verifyServiceToken.js';

const token = (audience, signature = 'valid-local-signature') => ({
  signature,
  claims: {
    sub: 'u7',
    role: 'admin',
    iss: 'https://issuer.example.test',
    aud: audience,
  },
});

test('S30 a valid token for the intended service is accepted', () => {
  assert.equal(verifyServiceToken(token('admin-api'), 'admin-api').status, 200);
});

test('S30 an invalid signature is denied', () => {
  assert.deepEqual(
    verifyServiceToken(token('admin-api', 'forged-signature'), 'admin-api'),
    {status: 401, body: null},
  );
});

test('S30 a valid token minted for another service is denied', () => {
  assert.deepEqual(
    verifyServiceToken(token('billing-api'), 'admin-api'),
    {status: 401, body: null},
    'verifier accepted a token whose audience belongs to another service',
  );
});
