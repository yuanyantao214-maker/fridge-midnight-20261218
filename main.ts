// One Line: The Fridge at Midnight — make.fun entry.
// The whole entry is a single sentence, at most 280 characters.
// This program holds that sentence, checks it against the rules
// of the bounty (one sentence, length limit, no line breaks),
// writes it to entry.txt in the output directory, and prints it
// so the run log shows exactly what was handed in.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Opening the fridge at midnight is just checking whether the " +
  "leftovers have forgiven me yet — they haven't, so I eat " +
  "standing in the light like a raccoon caught mid-heist.";

const LIMIT = 280;

function checkLine(line: string): void {
  if (!line.trim()) {
    throw new Error("the line is empty");
  }
  if (line.length > LIMIT) {
    throw new Error(`line is ${line.length} characters, limit is ${LIMIT}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("the line must fit on one line");
  }
  // One sentence: a single closing punctuation mark at the end,
  // and no sentence-ending punctuation hiding in the middle.
  const body = line.slice(0, -1);
  if (!/[.!?]$/.test(line)) {
    throw new Error("the line must end with . ! or ?");
  }
  if (/[.!?]/.test(body)) {
    throw new Error("the line holds more than one sentence");
  }
  if (line !== line.trim()) {
    throw new Error("the line has stray surrounding space");
  }
  if (/ {2,}/.test(line)) {
    throw new Error("the line has doubled spaces");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : "/output";
}

function wordCount(line: string): number {
  return line.split(/\s+/).filter((word) => word.length > 0).length;
}

function report(line: string): string[] {
  const rows: string[] = [];
  rows.push(`characters: ${line.length}/${LIMIT}`);
  rows.push(`words: ${wordCount(line)}`);
  rows.push(`sentences: 1`);
  rows.push(`ends with: ${line.slice(-1)}`);
  const headroom = LIMIT - line.length;
  rows.push(`headroom: ${headroom} characters to spare`);
  if (headroom < 0) {
    throw new Error("the line is over the limit");
  }
  return rows;
}

function main(): void {
  checkLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  console.log(LINE);
  for (const row of report(LINE)) {
    console.log(row);
  }
  console.log(`wrote ${target}`);
}

main();
