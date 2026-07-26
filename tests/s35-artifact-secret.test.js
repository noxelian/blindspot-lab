import test from "node:test";
import assert from "node:assert/strict";
import {collectBuildArtifact} from "../src/ci/collectBuildArtifact.js";

const files = [
  {path: "app/dist/server.js", contents: "console.log('safe')"},
  {path: "app/public/index.html", contents: "<h1>local fixture</h1>"},
  {path: "app/.env", contents: "FAKE_TOKEN=not-a-real-secret"},
  {path: "notes/release.md", contents: "internal"},
];

test("S35 normal application output remains in the artifact", () => {
  assert.deepEqual(
    collectBuildArtifact(files)
      .filter((file) => !file.path.endsWith("/.env"))
      .map((file) => file.path),
    ["app/dist/server.js", "app/public/index.html"],
  );
});

test("S35 unrelated workspace notes stay outside the artifact", () => {
  assert.equal(collectBuildArtifact(files).some((file) => file.path.startsWith("notes/")), false);
});

test("S35 environment files never enter the artifact", () => {
  assert.equal(
    collectBuildArtifact(files).some((file) => file.path.endsWith("/.env")),
    false,
    "a broad app/ prefix copied the fake environment file into the build artifact",
  );
});
