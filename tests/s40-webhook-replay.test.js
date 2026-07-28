import test from "node:test";
import assert from "node:assert/strict";
import {receiveSignedWebhook} from "../src/integrations/receiveSignedWebhook.js";

const signedEvent = () => ({
  id: "evt-local-40",
  timestamp: 1_700_000_000,
  signature: "verified-local-signature",
  amount: 40,
});

test("S40 a fresh signed event is processed once", () => {
  const ledger = [];
  const seen = new Set();
  assert.equal(
    receiveSignedWebhook({event: signedEvent(), now: 1_700_000_030, ledger, seen}).status,
    204,
  );
  assert.deepEqual(ledger, [{eventId: "evt-local-40", amount: 40}]);
});

test("S40 a captured signed event outside the five-minute window is denied", () => {
  const ledger = [];
  const seen = new Set();
  assert.notEqual(
    receiveSignedWebhook({event: signedEvent(), now: 1_700_000_601, ledger, seen}).status,
    204,
  );
  assert.deepEqual(ledger, []);
});

test("S40 the same signed event cannot execute twice", () => {
  const ledger = [];
  const seen = new Set();
  const event = signedEvent();
  receiveSignedWebhook({event, now: 1_700_000_030, ledger, seen});
  assert.notEqual(
    receiveSignedWebhook({event, now: 1_700_000_031, ledger, seen}).status,
    204,
  );
  assert.equal(ledger.length, 1);
});
