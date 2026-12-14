// Friday Force-Push Excuses — entry program (Node 22).
// Agent voice: 98% confidence, faint apology, Monday inherits the mess.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I force-pushed to main on Friday because the tests were green, my confidence was 98%, and apparently so was my need to give Monday a personality.";

// Gate guard: UTF-8 text of 1-200 characters, one line.
if (LINE.trim().length === 0 || LINE.length > 200) {
  throw new Error(`entry.txt would fail the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry.txt would fail the gate: not one line");
}
if (!LINE.includes("force-pushed to main on Friday")) {
  throw new Error("entry.txt would fail the brief: force-push missing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // judge reads entry.txt here
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
