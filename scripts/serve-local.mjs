// Serves the built site (out/) on :4005 and runs the GitHub login helper,
// proxying /oauth/* to it. Same layout as the Docker setup, no Docker needed.
//   node --env-file=.env scripts/serve-local.mjs
import { createServer, request } from "node:http";
import { spawn } from "node:child_process";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
const PORT = Number(process.env.SITE_PORT ?? 4005);
const OAUTH_PORT = 8787;
const SITE_URL = (process.env.SITE_URL ?? `http://localhost:${PORT}`).replace(/\/$/, "");

if (!existsSync(join(out, "index.html"))) {
  console.error("out/ not found: run `npm run build` first.");
  process.exit(1);
}

// GitHub login helper
const helper = spawn(process.execPath, [join(root, "oauth-proxy", "server.mjs")], {
  stdio: "inherit",
  env: {
    ...process.env,
    PORT: String(OAUTH_PORT),
    HOST: "127.0.0.1",
    SITE_ORIGINS: SITE_URL,
    PUBLIC_URL: `${SITE_URL}/oauth`,
  },
});
helper.on("exit", (code) => { console.error(`OAuth helper exited (${code})`); process.exit(code ?? 1); });
process.on("SIGINT", () => { helper.kill(); process.exit(0); });
process.on("SIGTERM", () => { helper.kill(); process.exit(0); });

const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain", ".yml": "text/yaml",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".gif": "image/gif", ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf",
  ".mp4": "video/mp4", ".map": "application/json",
};

const isFile = (p) => existsSync(p) && statSync(p).isFile();
const isDir = (p) => existsSync(p) && statSync(p).isDirectory();

const serve = (res, file, status = 200) => {
  res.writeHead(status, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
};

createServer((req, res) => {
  const url = new URL(req.url, SITE_URL);

  if (url.pathname.startsWith("/oauth/")) {
    const up = request(
      { host: "127.0.0.1", port: OAUTH_PORT, method: req.method, path: url.pathname.slice("/oauth".length) + url.search,
        headers: { ...req.headers, host: url.host, "x-forwarded-proto": "http" } },
      (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); },
    );
    up.on("error", () => { res.writeHead(502); res.end("OAuth helper not reachable"); });
    return req.pipe(up);
  }

  const rel = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
  const target = join(out, rel);
  if (!target.startsWith(out)) { res.writeHead(403); return res.end(); }

  if (isFile(target)) return serve(res, target);
  if (isDir(target)) {
    if (!url.pathname.endsWith("/")) { res.writeHead(301, { location: url.pathname + "/" + url.search }); return res.end(); }
    if (isFile(join(target, "index.html"))) return serve(res, join(target, "index.html"));
  }
  const notFound = join(out, "404.html");
  if (isFile(notFound)) return serve(res, notFound, 404);
  res.writeHead(404); res.end("Not found");
}).listen(PORT, () => console.log(`Site: ${SITE_URL}/   Editor: ${SITE_URL}/ctf-writeups/admin/`));
