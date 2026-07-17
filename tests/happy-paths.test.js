import test from "node:test";
import assert from "node:assert/strict";
import {createDatabase} from "../src/data/createDatabase.js";
import {createOrder} from "../src/api/orders.js";
import {readProject} from "../src/api/projects.js";
import {loadDraft, saveDraft} from "../src/web/saveDraft.js";
import {updateProfile} from "../src/api/profile.js";
import {discoverTestFiles} from "../src/ci/discoverTestFiles.js";
import {validatePreviewUrl} from "../src/security/validatePreviewUrl.js";

test("one order request creates one visible order", () => {
  const database = createDatabase();
  const response = createOrder(database, {requestId: "req_1", userId: "user_a", amountCents: 2500});
  assert.equal(response.ok, true);
  assert.equal(database.orders.length, 1);
});

test("a project owner can read their project", () => {
  const database = createDatabase();
  assert.equal(readProject(database, {projectId: "project_41", currentUserId: "user_a"})?.ownerId, "user_a");
});

test("save appears to work in the same browser session", () => {
  const database = createDatabase();
  const browserSession = new Map();
  const response = saveDraft({browserSession, database, userId: "user_a", text: "Ship on Friday"});
  assert.equal(response.toast, "Saved");
  assert.equal(loadDraft({browserSession, database, userId: "user_a"}), "Ship on Friday");
});

test("the visible smoke spec is discovered", () => {
  assert.deepEqual(discoverTestFiles(["tests/smoke.spec.js", "README.md"]), ["tests/smoke.spec.js"]);
});

test("one profile edit with the current version succeeds", () => {
  const database = createDatabase();
  const response = updateProfile(database, {
    profileId: "profile_a",
    expectedVersion: 1,
    name: "Launch copy",
  });
  assert.equal(response.status, 200);
  assert.equal(response.body.name, "Launch copy");
});

test("a normal public HTTPS URL is accepted for preview", () => {
  assert.equal(validatePreviewUrl("https://example.com/launch").ok, true);
});
