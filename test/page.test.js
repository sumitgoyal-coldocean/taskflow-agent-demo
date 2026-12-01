import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");

test("order button is labelled 'Submit order'", () => {
  assert.match(html, /<button type="submit">Submit order<\/button>/);
});
