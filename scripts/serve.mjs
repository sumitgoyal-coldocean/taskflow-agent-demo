// Serves dist/ on http://localhost:4173 — run `npm run build` first.
import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
http
  .createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    const path = normalize(join("dist", url.pathname === "/" ? "index.html" : url.pathname));
    if (!path.startsWith("dist")) return res.writeHead(403).end();
    try {
      const body = await readFile(path);
      res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" });
      res.end(body);
    } catch {
      res.writeHead(404).end("Not found");
    }
  })
  .listen(4173, () => console.log("http://localhost:4173"));
