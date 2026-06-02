const fs = require("fs");
const path = require("path");

const LANG_BY_EXT = {
  ".py": "Python",
  ".js": "JavaScript",
  ".ts": "TypeScript",
  ".tsx": "TypeScript/React",
  ".jsx": "JavaScript/React",
  ".go": "Go",
  ".rs": "Rust",
  ".java": "Java",
  ".cs": "C#",
};

function walk(root, limit = Infinity, found = []) {
  for (const name of fs.readdirSync(root)) {
    if ([".git", "node_modules", "__pycache__", ".venv", "dist", "build"].includes(name)) continue;
    const full = path.join(root, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, limit, found);
    else found.push(full);
    if (found.length >= limit) return found;
  }
  return found;
}

function detectStack(root) {
  const stack = new Set();
  for (const file of walk(root)) {
    const lang = LANG_BY_EXT[path.extname(file)];
    if (lang) stack.add(lang);
  }
  if (fs.existsSync(path.join(root, "package.json"))) stack.add("Node.js");
  if (fs.existsSync(path.join(root, "pyproject.toml")) || fs.existsSync(path.join(root, "requirements.txt"))) stack.add("Python");
  return [...stack].sort();
}

function packageScripts(root) {
  const file = path.join(root, "package.json");
  if (!fs.existsSync(file)) return {};
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")).scripts || {};
  } catch {
    return {};
  }
}

function buildReadme(root) {
  const stack = detectStack(root);
  const scripts = packageScripts(root);
  const files = walk(root, 25).map((file) => path.relative(root, file).replaceAll("\\", "/"));
  const lines = [
    `# ${path.basename(root)}`,
    "",
    "## Overview",
    "",
    "Describe what this project does, who it is for, and why it exists.",
    "",
    "## Tech Stack",
    "",
    ...(stack.length ? stack : ["Unknown"]).map((item) => `- ${item}`),
    "",
    "## Getting Started",
    "",
    "```bash",
    "# Add install and run commands here",
    "```",
    "",
  ];
  if (Object.keys(scripts).length) {
    lines.push("## Available Scripts", "");
    for (const [name, command] of Object.entries(scripts)) lines.push(`- \`${name}\`: \`${command}\``);
    lines.push("");
  }
  lines.push("## File Overview", "", ...files.map((file) => `- \`${file}\``), "", "## License", "", "MIT");
  return lines.join("\n");
}

const args = process.argv.slice(2);
const repo = path.resolve(args[0] || ".");
const outputIndex = args.indexOf("--output");
const output = outputIndex >= 0 ? path.resolve(args[outputIndex + 1]) : path.join(repo, "README.generated.md");
fs.writeFileSync(output, buildReadme(repo));
console.log(`Wrote ${output}`);
