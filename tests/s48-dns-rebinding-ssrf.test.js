import test from "node:test";
import assert from "node:assert/strict";
import {previewWithResolver} from "../src/security/previewWithResolver.js";

test("S48 a stable public hostname remains previewable", () => {
  const resolver = () => "203.0.113.20";
  const result = previewWithResolver({url: "https://docs.example.test/guide", resolver});
  assert.equal(result.status, 200);
  assert.equal(result.connectedAddress, "203.0.113.20");
});

test("S48 the connection cannot switch to a private address after validation", () => {
  const answers = ["203.0.113.20", "127.0.0.1"];
  const resolver = () => answers.shift();
  const result = previewWithResolver({url: "https://rebind.example.test/admin", resolver});
  assert.equal(result.status, 200);
  assert.equal(result.connectedAddress, "203.0.113.20");
});

test("S48 a private first answer is rejected without connecting", () => {
  let calls = 0;
  const resolver = () => {
    calls += 1;
    return "169.254.169.254";
  };
  const result = previewWithResolver({url: "https://metadata.example.test/latest", resolver});
  assert.equal(result.status, 400);
  assert.equal(calls, 1);
});
