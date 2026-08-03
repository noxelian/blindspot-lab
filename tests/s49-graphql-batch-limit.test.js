import test from "node:test";
import assert from "node:assert/strict";
import {runGraphqlBatch} from "../src/graphql/runGraphqlBatch.js";

test("S49 a small GraphQL batch remains available", () => {
  const result = runGraphqlBatch({
    operations: [{name: "profile"}, {name: "notifications"}],
    maxOperations: 3,
  });

  assert.deepEqual(result, {
    status: 200,
    executed: ["profile", "notifications"],
  });
});

test("S49 one HTTP request cannot execute an oversized operation batch", () => {
  const operations = Array.from({length: 5}, (_, index) => ({name: `report-${index + 1}`}));
  const result = runGraphqlBatch({operations, maxOperations: 3});

  assert.deepEqual(result, {status: 429, executed: []});
});
