import test from 'node:test';
import assert from 'node:assert/strict';
import {resetPasswordForSubject} from '../src/security/resetPasswordForSubject.js';

function fixture() {
  return {
    users: new Map([
      ['user-a', {id: 'user-a', passwordHash: 'hash:old-a'}],
      ['user-b', {id: 'user-b', passwordHash: 'hash:old-b'}],
    ]),
    resetTokens: new Map([
      ['fake-token-a', {userId: 'user-a'}],
    ]),
  };
}

test('S33 a token can reset its own account', () => {
  const database = fixture();
  const response = resetPasswordForSubject(database, {
    token: 'fake-token-a',
    userId: 'user-a',
    newPassword: 'new-a',
  });
  assert.equal(response.status, 200);
  assert.equal(database.users.get('user-a').passwordHash, 'hash:new-a');
  assert.equal(database.resetTokens.has('fake-token-a'), false);
});

test('S33 unknown tokens are rejected without mutation', () => {
  const database = fixture();
  const response = resetPasswordForSubject(database, {
    token: 'missing',
    userId: 'user-a',
    newPassword: 'new-a',
  });
  assert.equal(response.status, 401);
  assert.equal(database.users.get('user-a').passwordHash, 'hash:old-a');
});

test('S33 a token cannot reset a different account', () => {
  const database = fixture();
  const response = resetPasswordForSubject(database, {
    token: 'fake-token-a',
    userId: 'user-b',
    newPassword: 'owned',
  });
  assert.equal(response.status, 403, 'token subject was not bound to the target account');
  assert.equal(database.users.get('user-b').passwordHash, 'hash:old-b');
  assert.equal(database.resetTokens.has('fake-token-a'), true);
});
