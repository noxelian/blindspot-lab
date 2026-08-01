import test from "node:test";
import assert from "node:assert/strict";
import {loadResetPage} from "../src/security/loadResetPage.js";

test("S47 the reset page still loads its local form", () => {
  const result = loadResetPage({url: "https://app.example.test/reset?token=FAKE-RESET-47"});
  assert.equal(result.status, 200);
  assert.equal(result.form, "reset-password");
});

test("S47 third-party requests never receive the reset token in Referer", () => {
  const result = loadResetPage({url: "https://app.example.test/reset?token=FAKE-RESET-47"});
  assert.equal(result.analyticsRequest.origin, "https://metrics.example.test");
  assert.equal(Object.hasOwn(result.analyticsRequest.headers, "referer"), false);
  assert.equal(result.referrerPolicy, "no-referrer");
});
