import http from "node:http";
import { readFileSync } from "node:fs";

const pkg = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);

// Routes are kept in one table so new endpoints are a one-line change.
const routes = {
  "GET /health": () => ({ status: 200, body: { status: "ok" } }),
  "GET /version": () => ({
    status: 200,
    body: { name: pkg.name, version: pkg.version },
  }),
};

export function createApp() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const handler = routes[`${req.method} ${url.pathname}`];
    const { status, body } = handler
      ? handler(url)
      : { status: 404, body: { error: "not found" } };

    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(body));
  });
}
