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

test("S02: a denied edit does not mutate User A's project", () => {
  const database = createDatabase();
  const originalName = database.projects.find((project) => project.id === "project_41").name;

  updateProject(database, {projectId: "project_41", currentUserId: "user_b", name: "Taken over"});

  assert.equal(database.projects.find((project) => project.id === "project_41").name, originalName, "the denied edit changed private data");
});

test("S02: the owner can still edit and delete their project", () => {
  const database = createDatabase();

  assert.equal(updateProject(database, {projectId: "project_41", currentUserId: "user_a", name: "Owner update"}), true);
  assert.equal(readProject(database, {projectId: "project_41", currentUserId: "user_a"})?.name, "Owner update");
  assert.equal(deleteProject(database, {projectId: "project_41", currentUserId: "user_a"}), true);
  assert.equal(readProject(database, {projectId: "project_41", currentUserId: "user_a"}), null);
});
