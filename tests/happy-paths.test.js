import test from "node:test";
import assert from "node:assert/strict";
import {createDatabase} from "../src/data/createDatabase.js";
import {createOrder} from "../src/api/orders.js";
import {readProject} from "../src/api/projects.js";
import {loadDraft, saveDraft} from "../src/web/saveDraft.js";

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
