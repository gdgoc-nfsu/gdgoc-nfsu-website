// Runs commands with the package manager that started this script
// (bun, pnpm, yarn or npm), so nothing here requires `npm` to be on PATH.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const ctfDir = resolve(root, "ctf-writeups");

const ua = process.env.npm_config_user_agent ?? "";
export const pm = ["bun", "pnpm", "yarn"].find((name) => ua.startsWith(name)) ?? "npm";
const win = process.platform === "win32";

export const start = (args, cwd) => spawn(pm, args, { cwd, stdio: "inherit", shell: win });

export const run = (args, cwd) =>
  new Promise((res, rej) => {
    const child = start(args, cwd);
    child.on("error", rej);
    child.on("exit", (code) =>
      code === 0 ? res() : rej(new Error(`${pm} ${args.join(" ")} exited with ${code}`)),
    );
  });

/** Installs the CTF site's dependencies once (or when forced, e.g. in CI builds). */
export const ensureCtfDeps = async (force = false) => {
  if (!force && existsSync(resolve(ctfDir, "node_modules"))) return;
  console.log(`Installing CTF site dependencies with ${pm}...`);
  await run(["install"], ctfDir);
};
