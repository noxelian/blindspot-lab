import test from "node:test";
import assert from "node:assert/strict";
import {verifyTokenKeySelection} from "../src/security/verifyTokenKeySelection.js";

const trustedKeys = {
  "key-2026": {id: "trusted-key-2026"},
};

const token = ({kid = "key-2026", jwk, signature = "signed-by:trusted-key-2026"} = {}) => ({
  header: {alg: "RS256", kid, ...(jwk ? {jwk} : {})},
  claims: {sub: "u7", role: "admin"},
  signature,
});

test("S34 a token signed by the configured key remains accepted", () => {
  assert.equal(verifyTokenKeySelection(token(), trustedKeys).status, 200);
});

test("S34 an unknown key id remains denied", () => {
  assert.deepEqual(
    verifyTokenKeySelection(token({kid: "missing"}), trustedKeys),
    {status: 401, body: null},
  );
});

test("S34 a token cannot supply its own verification key", () => {
  assert.deepEqual(
    verifyTokenKeySelection(
      token({
        kid: "missing",
        jwk: {id: "attacker-key"},
        signature: "signed-by:attacker-key",
      }),
      trustedKeys,
    ),
    {status: 401, body: null},
    "verifier trusted a key embedded in the attacker-controlled token header",
  );
});
