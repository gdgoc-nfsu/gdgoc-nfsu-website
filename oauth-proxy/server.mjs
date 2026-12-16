// Minimal GitHub OAuth helper for Decap CMS, for self-hosting on your own VM.
// No dependencies (Node 20+). Implements the two endpoints Decap calls:
//   GET /auth      -> sends the editor to GitHub to sign in
//   GET /callback  -> gets the token and hands it back to the editor window
// Only people with WRITE access to GITHUB_REPO are let in, so the GitHub
// repo's collaborator list is the one and only list of editors.
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";

const env = (k, d) => process.env[k] ?? d;
const need = (k) => {
  const v = process.env[k];
  if (!v) { console.error(`Missing required setting ${k} (see .env.example)`); process.exit(1); }
  return v;
};

const CLIENT_ID = need("GITHUB_CLIENT_ID");
const CLIENT_SECRET = need("GITHUB_CLIENT_SECRET");
const REPO = need("GITHUB_REPO");                       // owner/name
const SITE_ORIGINS = need("SITE_ORIGINS").split(",").map((s) => s.trim().replace(/\/$/, ""));
const PUBLIC_URL = need("PUBLIC_URL").replace(/\/$/, ""); // e.g. https://gdg.example.edu/oauth
const SCOPE = env("GITHUB_SCOPE", "repo");              // use "public_repo" for a public repo
const PORT = Number(env("PORT", "8787"));
const HOST = env("HOST", "127.0.0.1");                 // 0.0.0.0 inside Docker
const GH = env("GITHUB_URL", "https://github.com");
const GH_API = env("GITHUB_API_URL", "https://api.github.com");

const STATE_COOKIE = "decap_oauth_state";
const page = (body, status = 200) => ({ status, html: `<!doctype html><meta charset="utf-8"><title>GDG editor login</title><body style="font-family:system-ui;max-width:32rem;margin:4rem auto;padding:0 1rem">${body}</body>` });

const send = (res, { status, html }, headers = {}) => {
  res.writeHead(status, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", ...headers });
  res.end(html);
};
const cookie = (req, name) =>
  (req.headers.cookie ?? "").split(/;\s*/).map((c) => c.split("=")).find(([k]) => k === name)?.[1];

const handoff = (kind, payload) => {
  const message = `authorization:github:${kind}:${JSON.stringify(payload)}`;
  return `<script>
(() => {
  const allowed = ${JSON.stringify(SITE_ORIGINS)};
  const message = ${JSON.stringify(message)};
  window.addEventListener("message", (e) => {
    if (!allowed.includes(e.origin)) return;      // only ever answer our own site
    window.opener.postMessage(message, e.origin);
    window.close();
  });
  window.opener.postMessage("authorizing:github", "*");
})();
</script><p>Signing you in…</p>`;
};
const deny = (msg) => page(`${handoff("error", { message: msg })}<h2>Not allowed</h2><p>${msg}</p>`, 403);

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, PUBLIC_URL);
    const path = url.pathname.replace(/\/+$/, "");

    if (path === "/auth") {
      const state = randomBytes(16).toString("hex");
      const q = new URLSearchParams({
        client_id: CLIENT_ID, scope: SCOPE, state,
        redirect_uri: `${PUBLIC_URL}/callback`,
      });
      return send(res, { status: 302, html: "" }, {
        location: `${GH}/login/oauth/authorize?${q}`,
        "set-cookie": `${STATE_COOKIE}=${state}; HttpOnly; SameSite=Lax; Path=/; Max-Age=600${PUBLIC_URL.startsWith("https") ? "; Secure" : ""}`,
      });
    }

    if (path === "/callback") {
      const code = url.searchParams.get("code");
      const state = url.searchParams.get("state");
      if (!code || !state || state !== cookie(req, STATE_COOKIE)) {
        return send(res, page("<h2>Login expired</h2><p>Close this window and try again.</p>", 400));
      }
      const tokenRes = await fetch(`${GH}/login/oauth/access_token`, {
        method: "POST",
        headers: { accept: "application/json", "content-type": "application/json" },
        body: JSON.stringify({ client_id: CLIENT_ID, client_secret: CLIENT_SECRET, code, redirect_uri: `${PUBLIC_URL}/callback` }),
      });
      const { access_token: token, error_description } = await tokenRes.json();
      if (!token) return send(res, deny(error_description || "GitHub did not return a token."));

      const api = (p) => fetch(`${GH_API}${p}`, { headers: { authorization: `Bearer ${token}`, accept: "application/vnd.github+json", "user-agent": "gdg-decap-oauth" } });
      const repoRes = await api(`/repos/${REPO}`);
      const repo = repoRes.ok ? await repoRes.json() : null;
      if (!repo?.permissions?.push) {
        const who = (await (await api("/user")).json()).login ?? "your account";
        console.log(`denied: ${who}`);
        return send(res, deny(`${who} doesn't have write access to ${REPO}. Ask a project admin to add you as a collaborator on GitHub, then try again.`));
      }
      const who = (await (await api("/user")).json()).login;
      console.log(`allowed: ${who} (${repo.permissions.admin ? "admin" : "editor"})`);
      return send(res, page(handoff("success", { token, provider: "github" })), {
        "set-cookie": `${STATE_COOKIE}=; Max-Age=0; Path=/`,
      });
    }

    send(res, page("<p>GDG editor login helper.</p>", 404));
  } catch (err) {
    console.error(err);
    send(res, page("<h2>Something went wrong</h2><p>Check the server log.</p>", 500));
  }
}).listen(PORT, HOST, () => console.log(`OAuth helper on ${HOST}:${PORT} for ${REPO}`));
