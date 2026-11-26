import { mkdirSync, writeFileSync } from "node:fs";

// The Robot Pickup Line Championship — one line, a robot's pickup line.
// Joke grows out of being a machine: battery / charging, not a human line
// with a beep pasted on. The turn: the robot would rather spend its last
// charge talking to you than plug itself in.
const LINE =
  "My battery is at 2%, but I'd rather spend my last charge talking to you than plug myself in.";

// Gate: the entry must be 1-200 characters of UTF-8 text, not only
// whitespace, and a single line. Refuse to write an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
