import test from "node:test";
import assert from "node:assert/strict";
import {mergeFeatureFlags} from "../src/security/mergeFeatureFlags.js";

test("S50 ordinary nested feature flags still merge", () => {
  const result = mergeFeatureFlags({
    defaults: {ui: {compact: false}, audit: true},
    patch: {ui: {compact: true}},
  });

  assert.deepEqual(result, {ui: {compact: true}, audit: true});
});

test("S50 special prototype keys cannot create inherited authorization flags", () => {
  const patch = JSON.parse('{"__proto__":{"isAdmin":true}}');
  const result = mergeFeatureFlags({defaults: {audit: true}, patch});

  assert.equal(Object.hasOwn(result, "isAdmin"), false);
  assert.equal(result.isAdmin, undefined);
  assert.equal({}.isAdmin, undefined);
});
