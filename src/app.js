import http from "node:http";

// Routes are kept in one table so new endpoints are a one-line change.
const routes = {
  "GET /health": () => ({ status: 200, body: { status: "ok" } }),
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
