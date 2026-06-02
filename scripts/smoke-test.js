const cp = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const root = path.resolve(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "vibe-starters-"));

function run(args, options = {}) {
  cp.execFileSync("node", args, {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    ...options,
  });
}

function checkScripts() {
  for (const file of fs.readdirSync(path.join(root, "projects"), { recursive: true })) {
    if (file.endsWith("main.js")) run(["--check", path.join(root, "projects", file)]);
  }
}

function checkCommands() {
  const diff = "+++ b/projects/demo/main.js\n+console.log('hello')\n";
  const diffFile = path.join(tmp, "diff.txt");
  const notesFile = path.join(tmp, "notes.txt");
  const pngFile = path.join(tmp, "shot.png");
  fs.writeFileSync(diffFile, diff);
  fs.writeFileSync(notesFile, "Decision: ship it\nAction: write README by Friday\nAny blockers?\n");
  fs.writeFileSync(pngFile, Buffer.from("89504e470d0a1a0a0000000d494844520000000200000003", "hex"));

  run(["projects/readme-generator/main.js", ".", "--output", path.join(tmp, "README.generated.md")]);
  run(["projects/commit-message-helper/main.js", "--diff", diffFile]);
  run(["projects/bug-report-formatter/main.js", "Login button fails"]);
  run(["projects/repo-health-dashboard/main.js", "."]);
  run(["projects/meeting-notes-cleaner/main.js", notesFile]);
  run(["projects/screenshot-checklist/main.js", pngFile, "--context", "Smoke test"]);
  run(["projects/portfolio-page-generator/main.js", "--title", "Demo", "--description", "Demo project", "--github", "https://github.com/example/demo", "--output", path.join(tmp, "portfolio.html")]);
  run(["projects/local-file-organizer/main.js", root]);
}

checkScripts();
checkCommands();
console.log("Smoke tests passed.");
