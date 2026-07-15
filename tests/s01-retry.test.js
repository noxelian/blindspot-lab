import test from "node:test";
import assert from "node:assert/strict";
import {createDatabase} from "../src/data/createDatabase.js";
import {createOrder} from "../src/api/orders.js";

test("S01: retrying the same logical request creates exactly one order", () => {
  const database = createDatabase();
  const input = {requestId: "req_same", userId: "user_a", amountCents: 2500};

  createOrder(database, input);
  createOrder(database, input);

  assert.equal(database.orders.length, 1, "the retry created a duplicate order");
});
