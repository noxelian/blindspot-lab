import test from "node:test";
import assert from "node:assert/strict";
import {verifyAlgorithmBoundToken} from "../src/security/verifyAlgorithmBoundToken.js";

const trustedPublicKey = "FAKE-RSA-PUBLIC-KEY";

test("S46 the expected RS256 service token is accepted", () => {
  const token = {alg: "RS256", role: "user", signature: `rsa:${trustedPublicKey}:user`};
  assert.deepEqual(verifyAlgorithmBoundToken({token, trustedPublicKey}), {status: 200, role: "user"});
});

test("S46 an HMAC token cannot reuse the public verification key", () => {
  const token = {alg: "HS256", role: "admin", signature: `hmac:${trustedPublicKey}:admin`};
  assert.deepEqual(verifyAlgorithmBoundToken({token, trustedPublicKey}), {status: 401});
});

test("S46 unknown algorithms are rejected", () => {
  const token = {alg: "none", role: "admin", signature: ""};
  assert.deepEqual(verifyAlgorithmBoundToken({token, trustedPublicKey}), {status: 401});
});
