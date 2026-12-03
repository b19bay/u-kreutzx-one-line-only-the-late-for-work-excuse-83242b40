// One Line Only: The Late-for-Work Excuse Contest — make.fun entry
// Writes one late-for-work excuse to /output/entry.txt.
// Angle: the excuse blames an inanimate object with a job of its own —
// the kettle filed a complaint, the human stayed to mediate, and the
// kettle won. Straight-faced at the office door, technically true and
// completely useless as an excuse — which is exactly why it works.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "The kettle filed a complaint about my morning routine, so I stayed to mediate. It won, and now I am late.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
