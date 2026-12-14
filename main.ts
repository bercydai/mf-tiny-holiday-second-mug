import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const MAX_CHARS = 140;
const TINY_HOLIDAY =
  "Second-Best Mug Day: give your favorite cup the day off and pour today's drink into the weird souvenir mug at the back of the shelf.";

function assertValid(line: string): void {
  const charCount = [...line].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`Tiny holiday length ${charCount} outside 1..${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Tiny holiday must be a single line with no newline");
  }
}

function main(): void {
  assertValid(TINY_HOLIDAY);
  const dir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  const destination = resolve(dir, "entry.txt");
  writeFileSync(destination, TINY_HOLIDAY, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(destination, 0o644);
  }
}

main();
