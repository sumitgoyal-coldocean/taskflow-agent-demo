// Copies the static site into dist/ and checks every module it imports exists.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
cpSync("public", "dist", { recursive: true });
cpSync("src", "dist/src", { recursive: true });

const html = readFileSync("dist/index.html", "utf8");
const scripts = [...html.matchAll(/src="([^"]+\.js)"/g)].map((m) => m[1]);
const missing = scripts.filter((path) => !existsSync(`dist/${path}`));
if (missing.length) {
  console.error(`✖ build: missing ${missing.join(", ")}`);
  process.exit(1);
}
console.log("✔ build written to dist/");
