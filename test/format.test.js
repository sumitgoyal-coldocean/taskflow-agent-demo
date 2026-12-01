import { test } from "node:test";
import assert from "node:assert/strict";
import { formatINR, formatPercent } from "../src/format.js";

test("rupee amounts use Indian digit grouping and two decimals", () => {
  assert.equal(formatINR(38500), "₹38,500.00");
  assert.equal(formatINR(1234567.5), "₹12,34,567.50");
  assert.equal(formatINR(999), "₹999.00");
  assert.equal(formatINR(0), "₹0.00");
  assert.equal(formatINR(-1234.5), "-₹1,234.50");
});

test("percentages carry a sign and two decimals", () => {
  assert.equal(formatPercent(25), "+25.00%");
  assert.equal(formatPercent(-3.2), "-3.20%");
  assert.equal(formatPercent(0), "0.00%");
});
