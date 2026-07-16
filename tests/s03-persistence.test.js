import test from "node:test";
import assert from "node:assert/strict";
import {createDatabase} from "../src/data/createDatabase.js";
import {loadDraft, saveDraft} from "../src/web/saveDraft.js";

test("S03: a saved draft survives a fresh browser session", () => {
  const database = createDatabase();
  const firstBrowserSession = new Map();
  saveDraft({browserSession: firstBrowserSession, database, userId: "user_a", text: "Ship on Friday"});

  const freshBrowserSession = new Map();
  assert.equal(loadDraft({browserSession: freshBrowserSession, database, userId: "user_a"}), "Ship on Friday", "the draft disappeared outside the original browser session");
});

test("S03: a successful save creates a durable database row", () => {
  const database = createDatabase();
  saveDraft({browserSession: new Map(), database, userId: "user_a", text: "Ship on Friday"});
  assert.equal(database.drafts.get("user_a"), "Ship on Friday", "the database contains no saved draft");
});

test("S03: drafts use distinct user-scoped storage keys", () => {
  const database = createDatabase();
  saveDraft({browserSession: new Map(), database, userId: "user_a", text: "A private draft"});
  saveDraft({browserSession: new Map(), database, userId: "user_b", text: "B private draft"});

  const freshBrowserSession = new Map();
  assert.deepEqual([...database.drafts.keys()].sort(), ["user_a", "user_b"]);
  assert.equal(loadDraft({browserSession: freshBrowserSession, database, userId: "user_a"}), "A private draft");
  assert.equal(loadDraft({browserSession: freshBrowserSession, database, userId: "user_b"}), "B private draft");
});
