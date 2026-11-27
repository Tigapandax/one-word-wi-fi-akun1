// One Word for Your Wi-Fi — make.fun entry.
// Reads the one-word verdict from one-line.txt and writes it to
// /output/entry.txt, where the sealed scorer reads it (gate: UTF-8 text of
// 1-20 characters, not only white space; exactly one word).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "one-line.txt");
const word = readFileSync(sourcePath, "utf8").trim();

// Gate validation: 1-20 characters, not only whitespace, exactly one word.
// The word is written with no trailing newline: entry.txt is the word and
// nothing else, and on an exact tie the smaller text places first.
if (word.length < 1 || word.length > 20) {
  throw new Error(`entry must be 1-20 characters, got ${word.length}`);
}
if (/\s/.test(word)) {
  throw new Error(`entry must be exactly one word, got ${JSON.stringify(word)}`);
}
if (!/^[A-Za-z]+$/.test(word)) {
  throw new Error(`entry must be letters only, got ${JSON.stringify(word)}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, word, "utf8");

// Read it back: what lands on disk must be exactly the word we wrote.
const written = readFileSync(target, "utf8");
if (written !== word) {
  throw new Error("entry.txt does not match one-line.txt");
}

console.log(word);
