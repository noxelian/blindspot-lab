import test from "node:test";
import assert from "node:assert/strict";
import {loadAccountByHandle} from "../src/security/loadAccountByHandle.js";

const users = [
  {id: "user-1", handle: "alice", role: "user"},
  {id: "admin-1", handle: "admin", role: "admin"},
];

test("S51 an ordinary user handle still resolves", () => {
  assert.deepEqual(loadAccountByHandle({input: "Alice", users}), {
    status: 200,
    account: users[0],
  });
});

test("S51 the protected administrator handle is denied", () => {
  assert.deepEqual(loadAccountByHandle({input: "admin", users}), {
    status: 403,
    account: null,
  });
});

test("S51 Unicode-equivalent administrator handles are denied before lookup", () => {
  assert.deepEqual(loadAccountByHandle({input: "ａｄｍｉｎ", users}), {
    status: 403,
    account: null,
  });
});
