import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createResetTokenStore,
  usePasswordResetToken,
} from '../src/security/usePasswordResetToken.js';

test('S26 a valid reset token changes the password once', () => {
  const tokens = createResetTokenStore();
  assert.deepEqual(
    usePasswordResetToken({
      tokens,
      token: 'reset-u7-local-token',
      newPasswordHash: 'fake-hash-one',
    }),
    {status: 200, body: {userId: 'u7'}},
  );
});

test('S26 an unknown reset token is denied', () => {
  const tokens = createResetTokenStore();
  assert.deepEqual(
    usePasswordResetToken({
      tokens,
      token: 'wrong-token',
      newPasswordHash: 'fake-hash',
    }),
    {status: 403, body: null},
  );
});

test('S26 a used reset token cannot change the password again', () => {
  const tokens = createResetTokenStore();
  usePasswordResetToken({
    tokens,
    token: 'reset-u7-local-token',
    newPasswordHash: 'fake-hash-one',
  });
  assert.deepEqual(
    usePasswordResetToken({
      tokens,
      token: 'reset-u7-local-token',
      newPasswordHash: 'fake-hash-two',
    }),
    {status: 403, body: null},
    'password-reset token remained reusable after success',
  );
});
