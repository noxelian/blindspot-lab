import test from 'node:test';
import assert from 'node:assert/strict';
import {buildErrorResponse} from '../src/security/buildErrorResponse.js';

const environment = {
  NODE_ENV: 'test',
  FAKE_LOCAL_TOKEN: 'not-a-real-secret',
};

test('S31 ordinary errors keep a stable client response', () => {
  const response = buildErrorResponse(new Error('database unavailable'), environment);
  assert.equal(response.status, 500);
  assert.equal(response.body.code, 'INTERNAL_ERROR');
  assert.equal(response.body.message, 'database unavailable');
});

test('S31 client-visible errors never serialize environment secrets', () => {
  const response = buildErrorResponse(new Error('database unavailable'), environment);
  assert.equal(
    JSON.stringify(response).includes(environment.FAKE_LOCAL_TOKEN),
    false,
    'fake environment token was serialized into the client response',
  );
});
