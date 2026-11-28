// One Word for the Boss — entry: "Meetingmancer"
//
// The word: a boss who conjures meetings out of thin air. One Slack ping
// and a whole afternoon of your calendar is gone — summoned, not scheduled.
// Funny because every office has one, true because the meeting could have
// been an email, and fresh next to the usual "Micromanager".
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Meetingmancer";

// The gate allows 1–30 UTF-8 characters; refuse to write anything else.
if (WORD.length < 1 || WORD.length > 30 || !WORD.trim()) {
  throw new Error(`word must be 1-30 non-blank characters, got ${WORD.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`Wrote ${WORD.length} characters to /output/entry.txt`);
