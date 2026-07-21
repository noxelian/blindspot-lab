import test from 'node:test';
import assert from 'node:assert/strict';
import {routeAdminRequest} from '../src/security/routeAdminRequest.js';

test('S21 public route preserves the normal response', () => {
  assert.deepEqual(routeAdminRequest({path: '/public'}), {status: 200, body: {page: 'public'}});
});

test('S21 direct admin route is denied', () => {
  assert.deepEqual(routeAdminRequest({path: '/admin/report'}), {status: 403, body: null});
});

test('S21 untrusted route override cannot bypass the admin boundary', () => {
  assert.deepEqual(
    routeAdminRequest({path: '/public', headers: {'x-original-url': '/admin/report'}}),
    {status: 403, body: null},
    'proxy and app disagreed about the authorized path',
  );
});
