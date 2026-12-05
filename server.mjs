import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "public");
const port = Number(process.env.PORT || 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith("/")) pathname += "index.html";

    const filePath = path.join(root, pathname);
    if (!filePath.startsWith(root)) {
      res.writeHead(403).end("Forbidden");
      return;
    }

    let stat;
    try {
      stat = fs.statSync(filePath);
    } catch {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(
        `<!doctype html><meta charset="utf-8"><title>Not found</title>
         <body style="font-family:system-ui;background:#f6efe1;color:#1f2740;display:grid;place-items:center;height:100vh;margin:0">
         <div style="text-align:center"><p style="letter-spacing:.2em;font-size:11px;text-transform:uppercase;color:#a8433a">404</p>
         <h1 style="font-family:Georgia,serif;font-weight:500">This letter went astray.</h1>
         <p><a href="/" style="color:#a8433a">Back to the gifts</a></p></div></body>`
      );
      return;
    }

    if (stat.isDirectory()) {
      res.writeHead(302, { Location: pathname.replace(/\/?$/, "/") });
      res.end();
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": types[ext] || "application/octet-stream",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    res.writeHead(500).end("Server error");
    console.error(err);
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Long Distance Gifts clone running at http://localhost:${port}`);
});
