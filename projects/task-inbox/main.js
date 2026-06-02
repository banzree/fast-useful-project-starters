const fs = require("fs");
const os = require("os");
const path = require("path");

const db = process.env.TASK_INBOX_DB || path.join(os.homedir(), ".task_inbox.json");

function load() {
  return fs.existsSync(db) ? JSON.parse(fs.readFileSync(db, "utf8")) : [];
}

function save(tasks) {
  fs.writeFileSync(db, JSON.stringify(tasks, null, 2));
}

const [cmd, ...args] = process.argv.slice(2);
const tasks = load();

if (cmd === "add") {
  const title = args[0];
  const tags = args.flatMap((arg, index) => (arg === "--tag" ? [args[index + 1]] : [])).filter(Boolean);
  const id = Math.max(0, ...tasks.map((task) => task.id)) + 1;
  tasks.push({ id, title, tags, done: false, created: new Date().toISOString() });
  save(tasks);
  console.log(`Added #${id}`);
} else if (cmd === "list") {
  for (const task of tasks) console.log(`[${task.done ? "x" : " "}] ${task.id}: ${task.title} ${task.tags.map((tag) => `#${tag}`).join(" ")}`.trim());
} else if (cmd === "done") {
  const id = Number(args[0]);
  const task = tasks.find((item) => item.id === id);
  if (!task) throw new Error(`No task with id ${id}`);
  task.done = true;
  save(tasks);
  console.log(`Done #${id}`);
} else if (cmd === "plan") {
  console.log("Today:");
  tasks.filter((task) => !task.done).slice(0, 5).forEach((task, index) => console.log(`${index + 1}. ${task.title}`));
} else {
  console.log('Usage: node main.js add "Task" --tag github | list | plan | done <id>');
}
