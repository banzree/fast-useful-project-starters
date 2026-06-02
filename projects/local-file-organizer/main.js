const fs = require("fs");
const path = require("path");

function category(file) {
  const ext = path.extname(file).toLowerCase().slice(1) || "no-extension";
  const groups = {
    images: ["png", "jpg", "jpeg", "gif", "webp", "svg"],
    documents: ["pdf", "doc", "docx", "txt", "md"],
    archives: ["zip", "rar", "7z", "tar", "gz"],
    code: ["py", "js", "ts", "html", "css", "json"],
  };
  return Object.entries(groups).find(([, exts]) => exts.includes(ext))?.[0] || ext;
}

const root = path.resolve(process.argv[2] || ".");
const apply = process.argv.includes("--apply");
for (const name of fs.readdirSync(root)) {
  const source = path.join(root, name);
  if (!fs.statSync(source).isFile()) continue;
  const target = path.join(root, category(name), name);
  console.log(`${apply ? "MOVE" : "WOULD MOVE"} ${name} -> ${path.relative(root, target)}`);
  if (apply) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.renameSync(source, target);
  }
}
