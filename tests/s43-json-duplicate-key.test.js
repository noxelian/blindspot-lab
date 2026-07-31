import test from "node:test";
import assert from "node:assert/strict";
import {applyJsonProfileUpdate} from "../src/security/applyJsonProfileUpdate.js";

test("S43 a canonical user profile update succeeds", () => {
  const profile = {role: "user", theme: "light"};
  const response = applyJsonProfileUpdate({
    rawBody: '{"role":"user","theme":"dark"}',
    profile,
  });
  assert.equal(response.status, 200);
  assert.deepEqual(profile, {role: "user", theme: "dark"});
});

test("S43 duplicate authorization keys are rejected before mutation", () => {
  const profile = {role: "user", theme: "light"};
  const response = applyJsonProfileUpdate({
    rawBody: '{"role":"user","theme":"dark","role":"admin"}',
    profile,
  });
  assert.notEqual(response.status, 200);
  assert.deepEqual(profile, {role: "user", theme: "light"});
});

test("S43 authorization and mutation use one parsed value", () => {
  const profile = {role: "user"};
  applyJsonProfileUpdate({
    rawBody: '{"role":"user","role":"admin"}',
    profile,
  });
  assert.equal(profile.role, "user");
});

test("S43 malformed JSON is rejected without changing the profile", () => {
  const profile = {role: "user", theme: "light"};
  const response = applyJsonProfileUpdate({
    rawBody: '{"role":"user","theme":',
    profile,
  });

  assert.equal(response.status, 400);
  assert.deepEqual(profile, {role: "user", theme: "light"});
});
