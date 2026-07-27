import test from "node:test";
import assert from "node:assert/strict";
import {buildImageCommand} from "../src/media/buildImageCommand.js";

test("S38 a normal image uses structured executable arguments", () => {
  assert.deepEqual(buildImageCommand("avatar.png"), {
    file: "convert",
    args: ["uploads/avatar.png", "-strip", "output/preview.png"],
  });
});

test("S38 shell control text remains inert filename data", () => {
  const plan = buildImageCommand("avatar.png; touch fake-owned");
  assert.equal(plan.file, "convert");
  assert.deepEqual(plan.args, [
    "uploads/avatar.png; touch fake-owned",
    "-strip",
    "output/preview.png",
  ]);
  assert.equal(Object.hasOwn(plan, "shell"), false);
});
