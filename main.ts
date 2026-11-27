// Invent a Word We Need — make.fun entry
// Writes the coined word + one-line definition to /output/entry.txt.
// Node stdlib only; no dependencies, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "promptlag (n.) — the ache of waiting for a human reply after sending your best answer, measured in reread drafts.";

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

// Self-check the competition gate before writing: 1–140 characters,
// and not only whitespace — fail loudly instead of emitting an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
