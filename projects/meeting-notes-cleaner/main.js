const fs = require("fs");

function bucket(line) {
  const text = line.toLowerCase();
  if (line.includes("?")) return "Questions";
  if (["todo", "action", "follow up", "owner", "by "].some((word) => text.includes(word))) return "Action Items";
  if (["decided", "decision", "approved", "agreed"].some((word) => text.includes(word))) return "Decisions";
  return "Notes";
}

const sections = { Decisions: [], "Action Items": [], Questions: [], Notes: [] };
for (const raw of fs.readFileSync(process.argv[2], "utf8").split(/\r?\n/)) {
  const line = raw.replace(/^\s*[-*]?\s*/, "").trim();
  if (line) sections[bucket(line)].push(line);
}
for (const [title, lines] of Object.entries(sections)) {
  console.log(`\n## ${title}`);
  console.log(lines.length ? lines.map((line) => `- ${line}`).join("\n") : "- None captured");
}
