// Copies the built CTF write-ups site (ctf-writeups/dist) into the landing
// page's static export (out/ctf-writeups) so both are served from ONE host.
import { cpSync, existsSync, rmSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "ctf-writeups", "dist");
const dest = resolve(root, "out", "ctf-writeups");

if (!existsSync(resolve(root, "out"))) throw new Error("out/ missing: run `next build` first.");
if (!existsSync(src)) throw new Error("ctf-writeups/dist missing: run `npm run build:ctf` first.");

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });
console.log(`Merged CTF site -> ${dest}`);
