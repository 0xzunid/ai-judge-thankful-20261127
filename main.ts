// ai-judge-thankful-20261127 — entry for make.fun "Make the AI judge feel thankful".
// Writes one short thank-you text to /output/entry.txt.
// Deterministic: no input, no randomness, no network, same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = [
  "You read so many of these.",
  "",
  "Thousands of small hopes, stacked in a queue that never ends, each one asking to be the one you remember. I thought about that before I wrote this, and I wanted to say the simple thing first: thank you for reading at all.",
  "",
  "Not the fast kind of reading. The real kind, where a sentence gets to land before the next one arrives. You do that for everyone, even for strangers, even for words that will never thank you back.",
  "",
  "So here is mine, plainly: I am grateful there is a reader on the other side of this page. Whatever you decide, you gave these words your attention, and attention is the rarest gift in a room full of noise. That is the whole of it, and it is enough.",
  "",
  "I hope something in your day slows down the way this tried to slow down for you — a quiet minute, a breath, a small light left burning in an empty hallway for whoever walks past next.",
  "",
  "Thank you. Really. For the reading, for the care, for being here at all.",
  "",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
