// SPDX-License-Identifier: MIT
// Fortune in One Breath — defense round: the champion line below won the
// pairwise judge tournament against the round-2 doomscrolling line (mean game
// score 0.70, margin 2 in both slot orders). The algorithm knows the pattern;
// only the reader knows what the pattern is for. The line is 67 characters:
// short enough for a paper slip, long enough to carry the whole reversal.
// Gate: UTF-8 text, 1-80 characters, not only whitespace, one sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "The algorithm knows your habits; only you know the life they serve.";

if ([...FORTUNE].length < 1 || [...FORTUNE].length > 80) {
  throw new Error(`fortune is ${[...FORTUNE].length} characters, gate is 1-80`);
}
if (!/\S/.test(FORTUNE) || (FORTUNE.match(/\./g) ?? []).length !== 1) {
  throw new Error("fortune must be a single non-blank sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
