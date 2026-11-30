import { mkdirSync, writeFileSync } from "node:fs";

// Fortune in One Breath — one-sentence fortune cookie wisdom for a person
// living in 2026. The program writes exactly one text to /output/entry.txt.
// Gate: UTF-8 text, 1-80 characters, not only whitespace.
const FORTUNE =
  "The feed will wait; your attention is the one currency it cannot print.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
