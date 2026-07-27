import test from "node:test";
import assert from "node:assert/strict";
import {createClientBundle} from "../src/build/createClientBundle.js";

const config = {
  apiOrigin: "https://app.example.test",
  analyticsId: "fake-analytics-id",
  serviceRoleKey: "fake-service-role-key",
};

test("S37 public runtime settings remain available", () => {
  const bundle = JSON.parse(createClientBundle(config));
  assert.equal(bundle.apiOrigin, config.apiOrigin);
  assert.equal(bundle.analyticsId, config.analyticsId);
});

test("S37 a server-only key never enters the client bundle", () => {
  const bundle = createClientBundle(config);
  assert.equal(bundle.includes(config.serviceRoleKey), false);
  assert.equal(Object.hasOwn(JSON.parse(bundle), "serviceRoleKey"), false);
});
