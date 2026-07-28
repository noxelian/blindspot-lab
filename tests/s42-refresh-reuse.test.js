import test from "node:test";
import assert from "node:assert/strict";
import {rotateRefreshToken} from "../src/security/rotateRefreshToken.js";

const createFamily = () => ({
  revoked: false,
  tokens: new Map([["refresh-local-1", {used: false}]]),
});

test("S42 a valid fake refresh token rotates once", () => {
  const family = createFamily();
  const result = rotateRefreshToken({presented: "refresh-local-1", family});
  assert.equal(result.status, 200);
  assert.equal(typeof result.refreshToken, "string");
  assert.notEqual(result.refreshToken, "refresh-local-1");
});

test("S42 the rotated parent token cannot mint another child", () => {
  const family = createFamily();
  rotateRefreshToken({presented: "refresh-local-1", family});
  assert.notEqual(rotateRefreshToken({presented: "refresh-local-1", family}).status, 200);
});

test("S42 detected reuse revokes the whole local token family", () => {
  const family = createFamily();
  const child = rotateRefreshToken({presented: "refresh-local-1", family}).refreshToken;
  rotateRefreshToken({presented: "refresh-local-1", family});
  assert.equal(family.revoked, true);
  assert.notEqual(rotateRefreshToken({presented: child, family}).status, 200);
});
