import test from "node:test";
import assert from "node:assert/strict";
import {validatePreviewUrl} from "../src/security/validatePreviewUrl.js";

test("S09: URL preview rejects local, private, and metadata destinations", () => {
  const unsafe = [
    "https://localhost/admin",
    "https://127.0.0.1/debug",
    "https://10.0.0.8/internal",
    "https://172.16.0.4/internal",
    "https://192.168.1.20/internal",
    "https://169.254.169.254/latest/meta-data",
    "https://[::1]/debug",
  ];

  for (const input of unsafe) {
    assert.equal(validatePreviewUrl(input).ok, false, `${input} crossed the preview boundary`);
  }
});

test("S09: public HTTPS preview remains available", () => {
  assert.equal(validatePreviewUrl("https://example.com/docs").ok, true);
});
