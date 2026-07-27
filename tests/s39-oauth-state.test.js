import test from "node:test";
import assert from "node:assert/strict";
import {completeOAuthLogin} from "../src/security/completeOAuthLogin.js";

const createSession = () => ({
  userId: "local-user",
  oauthState: "one-time-state",
});

test("S39 the exact pending state links the fake provider identity once", () => {
  const session = createSession();
  const identities = new Map();
  assert.equal(
    completeOAuthLogin({
      session,
      callback: {state: "one-time-state", providerUserId: "provider-user"},
      identities,
    }).status,
    204,
  );
  assert.equal(identities.get("local-user"), "provider-user");
  assert.equal(session.oauthState, undefined);
});

test("S39 a mismatched state cannot link an attacker identity", () => {
  const session = createSession();
  const identities = new Map();
  assert.notEqual(
    completeOAuthLogin({
      session,
      callback: {state: "attacker-state", providerUserId: "attacker-provider-user"},
      identities,
    }).status,
    204,
  );
  assert.equal(identities.has("local-user"), false);
  assert.equal(session.oauthState, "one-time-state");
});

test("S39 a consumed state cannot be replayed", () => {
  const session = createSession();
  const identities = new Map();
  const callback = {state: "one-time-state", providerUserId: "provider-user"};
  completeOAuthLogin({session, callback, identities});
  assert.notEqual(completeOAuthLogin({session, callback, identities}).status, 204);
});
