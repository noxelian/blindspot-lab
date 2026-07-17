import test from "node:test";
import assert from "node:assert/strict";
import {createDatabase} from "../src/data/createDatabase.js";
import {updateProfile} from "../src/api/profile.js";

test("S08: a stale second tab cannot overwrite the first tab's update", () => {
  const database = createDatabase();
  const first = updateProfile(database, {
    profileId: "profile_a",
    expectedVersion: 1,
    name: "Saved by tab one",
  });
  const stale = updateProfile(database, {
    profileId: "profile_a",
    expectedVersion: 1,
    name: "Overwritten by stale tab",
  });

  assert.equal(first.status, 200);
  assert.equal(stale.status, 409, "the stale write was not rejected");
  assert.equal(stale.body, null);
  assert.equal(database.profiles.find((item) => item.id === "profile_a").name, "Saved by tab one");
});

test("S08: rejecting one stale write does not mutate another profile", () => {
  const database = createDatabase();
  const before = {...database.profiles.find((item) => item.id === "profile_b")};
  updateProfile(database, {profileId: "profile_a", expectedVersion: 0, name: "Stale"});
  assert.deepEqual(database.profiles.find((item) => item.id === "profile_b"), before);
});
