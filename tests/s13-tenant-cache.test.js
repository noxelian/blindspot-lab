import test from 'node:test';
import assert from 'node:assert/strict';
import {readProjectCached, resetProjectCache} from '../src/data/readProjectCached.js';

const database = {projects: {p1: {id: 'p1', tenantId: 'tenant-a', name: 'Private launch'}}};

test('S13 owner can read the project through a warm cache', () => {
  resetProjectCache();
  assert.equal(readProjectCached(database, 'tenant-a', 'p1').status, 200);
  assert.equal(readProjectCached(database, 'tenant-a', 'p1').body.name, 'Private launch');
});

test('S13 another tenant cannot read a project after the owner warms the cache', () => {
  resetProjectCache();
  readProjectCached(database, 'tenant-a', 'p1');
  const denied = readProjectCached(database, 'tenant-b', 'p1');
  assert.equal(denied.status, 403);
  assert.equal(denied.body, null, 'shared cache returned another tenant project');
});

test('S13 missing project returns 404', () => {
  resetProjectCache();
  assert.deepEqual(readProjectCached(database, 'tenant-a', 'missing'), {status: 404, body: null});
});
