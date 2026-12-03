// Drama Queen Houseplant — make.fun bounty
// u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// The entry is one line in the voice of a neglected houseplant.
// Gate: /output/entry.txt must be UTF-8 text, 1-140 chars, not only whitespace.
// Judge weighs, in order: on-subject complaint, stakes (betrayal / doom /
// wounded dignity / accusation), humour (deadpan, absurd precision, a turn
// at the end), one clear voice, freshness. Puns alone lose.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line: accusation + betrayal + absurd precision + a turn at the end.
// The owner watered the one plant that cannot even drink — the plastic one —
// while the living plant goes thirsty. Fresh angle, one wounded voice.
const ENTRY =
  "You watered the plastic plant on the shelf. It doesn't even drink — and it still drank before me.";

const MAX_CHARS = 140;

const text = ENTRY.trim();
if (text.length < 1 || text.length > MAX_CHARS) {
  throw new Error(
    `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
  );
}
if (!/\S/.test(text)) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

// Read back and verify the file on disk is exactly the gated text:
// a silent truncation or encoding slip must fail loudly, not ship.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== text) {
  throw new Error("entry.txt on disk does not match the gated entry text");
}
if ([...onDisk].length > MAX_CHARS) {
  throw new Error("entry.txt on disk exceeds the 140-character gate");
}
console.log(`wrote /output/entry.txt (${text.length} chars)`);
console.log(text);
