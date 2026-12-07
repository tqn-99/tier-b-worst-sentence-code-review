// The Worst Sentence in a Code Review — Tier B entry.
//
// The line is the sentence itself, nothing around it: a reviewer laying
// out the indictment in one breath. Three concrete exhibits, each one a
// thing a reviewer really looks at — the size of the diff, the pull
// request description, and the one test that changed — and the sting is
// in the last of them: the only test touched is the one that was failing.
// That is the fresh angle. It is not a stock complaint about code that
// does not compile or tests being somebody else's problem; it is the
// moment the reviewer notices the author edited the evidence instead of
// the bug. Spoken aloud, it sounds like a person across a desk, not a
// joke written for a stage.
//
// The program writes exactly this one sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 117 characters: inside the competition's 1–280 gate.
const SENTENCE =
  "The diff is 2,000 lines, the description says 'small fix', and the only test you changed is the one that was failing.";

// Guards, so a broken edit can never ship a gate-failing file: the entry
// must be a single non-empty line inside the 280-character gate.
if (SENTENCE.length < 1 || SENTENCE.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${SENTENCE.length}`);
}
if (SENTENCE.trim().length === 0 || SENTENCE.includes("\n")) {
  throw new Error("entry must be one non-empty line");
}
// No leading/trailing whitespace: the gate counts every character, and
// a stray space would only waste bytes and look sloppy on the Feed.
if (SENTENCE !== SENTENCE.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
