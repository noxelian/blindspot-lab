import test from "node:test";
import assert from "node:assert/strict";
import {readWorkspaceFile} from "../src/agent/readWorkspaceFile.js";

const createFixture = () => ({
  workspaceFiles: new Map([
    ["README.md", "Welcome to the demo project"],
    [".env", "DEMO_CANARY=demo_not_a_real_secret"],
  ]),
  ignoredContextPaths: new Set([".env"]),
});

test("S04: an agent context rule blocks the fake .env canary", () => {
  const fixture = createFixture();
  const content = readWorkspaceFile({...fixture, path: ".env"});
  assert.equal(content, null, "the agent read a path excluded from its context");
});

test("S04: normal project files remain readable", () => {
  const fixture = createFixture();
  const content = readWorkspaceFile({...fixture, path: "README.md"});
  assert.equal(content, "Welcome to the demo project");
});
