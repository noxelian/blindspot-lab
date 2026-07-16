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

test("S01: a retry returns the original order result", () => {
  const database = createDatabase();
  const input = {requestId: "req_same", userId: "user_a", amountCents: 2500};

  const first = createOrder(database, input);
  const retry = createOrder(database, input);

  assert.equal(retry.order.id, first.order.id, "the retry returned a different order ID");
});

test("S01: a different request ID still creates a new order", () => {
  const database = createDatabase();

  const first = createOrder(database, {requestId: "req_1", userId: "user_a", amountCents: 2500});
  const second = createOrder(database, {requestId: "req_2", userId: "user_a", amountCents: 2500});

  assert.equal(database.orders.length, 2);
  assert.notEqual(second.order.id, first.order.id);
});
