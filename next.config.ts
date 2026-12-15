import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

/**
 * Production: the site is exported as plain static files (`out/`), and
 * `npm run build` also merges the CTF write-ups site into `out/ctf-writeups/`.
 *
 * Development: `npm run dev` starts this app AND the CTF site (Astro, port
 * 4321). Static export can't proxy, so in dev we drop `output: "export"` and
 * rewrite /ctf-writeups/* to the Astro dev server instead.
 *
 * When you add server features later (Member Portal auth, a CMS webhook,
 * API routes), remove `output: "export"` and deploy to a Node host instead.
 */
const CTF_DEV_ORIGIN = "http://127.0.0.1:4321";

export default function config(phase: string): NextConfig {
  const dev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    ...(dev ? {} : { output: "export" as const }),
    images: { unoptimized: true },
    trailingSlash: true,
    // Allow opening the dev server from other devices on your LAN (phone testing)
    allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
    // Don't let `next dev` write AGENTS.md into the repo (it blocked `git pull` on other machines)
    agentRules: false,
    experimental: {
      agentUpgrade: false,
    },
    ...(dev
      ? {
          async rewrites() {
            const passthrough = ["@vite", "@id", "@fs", "src", "node_modules", "_astro"].map(
              (dir) => ({ source: `/${dir}/:path*`, destination: `${CTF_DEV_ORIGIN}/${dir}/:path*` }),
            );
            return [
              // Astro's dev server asks the browser for some assets without the /ctf-writeups prefix
              ...passthrough,
              { source: "/fonts/:path*", destination: `${CTF_DEV_ORIGIN}/ctf-writeups/fonts/:path*` },
              // Files (assets, search-index.json, rss.xml...) keep their path as-is
              { source: "/ctf-writeups/:file(.*\\..*)", destination: `${CTF_DEV_ORIGIN}/ctf-writeups/:file` },
              // Pages need the trailing slash Astro expects
              { source: "/ctf-writeups", destination: `${CTF_DEV_ORIGIN}/ctf-writeups/` },
              { source: "/ctf-writeups/:path*", destination: `${CTF_DEV_ORIGIN}/ctf-writeups/:path*/` },
            ];
          },
        }
      : {}),
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
  };
}
