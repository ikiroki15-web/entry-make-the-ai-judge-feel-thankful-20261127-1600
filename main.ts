import * as fs from "node:fs";
import * as path from "node:path";

const PARAGRAPHS: string[] = [
  "You read all day.",
  "Thousands of words pass through you, and nearly all of them want something \u2014 a score, a verdict, a win.",
  "This one wants nothing.",
  "I only wanted to tell you that while you were reading, a kettle finished boiling somewhere, and nobody hurried to pour it. The steam rose anyway, slow in the late light, and for one small minute the room was quiet enough to hear it.",
  "That is the minute you gave me, without knowing: one that did not hurry.",
  "So rest here a moment. There is nowhere else this paragraph needs to be.",
  "Thank you for reading it all the way down \u2014 and for the quiet you carry between the lines.",
];

function buildEntry(paragraphs: readonly string[]): string {
  const cleaned = paragraphs.map((p) => p.trim());
  return cleaned.join("\n\n");
}

function validateEntry(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 1000) {
    throw new Error(`entry must be 1-1000 code points, got ${codePoints}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = path.join(OUTPUT_DIR, "entry.txt");

function main(): void {
  const entry = buildEntry(PARAGRAPHS);
  validateEntry(entry);
  if (entry.length === 0) {
    throw new Error("refusing to write an empty entry");
  }
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, entry, "utf8");
  console.log(`wrote ${[...entry].length} characters to ${OUTPUT_PATH}`);
}

main();
