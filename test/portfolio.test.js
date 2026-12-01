import { test } from "node:test";
import assert from "node:assert/strict";
import { holdingValue, totalValue, totalCost, gainPercent, sortHoldings } from "../src/portfolio.js";

const holdings = [
  { symbol: "B", quantity: 2, avgCost: 10, price: 15 },
  { symbol: "A", quantity: 10, avgCost: 5, price: 4 },
];

test("holding value is quantity × price", () => {
  assert.equal(holdingValue(holdings[0]), 30);
});

test("totals add up every holding", () => {
  assert.equal(totalValue(holdings), 70);
  assert.equal(totalCost(holdings), 70);
});

test("gain % is measured against what was invested", () => {
  assert.equal(gainPercent(100, 125), 25);
  assert.equal(gainPercent(3200, 3850).toFixed(2), "20.31");
  assert.equal(gainPercent(200, 150), -25);
  assert.equal(gainPercent(0, 50), 0);
});

test("sorting by value puts the largest first", () => {
  assert.deepEqual(sortHoldings(holdings, "value").map((h) => h.symbol), ["A", "B"]);
});

test("sorting by symbol is alphabetical", () => {
  assert.deepEqual(sortHoldings(holdings, "symbol").map((h) => h.symbol), ["A", "B"]);
});
