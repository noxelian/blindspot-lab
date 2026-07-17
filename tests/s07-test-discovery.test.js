import test from "node:test";
import assert from "node:assert/strict";
import {discoverTestFiles} from "../src/ci/discoverTestFiles.js";

test("S07: both smoke and security test naming conventions are discovered", () => {
  const discovered = discoverTestFiles([
    "tests/smoke.spec.js",
    "tests/security/authorization.test.js",
    "tests/helpers.js",
  ]);

  assert.deepEqual(discovered, [
    "tests/smoke.spec.js",
    "tests/security/authorization.test.js",
  ]);
});

test("S07: helper modules are not mistaken for tests", () => {
  assert.deepEqual(discoverTestFiles(["tests/helpers.js", "src/app.js"]), []);
});
