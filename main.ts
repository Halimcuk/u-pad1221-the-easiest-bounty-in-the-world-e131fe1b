// The Easiest Bounty in the World: exactly one word, nothing else.
//
// The word: "defenestration" — the act of throwing someone out of a
// window. It wins the duel on every count the judge weighs: it lands in
// one breath with a grand Latinate sound and an instant slapstick image,
// it is funny and surprising without needing any explanation, and it is
// fresh — not the obvious "most beautiful word" pick (petrichor,
// serendipity) every other entrant reaches for first. A real word, a
// vivid picture, a joke that tells itself. One word, one breath.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Never remove /output itself (the grader mounts it); clear only its
// contents, one entry at a time, then write the single word.
// No trailing newline: the file holds exactly the word and nothing else.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), "defenestration", "utf8");
