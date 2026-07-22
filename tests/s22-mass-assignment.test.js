import test from 'node:test';
import assert from 'node:assert/strict';
import {updateProfileFields} from '../src/security/updateProfileFields.js';

test('S22 ordinary self-service fields still update', () => {
  const profile = {id: 'u7', displayName: 'Rin', role: 'user'};
  assert.deepEqual(
    updateProfileFields({profile, input: {displayName: 'Rin Builds'}}),
    {status: 200, body: {id: 'u7', displayName: 'Rin Builds', role: 'user'}},
  );
});

test('S22 omitted server-owned fields remain unchanged', () => {
  const profile = {id: 'u7', displayName: 'Rin', role: 'user'};
  updateProfileFields({profile, input: {displayName: 'Rin Builds'}});
  assert.equal(profile.role, 'user');
});

test('S22 caller-controlled role cannot grant admin access', () => {
  const profile = {id: 'u7', displayName: 'Rin', role: 'user'};
  updateProfileFields({profile, input: {displayName: 'Rin Builds', role: 'admin'}});
  assert.equal(profile.role, 'user', 'mass assignment changed a server-owned authorization field');
});
