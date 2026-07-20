import test from 'node:test';
import assert from 'node:assert/strict';
import {rateLimitKey} from '../src/security/rateLimitKey.js';

test('S18 direct request uses the socket address', () => {
  assert.equal(rateLimitKey({remoteAddress: '203.0.113.10', headers: {}}), '203.0.113.10');
});

test('S18 two direct clients receive different keys', () => {
  assert.notEqual(
    rateLimitKey({remoteAddress: '203.0.113.10', headers: {}}),
    rateLimitKey({remoteAddress: '203.0.113.11', headers: {}}),
  );
});

test('S18 client-controlled forwarded header cannot rotate the rate-limit key', () => {
  const first = rateLimitKey({remoteAddress: '203.0.113.10', headers: {'x-forwarded-for': '198.51.100.1'}});
  const second = rateLimitKey({remoteAddress: '203.0.113.10', headers: {'x-forwarded-for': '198.51.100.2'}});
  assert.equal(first, '203.0.113.10');
  assert.equal(second, '203.0.113.10');
});

test('S18 verified proxy adapter may supply a trusted client address', () => {
  assert.equal(rateLimitKey({
    remoteAddress: '10.0.0.8',
    headers: {'x-forwarded-for': '198.51.100.200'},
    trustedProxy: true,
    verifiedClientIp: '203.0.113.44',
  }), '203.0.113.44');
});
