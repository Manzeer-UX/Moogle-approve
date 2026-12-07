const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const root = path.resolve(process.argv[2] || __dirname);
const PORT = 4599;
const TYPES = { ".svg": "image/svg+xml", ".html": "text/html; charset=utf-8", ".woff2": "font/woff2", ".zip": "application/zip", ".js": "text/javascript", ".md": "text/plain; charset=utf-8" };

http.createServer((q, r) => {
  let p;
  try { p = decodeURIComponent(q.url.split("?")[0]); } catch { r.writeHead(400); return r.end("bad request"); }
  if (p.endsWith("/")) p += "index.html";
  const f = path.resolve(root, "." + path.posix.normalize("/" + p));
  // Only serve files inside the gallery folder, and never dotfiles.
  const rel = path.relative(root, f);
  if (rel.startsWith("..") || path.isAbsolute(rel) || rel.split(path.sep).some((s) => s.startsWith("."))) {
    r.writeHead(403); return r.end("forbidden");
  }
  fs.readFile(f, (e, b) => {
    if (e) { r.writeHead(404); return r.end("not found"); }
    r.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream", "cache-control": "no-store" });
    r.end(b);
  });
}).listen(PORT, "0.0.0.0", () => {
  const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal).map((i) => i.address);
  console.log(`Gallery: http://localhost:${PORT}/`);
  for (const ip of ips) console.log(`Network: http://${ip}:${PORT}/`);
});
