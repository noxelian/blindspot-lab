import test from 'node:test';
import assert from 'node:assert/strict';
import {buildPasswordResetEmail} from '../src/security/buildPasswordResetEmail.js';

test('S25 normal reset email uses the trusted application origin', () => {
  const email = buildPasswordResetEmail({
    userId: 'u7',
    token: 'fake-local-reset-token',
  });
  assert.equal(
    email.resetUrl,
    'https://app.example.test/reset-password?token=fake-local-reset-token',
  );
});

test('S25 reset token and user remain attached to the email', () => {
  const email = buildPasswordResetEmail({
    userId: 'u7',
    token: 'fake-local-reset-token',
  });
  assert.equal(email.userId, 'u7');
  assert.match(email.resetUrl, /token=fake-local-reset-token$/);
});

test('S25 untrusted X-Forwarded-Host cannot poison the reset link', () => {
  const email = buildPasswordResetEmail({
    headers: {'x-forwarded-host': 'attacker.example'},
    userId: 'u7',
    token: 'fake-local-reset-token',
  });
  assert.equal(
    new URL(email.resetUrl).origin,
    'https://app.example.test',
    'reset link trusted a caller-controlled proxy host',
  );
});
