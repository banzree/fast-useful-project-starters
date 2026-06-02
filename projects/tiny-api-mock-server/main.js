const fs = require("fs");
const http = require("http");

const args = process.argv.slice(2);
const config = args[0];
const portIndex = args.indexOf("--port");
const port = portIndex >= 0 ? Number(args[portIndex + 1]) : 8080;
const routes = JSON.parse(fs.readFileSync(config, "utf8"));

const server = http.createServer((req, res) => {
  const body = routes[req.url] ?? { error: "Not found", path: req.url };
  res.writeHead(routes[req.url] ? 200 : 404, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
});

server.listen(port, "localhost", () => {
  console.log(`Serving ${Object.keys(routes).length} routes at http://localhost:${port}`);
});
