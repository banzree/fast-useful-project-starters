const fs = require("fs");

function changedFiles(diff) {
  return [...diff.matchAll(/^\+\+\+ b\/(.+)$/gm)].map((match) => match[1]);
}

function inferType(files, diff) {
  const text = `${files.join(" ")} ${diff.slice(0, 1000)}`.toLowerCase();
  if (text.includes("test") || text.includes("spec")) return "test";
  if (text.includes("readme") || text.includes("docs") || text.includes(".md")) return "docs";
  if (text.includes("fix") || text.includes("bug") || text.includes("error")) return "fix";
  if (text.includes("style") || text.includes(".css") || text.includes(".scss")) return "style";
  return "feat";
}

function suggest(diff) {
  const files = changedFiles(diff);
  const type = inferType(files, diff);
  const scope = files[0]?.split("/")[0].replaceAll("_", "-") || "repo";
  const summary = files.length === 0 ? "update project files" : files.length === 1 ? `update ${files[0]}` : `update ${files.length} files`;
  return [`${type}(${scope}): ${summary}`, `${type}: ${summary}`, `chore(${scope}): refine implementation`];
}

const args = process.argv.slice(2);
const diffArg = args.indexOf("--diff");
const diff = diffArg >= 0 ? fs.readFileSync(args[diffArg + 1], "utf8") : fs.readFileSync(0, "utf8");
console.log(suggest(diff).join("\n"));
