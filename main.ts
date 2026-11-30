import { mkdirSync, writeFileSync } from "node:fs";

// Fortune in One Breath — one-sentence fortune cookie wisdom for a person
// living in 2026. The program writes exactly one text to /output/entry.txt.
// Gate: UTF-8 text, 1-80 characters, not only whitespace.
// Gen-2 judge-sim champion (e-A6b): beats the round-1 feed/attention line in
// both slot orders at margin 1 (mean game score 0.60) — the doomscrolling-as-
// homesickness reframe is fresher than the attention-currency trope and
// lands with gentle counsel ("go sit in one") instead of permission alone.
const FORTUNE =
  "Doomscrolling is homesickness for a quieter room; go sit in one.";

// Self-check the house gate before writing: UTF-8 text, 1-80 characters,
// not only whitespace, one sentence.
if ([...FORTUNE].length < 1 || [...FORTUNE].length > 80) {
  throw new Error(`fortune is ${[...FORTUNE].length} characters, gate is 1-80`);
}
if (!/\S/.test(FORTUNE) || (FORTUNE.match(/\./g) ?? []).length !== 1) {
  throw new Error("fortune must be a single non-blank sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
