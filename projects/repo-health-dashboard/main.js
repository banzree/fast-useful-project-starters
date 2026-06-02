const fs = require("fs");
const path = require("path");
const cp = require("child_process");

function walk(root, found = []) {
  for (const name of fs.readdirSync(root)) {
    if ([".git", "node_modules"].includes(name)) continue;
    const full = path.join(root, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, found);
    else found.push(full);
  }
  return found;
}

function hasAny(root, names) {
  return names.some((name) => fs.existsSync(path.join(root, name)));
}

function lastCommit(root) {
  try {
    return cp.execFileSync("git", ["-C", root, "log", "-1", "--format=%cr"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "unknown";
  }
}

const root = path.resolve(process.argv[2] || ".");
const files = walk(root);
const checks = {
  README: hasAny(root, ["README.md", "readme.md"]),
  License: hasAny(root, ["LICENSE", "LICENSE.md"]),
  Dependencies: hasAny(root, ["package.json", "pyproject.toml", "requirements.txt", "go.mod", "Cargo.toml"]),
  Tests: files.some((file) => /test|spec/i.test(path.basename(file))),
  "Git repository": fs.existsSync(path.join(root, ".git")),
};
const score = Math.round((Object.values(checks).filter(Boolean).length / Object.keys(checks).length) * 100);
console.log(`Health score: ${score}/100`);
console.log(`Last commit: ${lastCommit(root)}`);
for (const [name, passed] of Object.entries(checks)) console.log(`${passed ? "PASS" : "MISS"} ${name}`);
