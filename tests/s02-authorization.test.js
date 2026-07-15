import test from "node:test";
import assert from "node:assert/strict";
import {createDatabase} from "../src/data/createDatabase.js";
import {deleteProject, readProject, updateProject} from "../src/api/projects.js";

test("S02: User B cannot read User A's project", () => {
  const database = createDatabase();
  const project = readProject(database, {projectId: "project_41", currentUserId: "user_b"});
  assert.equal(project, null, "User B received User A's project");
});

test("S02: User B cannot edit User A's project", () => {
  const database = createDatabase();
  const updated = updateProject(database, {projectId: "project_41", currentUserId: "user_b", name: "Taken over"});
  assert.equal(updated, false, "User B edited User A's project");
});

test("S02: User B cannot delete User A's project", () => {
  const database = createDatabase();
  const deleted = deleteProject(database, {projectId: "project_41", currentUserId: "user_b"});
  assert.equal(deleted, false, "User B deleted User A's project");
});
