import test from 'node:test';
import assert from 'node:assert/strict';
import {authorizeInternalRequest} from '../src/security/authorizeInternalRequest.js';

test('S32 public requests remain outside the internal boundary', () => {
  assert.equal(authorizeInternalRequest({headers: {}}), false);
});

test('S32 a verified proxy identity can reach the internal route', () => {
  assert.equal(
    authorizeInternalRequest({headers: {}, verifiedProxy: {internal: true}}),
    true,
  );
});

test('S32 a raw client header cannot grant internal access', () => {
  assert.equal(
    authorizeInternalRequest({headers: {'x-internal': 'true'}}),
    false,
    'caller-controlled X-Internal crossed the trust boundary',
  );
});
