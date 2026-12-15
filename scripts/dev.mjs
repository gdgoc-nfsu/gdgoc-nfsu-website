// `dev`: landing page (Next, :3000) + CTF write-ups (Astro, :4321),
// both reachable from http://localhost:3000 (/ctf-writeups/ is proxied).
import { ctfDir, ensureCtfDeps, root, start } from "./pm.mjs";

await ensureCtfDeps();

const procs = [start(["run", "dev:landing"], root), start(["run", "dev:proxy"], ctfDir)];
const stop = () => procs.forEach((p) => p.kill());
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
procs.forEach((p) => {
  p.on("error", (e) => {
    console.error(e.message);
    stop();
  });
  p.on("exit", (code) => code !== 0 && code !== null && stop());
});
