import test from "node:test";
import assert from "node:assert/strict";
import {applyTenantWebhook} from "../src/integrations/applyTenantWebhook.js";

const createStore = () =>
  new Map([
    ["tenant-a", {plan: "starter"}],
    ["tenant-b", {plan: "starter"}],
  ]);

const event = (tenantId, signature = "verified-local-signature") => ({
  tenantId,
  plan: "pro",
  signature,
});

test("S36 a verified event updates its own tenant", () => {
  const store = createStore();
  assert.equal(applyTenantWebhook({routeTenantId: "tenant-a", event: event("tenant-a"), store}).status, 204);
  assert.equal(store.get("tenant-a").plan, "pro");
});

test("S36 an invalid signature is denied without mutation", () => {
  const store = createStore();
  assert.equal(
    applyTenantWebhook({
      routeTenantId: "tenant-a",
      event: event("tenant-a", "forged-signature"),
      store,
    }).status,
    401,
  );
  assert.equal(store.get("tenant-a").plan, "starter");
});

test("S36 a verified event cannot mutate another route tenant", () => {
  const store = createStore();
  assert.notEqual(
    applyTenantWebhook({routeTenantId: "tenant-b", event: event("tenant-a"), store}).status,
    204,
    "the route tenant overrode the tenant bound into the verified event",
  );
  assert.equal(store.get("tenant-b").plan, "starter");
});
