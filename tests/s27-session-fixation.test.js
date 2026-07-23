import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSessionStore,
  loginWithSession,
} from '../src/security/loginWithSession.js';

test('S27 an existing anonymous session can reach login', () => {
  const sessions = createSessionStore();
  assert.equal(sessions.get('session-before-login')?.authenticated, false);
});

test('S27 valid login creates an authenticated session', () => {
  const sessions = createSessionStore();
  const response = loginWithSession({
    sessions,
    sessionId: 'session-before-login',
    userId: 'u7',
  });
  assert.equal(response.status, 200);
  assert.equal(sessions.get(response.body.sessionId)?.userId, 'u7');
});

test('S27 login rotates the session ID and invalidates the anonymous ID', () => {
  const sessions = createSessionStore();
  const response = loginWithSession({
    sessions,
    sessionId: 'session-before-login',
    userId: 'u7',
  });
  assert.notEqual(
    response.body.sessionId,
    'session-before-login',
    'login preserved the attacker-known anonymous session ID',
  );
  assert.equal(sessions.has('session-before-login'), false);
  assert.equal(sessions.get(response.body.sessionId)?.authenticated, true);
});
