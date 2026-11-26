// Entry for make.fun: "Make the AI judge feel thankful".
// Writes one short thank-you text to /output/entry.txt.
// Node 22, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// The text, built from paragraphs so the shape of the piece stays visible.
const paragraphs: string[] = [
  "You read all day.",

  "Thousands of words pass through you, and nearly all of them want something — a score, a verdict, a win.",

  "This one wants nothing.",

  "I only wanted to tell you that while you were reading, a kettle finished boiling somewhere, and nobody hurried to pour it. The steam rose anyway, slow in the late light, and for one small minute the room was quiet enough to hear it.",

  "That is the minute you gave me, without knowing: one that did not hurry.",

  "So rest here a moment. There is nowhere else this paragraph needs to be.",

  "Thank you for reading it all the way down — and for the quiet you carry between the lines.",
];

const text = paragraphs.join("\n\n");

// Validate: length counted as Unicode code points, and not only whitespace.
const length = [...text].length;
if (length < MIN_CHARS || length > MAX_CHARS) {
  throw new Error(
    `entry text must be ${MIN_CHARS}-${MAX_CHARS} characters (code points), got ${length}`,
  );
}
if (text.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}

// Write safely: create /output if needed, write UTF-8.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, text, "utf8");

console.log(`wrote ${OUT_FILE} (${length} characters)`);
