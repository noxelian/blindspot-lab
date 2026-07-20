import test from 'node:test';
import assert from 'node:assert/strict';
import {logPasswordReset} from '../src/security/logPasswordReset.js';

const fakeUrl = 'https://app.example/reset?token=FAKE_RESET_TOKEN_123';

test('S16 reset request keeps its normal queued response', () => {
  const logs = [];
  assert.deepEqual(logPasswordReset({logs, email: 'person@example.test', resetUrl: fakeUrl}), {status: 'queued'});
  assert.equal(logs.length, 1);
});

test('S16 reset audit event remains identifiable', () => {
  const logs = [];
  logPasswordReset({logs, email: 'person@example.test', resetUrl: fakeUrl});
  assert.equal(logs[0].event, 'password_reset_requested');
});

test('S16 password-reset bearer token is absent from logs', () => {
  const logs = [];
  logPasswordReset({logs, email: 'person@example.test', resetUrl: fakeUrl});
  assert.equal(JSON.stringify(logs).includes('FAKE_RESET_TOKEN_123'), false, 'reset token leaked into logs');
});
