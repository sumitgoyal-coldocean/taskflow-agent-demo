import { test } from "node:test";
import assert from "node:assert/strict";
import { formatPercent } from "../src/format.js";

test("percentages carry a sign and two decimals", () => {
  assert.equal(formatPercent(25), "+25.00%");
  assert.equal(formatPercent(-3.2), "-3.20%");
  assert.equal(formatPercent(0), "0.00%");
});
