// Minimal lint: every JS file must parse, and no stray console.log in src/.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const roots = ["src", "scripts", "test"];
const files = [];
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(m?js)$/.test(entry)) files.push(path);
  }
};
roots.forEach(walk);

let failed = false;
for (const file of files) {
  const check = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (check.status !== 0) {
    failed = true;
    console.error(`✖ ${file}\n${check.stderr}`);
  }
  if (file.startsWith("src") && /console\.log\(/.test(readFileSync(file, "utf8"))) {
    failed = true;
    console.error(`✖ ${file}: remove console.log before committing`);
  }
}

if (failed) process.exit(1);
console.log(`✔ lint passed (${files.length} files)`);
