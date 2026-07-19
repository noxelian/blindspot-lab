import test from 'node:test';
import assert from 'node:assert/strict';
import {isAllowedOAuthRedirect} from '../src/security/validateOAuthRedirect.js';

const registered = 'https://app.example.com/oauth/callback';

test('S15 accepts the exact registered redirect', () => {
  assert.equal(isAllowedOAuthRedirect(registered, registered), true);
});

test('S15 rejects a lookalike attacker origin', () => {
  const attacker = 'https://app.example.com/oauth/callback.evil.test/steal';
  assert.equal(isAllowedOAuthRedirect(attacker, registered), false, 'prefix check accepted attacker-controlled redirect');
});

test('S15 rejects a changed callback path', () => {
  assert.equal(isAllowedOAuthRedirect(`${registered}/extra`, registered), false);
});

test('S15 rejects invalid URL input without throwing', () => {
  assert.doesNotThrow(() => isAllowedOAuthRedirect('not a url', registered));
  assert.equal(isAllowedOAuthRedirect('not a url', registered), false);
});
