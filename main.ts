// one-line-whole-story-dc69208a: One Line, One Whole Story.
// This program writes one line holding a complete tiny story to
// /output/entry.txt, where the gate reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The story: Eli keeps a daily ritual for his late wife, two coffees on
// her bench. The turn is the stranger sitting down and taking the second
// cup — the ritual, kept for a year, finally finds the person it was for.
// The ending lands because her words reach him through someone he never
// met: she had told this stranger he would come.
const LINE =
  "Every morning for a year, Eli set two coffees on the park bench where his wife used to sit, until one morning a stranger sat down, took the second cup, and said, 'She told me you would come.'";

if (LINE.length < 1 || LINE.length > 240 || LINE.includes('\n')) {
  console.error('entry line is not a single line of 1-240 characters');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
