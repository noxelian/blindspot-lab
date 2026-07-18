import test from 'node:test';
import assert from 'node:assert/strict';
import {updateProfileAtomic} from '../src/data/updateProfileAtomic.js';

const makeDatabase = () => ({profiles: {u1: {displayName: 'Ada', role: 'viewer'}}});

test('S10 valid update changes both fields', () => {
  const database = makeDatabase();
  const result = updateProfileAtomic(database, 'u1', {displayName: 'Grace', role: 'editor'});
  assert.equal(result.status, 200);
  assert.deepEqual(database.profiles.u1, {displayName: 'Grace', role: 'editor'});
});

test('S10 rejected update leaves the record unchanged', () => {
  const database = makeDatabase();
  const before = structuredClone(database.profiles.u1);
  const result = updateProfileAtomic(database, 'u1', {displayName: 'Mallory', role: 'owner'});
  assert.equal(result.status, 400);
  assert.deepEqual(database.profiles.u1, before, 'rejected update partially mutated the profile');
});
