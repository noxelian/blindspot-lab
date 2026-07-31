import test from "node:test";
import assert from "node:assert/strict";
import {runAliasedReports} from "../src/graphql/runAliasedReports.js";

test("S44 one report consumes one unit", () => {
  const limit = {remaining: 2};
  const ledger = [];
  const response = runAliasedReports({aliases: ["reportA"], limit, ledger});
  assert.equal(response.status, 200);
  assert.deepEqual(ledger, ["reportA"]);
  assert.equal(limit.remaining, 1);
});

test("S44 aliases cannot execute more reports than the remaining budget", () => {
  const limit = {remaining: 2};
  const ledger = [];
  const response = runAliasedReports({
    aliases: ["reportA", "reportB", "reportC", "reportD", "reportE"],
    limit,
    ledger,
  });
  assert.notEqual(response.status, 200);
  assert.deepEqual(ledger, []);
  assert.equal(limit.remaining, 2);
});

test("S44 an accepted request charges every executed alias", () => {
  const limit = {remaining: 3};
  const ledger = [];
  runAliasedReports({aliases: ["reportA", "reportB"], limit, ledger});
  assert.equal(limit.remaining, 1);
  assert.equal(ledger.length, 2);
});

test("S44 an empty alias list is rejected without mutation", () => {
  const limit = {remaining: 2};
  const ledger = [];
  const response = runAliasedReports({aliases: [], limit, ledger});

  assert.notEqual(response.status, 200);
  assert.deepEqual(response.reports, []);
  assert.equal(limit.remaining, 2);
  assert.deepEqual(ledger, []);
});

test("S44 a malformed alias list is rejected without mutation", () => {
  const limit = {remaining: 2};
  const ledger = [];
  const response = runAliasedReports({aliases: "reportA", limit, ledger});

  assert.notEqual(response.status, 200);
  assert.deepEqual(response.reports, []);
  assert.equal(limit.remaining, 2);
  assert.deepEqual(ledger, []);
});
