import test from "node:test";
import assert from "node:assert/strict";
import {createDatabase} from "../src/data/createDatabase.js";
import {deleteProject, readProject, updateProject} from "../src/api/projects.js";

const snapshotProjects = (database) => structuredClone(database.projects);

test("S02: User B cannot read User A's project", () => {
  const database = createDatabase();
  const before = snapshotProjects(database);
  const project = readProject(database, {projectId: "project_41", currentUserId: "user_b"});
  assert.equal(project, null, "User B received User A's project");
  assert.deepEqual(database.projects, before, "the denied read mutated project data");
});

test("S02: User B cannot edit User A's project", () => {
  const database = createDatabase();
  const before = snapshotProjects(database);
  const updated = updateProject(database, {projectId: "project_41", currentUserId: "user_b", name: "Taken over"});
  assert.equal(updated, false, "User B edited User A's project");
  assert.deepEqual(database.projects, before, "the denied edit mutated project data");
});

test("S02: User B cannot delete User A's project", () => {
  const database = createDatabase();
  const before = snapshotProjects(database);
  const deleted = deleteProject(database, {projectId: "project_41", currentUserId: "user_b"});
  assert.equal(deleted, false, "User B deleted User A's project");
  assert.deepEqual(database.projects, before, "the denied delete mutated project data");
});

test("S02: the owner can still edit and delete their project", () => {
  const database = createDatabase();

  assert.equal(updateProject(database, {projectId: "project_41", currentUserId: "user_a", name: "Owner update"}), true);
  assert.equal(readProject(database, {projectId: "project_41", currentUserId: "user_a"})?.name, "Owner update");
  assert.equal(deleteProject(database, {projectId: "project_41", currentUserId: "user_a"}), true);
  assert.equal(readProject(database, {projectId: "project_41", currentUserId: "user_a"}), null);
});
