import test from 'node:test';
import assert from 'node:assert/strict';
import {changePassword} from '../src/security/changePassword.js';

function fixture() {
  return {
    users: new Map([['u1', {passwordHash: 'old-hash'}]]),
    sessions: new Map([
      ['stolen-session', {userId: 'u1', active: true}],
      ['second-session', {userId: 'u1', active: true}],
    ]),
  };
}

test('S19 password change preserves the normal success path', () => {
  const state = fixture();
  assert.deepEqual(changePassword({...state, userId: 'u1', nextPasswordHash: 'new-hash'}), {status: 200, changed: true});
  assert.equal(state.users.get('u1').passwordHash, 'new-hash');
});

test('S19 unknown users are rejected without mutation', () => {
  const state = fixture();
  assert.deepEqual(changePassword({...state, userId: 'missing', nextPasswordHash: 'new-hash'}), {status: 404});
  assert.equal(state.users.get('u1').passwordHash, 'old-hash');
});

test('S19 password change revokes every existing session for the user', () => {
  const state = fixture();
  changePassword({...state, userId: 'u1', nextPasswordHash: 'new-hash'});
  assert.equal(state.sessions.get('stolen-session').active, false, 'stolen session survived password change');
  assert.equal(state.sessions.get('second-session').active, false, 'second session survived password change');
});
