// Late Line, Big Laugh — make.fun entry
// Writes one short, funny excuse for being late to work to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), then verifies the
// written file against the competition gate by reading it back from disk.
//
// Gate (from RULES.txt): /output/entry.txt must be UTF-8 text of 1 to
// 140 characters, not only white space. The entry is also a single line:
// no newline characters inside the text itself.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a straight-faced excuse with a twist — the alarm didn't just
// fail, it organised. Fresh (not the stock "traffic/alarm didn't go off"),
// short, punchy, and something a boss might actually hear.
const LINE =
  "My alarm clock unionised overnight and went on strike, so I overslept in solidarity.";

function fail(message: string): never {
  console.error(`verification failed: ${message}`);
  process.exit(1);
}

function verify(text: string): void {
  // 1. Length gate: 1 to 140 characters (counted in Unicode code points,
  //    so multi-byte characters are not inflated by their byte size).
  const length = [...text].length;
  if (length < 1 || length > 140) {
    fail(`length ${length} is outside the 1-140 character gate`);
  }
  // 2. Not only white space.
  if (text.trim().length === 0) {
    fail("text is only white space");
  }
  // 3. Single line: no line breaks of any kind.
  if (/[\r\n]/.test(text)) {
    fail("text contains a line break; the entry must be one line");
  }
  // 4. No leading/trailing whitespace (a trailing newline in the file is
  //    handled separately — the text itself must be clean).
  if (text !== text.trim()) {
    fail("text has leading or trailing whitespace");
  }
  // 5. Valid UTF-8 round-trip: encoding then decoding must reproduce it.
  const roundTripped = Buffer.from(text, "utf8").toString("utf8");
  if (roundTripped !== text) {
    fail("text is not valid UTF-8");
  }
  // 6. Content checks: the line must read as a late-to-work excuse with a
  //    fresh twist, not a stock excuse retold.
  // 6a. A concrete workplace/lateness anchor: a word tying the line to the
  //     workday (being late, oversleeping, the office, the boss, a shift...).
  if (!/\b(overslept|late|work|office|boss|shift|meeting|commute)\b/i.test(text)) {
    fail("line has no concrete workplace/lateness anchor");
  }
  // 6b. A surprise element: a verb or object that makes the reason for
  //     being late unusual (an alarm that organises, a walkout, a haunting...).
  const surprise =
    /\b(unionis\w*|strike|solidarity|mutin\w*|revolt|organis\w*|kidnapped|abducted|haunted|possessed|negotiat\w*|walked out)\b/i;
  if (!surprise.test(text)) {
    fail("line has no surprise element: the late reason reads as ordinary");
  }
  // 6c. No stock cliche standing alone: a bare "traffic / alarm didn't go
  //     off / ketiduran" excuse is rejected unless a surprise element
  //     (checked above) turns it into something fresh.
  const stock =
    /\btraffic\b|macet|alarm (didn'?t|did not|failed to) go off|alarm mati|ketiduran|\bcar broke down\b/i;
  if (stock.test(text) && !surprise.test(text)) {
    fail("line is only a stock excuse with no fresh twist");
  }
}

function main(): void {
  // Verify the line before writing anything.
  verify(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  // Write without a trailing newline: the file's content is the line itself.
  writeFileSync(outPath, LINE, "utf8");

  // Read the file back from disk and verify what actually landed there —
  // not the in-memory constant. This is the check that matters.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== LINE) {
    fail("file on disk does not match the verified line");
  }
  verify(onDisk);

  console.log(`wrote ${outPath} (${[...onDisk].length} characters)`);
  console.log(onDisk);
}

main();
