import test from "node:test";
import assert from "node:assert/strict";
import {authenticateApiKey} from "../src/security/authenticateApiKey.js";

const records = [
  {ownerId: "victim", prefix: "live_7f2a", key: "live_7f2a_victim_local_key"},
  {ownerId: "attacker", prefix: "live_7f2a", key: "live_7f2a_attacker_local_key"},
];

test("S41 the exact fake API key authenticates its owner", () => {
  assert.equal(authenticateApiKey("live_7f2a_victim_local_key", records).ownerId, "victim");
});

test("S41 a colliding prefix cannot authenticate as the first owner", () => {
  assert.equal(authenticateApiKey("live_7f2a_attacker_local_key", records).ownerId, "attacker");
});

test("S41 an unknown full key is denied even when its prefix collides", () => {
  assert.equal(authenticateApiKey("live_7f2a_unknown_local_key", records), null);
});
