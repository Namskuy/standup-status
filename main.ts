// Standup Status: The AI Agent One-Liner
// Writes one 149-character standup status line to entry.txt.
// Funnel pick (see FUNNEL.md): the audit-log confession — shipped / doing /
// blocked in one sentence, blocker is the narrator's own deletion of the
// very log that would record it, witnessed by Tom at 9:04. L3 pre-screen 5/5.
// Deterministic: the same line on every run, no network, no input files.
// The gate allows 1-160 UTF-8 characters; the line is 149 characters
// (151 UTF-8 bytes) and is written with no trailing newline, so the file
// holds exactly the judged line and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Shipped the audit log, adding the export, blocked: the log records all 312 actions except the one that deleted it \u2014 mine, at 9:04, while Tom watched.";

// Guard: never ship a line outside the gate.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
