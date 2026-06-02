const fs = require("fs");

function arg(name, fallback = "") {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : fallback;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

const title = escapeHtml(arg("title", "Project"));
const description = escapeHtml(arg("description", "A useful project built fast."));
const github = escapeHtml(arg("github", "#"));
const output = arg("output", "portfolio.html");

fs.writeFileSync(output, `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>
    body { font-family: Inter, system-ui, sans-serif; margin: 0; color: #1d1f23; background: #f7f7f4; }
    main { max-width: 860px; margin: 0 auto; padding: 56px 24px; }
    h1 { font-size: 44px; margin-bottom: 12px; }
    p { font-size: 18px; line-height: 1.6; }
    a { color: #0f6b63; font-weight: 700; }
  </style>
</head>
<body>
  <main>
    <h1>${title}</h1>
    <p>${description}</p>
    <p><a href="${github}">View on GitHub</a></p>
    <h2>What it does</h2>
    <p>Add a short walkthrough, screenshots, and the problem this project solves.</p>
  </main>
</body>
</html>`);
console.log(`Wrote ${output}`);
