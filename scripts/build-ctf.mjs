import { ctfDir, ensureCtfDeps, run } from "./pm.mjs";
await ensureCtfDeps(true);
await run(["run", "build"], ctfDir);
