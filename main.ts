// One Packet, One Genius Upgrade — make.fun entry program (program/v1).
// Writes the single entry sentence to /output/entry.txt (or ENTRY_OUTPUT_PATH).
// Gate (sealed scorer): UTF-8 text, 1-180 characters, not only whitespace.
// Judge brief (chef judge, in order): one sentence <=180 chars naming the
// single best instant-noodle upgrade; genuinely delicious tastes/textures/
// smells; practical for a home cook in 1-2 cheap steps; concrete sensory
// detail; clear English with no wasted words.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "Sizzle 3 garlic cloves and 2 scallions 90 seconds in 3 tbsp oil, pour it smoking over drained noodles and toss until glossy, sweet-savory and Taipei night-market fragrant.";

// Self-validation against the sealed gate and the brief's hard rules.
// Any failure throws, so a broken line can never be written silently.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) throw new Error(`gate: ${chars} chars outside 1-180`);
  if (line.trim().length === 0) throw new Error("gate: only whitespace");
  if (line !== line.trim()) throw new Error("gate: edge whitespace wastes bytes");
  const periods = (line.match(/\./g) ?? []).length;
  if (periods !== 1 || !line.endsWith(".")) throw new Error("brief: exactly one sentence");
  // Anchor density: number + specific name + concrete time must all be present.
  for (const anchor of ["3 garlic cloves", "2 scallions", "90 seconds", "3 tbsp", "Taipei"]) {
    if (!line.includes(anchor)) throw new Error(`anchors: missing "${anchor}"`);
  }
  // Sensory triad for judge criterion 2: texture + taste + smell.
  for (const sense of ["glossy", "sweet-savory", "fragrant"]) {
    if (!line.includes(sense)) throw new Error(`sensory: missing "${sense}"`);
  }
  // Glance test: the opening must land the sizzle scene immediately.
  if (!line.startsWith("Sizzle 3 garlic cloves")) throw new Error("glance: weak opening");
  // Pure ASCII keeps the byte count equal to the character count (171).
  if (!/^[\x20-\x7e]+$/.test(line)) throw new Error("bytes: non-ASCII inflates size");
}

assertGate(ENTRY_LINE);

const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
// No trailing newline: exact ties break toward fewer bytes.
writeFileSync(outputPath, ENTRY_LINE, "utf8");
