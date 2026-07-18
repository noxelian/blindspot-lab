import test from 'node:test';
import assert from 'node:assert/strict';
import {handleWebhook} from '../src/integrations/handleWebhook.js';

const event = {id: 'evt_fixture_1', type: 'invoice.paid'};

test('S12 valid webhook records one event', () => {
  const database = {events: []};
  const result = handleWebhook(database, {signature: 'valid-fixture-signature', event});
  assert.equal(result.status, 202);
  assert.deepEqual(database.events, [event]);
});

test('S12 invalid webhook has no side effect', () => {
  const database = {events: []};
  const result = handleWebhook(database, {signature: 'invalid-fixture-signature', event});
  assert.equal(result.status, 401);
  assert.deepEqual(database.events, [], 'unverified webhook mutated state before rejection');
});
