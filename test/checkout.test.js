import { test } from "node:test";
import assert from "node:assert/strict";
import { brokerage } from "../src/payments/checkout.js";

test("brokerage has a ₹20 minimum", () => {
  assert.equal(brokerage(1000), 20);
});

test("brokerage is 0.1% above the minimum", () => {
  assert.equal(brokerage(100000), 100);
});
