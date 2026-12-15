import { ctfDir, ensureCtfDeps, run } from "./pm.mjs";
await ensureCtfDeps();
await run(["run", process.argv[2] ?? "dev"], ctfDir);
