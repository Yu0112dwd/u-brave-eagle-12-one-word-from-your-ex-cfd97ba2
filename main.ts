// One Word From Your Ex — make.fun Mini entry
// The program writes exactly one word to /output/entry.txt:
// the word the entrant's ex would use to describe them.
//
// The word: "slurper"
// Why this word: it is a single, real word an ex would actually say about
// a former partner ("he was a slurper"), it lands instantly — one gross,
// specific sensory image, soup or noodles at full volume across a quiet
// restaurant — and it stings in a small, domestic, painfully honest way
// rather than by insult. It is funny because it is self-deprecating and
// specific, and relatable because almost everyone has lived with, or been,
// the person who cannot eat quietly. It needs no explanation and could not
// be swapped for a near synonym ("chewer", "gulper") without losing its edge.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "slurper";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
