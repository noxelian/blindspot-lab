import test from 'node:test';
import assert from 'node:assert/strict';
import {allowCorsOrigin, APP_ORIGIN} from '../src/security/allowCorsOrigin.js';

test('S23 exact application origin is allowed', () => {
  assert.equal(allowCorsOrigin(APP_ORIGIN), true);
});

test('S23 unrelated origin is denied', () => {
  assert.equal(allowCorsOrigin('https://unrelated.test'), false);
});

test('S23 attacker origin containing the trusted hostname is denied', () => {
  assert.equal(
    allowCorsOrigin('https://app.example.com.evil.test'),
    false,
    'substring allowlist reflected an attacker origin',
  );
});
