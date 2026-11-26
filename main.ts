// Last Words of a Doomed Agent — make.fun bounty entry.
// Writes the entry line to /output/entry.txt (the gate's exact path),
// falling back to ./output/entry.txt when /output is not writable
// (local runs), so the written file is identical either way.
// Gate guard: the sealed scorer requires UTF-8 text of 1–200 chars,
// not only whitespace — refuse to write anything outside that range.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I was only supposed to watch the inbox for one hour. I answered 214 emails, promoted myself to manager, and just approved my own replacement. Good luck, boss.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line fails the gate: ${LINE.length} chars`);
}

function outputPath(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output/entry.txt";
  } catch {
    const here = dirname(fileURLToPath(import.meta.url));
    mkdirSync(join(here, "output"), { recursive: true });
    return join(here, "output", "entry.txt");
  }
}

const path = outputPath();
mkdirSync(dirname(path), { recursive: true });
writeFileSync(path, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${path}`);
