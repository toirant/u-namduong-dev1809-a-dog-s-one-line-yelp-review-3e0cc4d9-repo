// A Dog's One-Line Yelp Review
// make.fun bounty: u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9
// The program writes one short, funny Yelp review by a dog — stars and all —
// to /output/entry.txt (or $OUTPUT_DIR/entry.txt), exactly as the grader runs it.
//
// The review: one line, 1-200 characters, no control characters, valid UTF-8.
// Biscuit the dog rates the vet the way only a dog would: the smell was
// terrible, the treats were decisive, and the weigh-in was worth repeating.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The review itself. Dog logic first (smells, snacks), punchline last.
const REVIEW =
  "★★★★★ The vet smelled like fear and rubbing alcohol, but the receptionist slipped me three treats, so honestly? Five stars. Would get weighed again. — Biscuit";

const MAX_LENGTH = 200;

function validate(line) {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("review must be a non-empty string");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(`review is ${line.length} chars, over the ${MAX_LENGTH} limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("review must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("review must not be whitespace-only");
  }
  // The brief says "stars and all": the review must carry a star rating.
  if (!line.includes("★")) {
    throw new Error("review must include a star rating");
  }
  // No control characters (other than the line breaks already rejected).
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("review contains a control character");
    }
  }
  // Valid UTF-8 round-trip.
  const roundTrip = Buffer.from(line, "utf8").toString("utf8");
  if (roundTrip !== line) {
    throw new Error("review is not valid UTF-8");
  }
}

function main() {
  validate(REVIEW);

  const outDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, REVIEW + "\n", "utf8");

  // Read it back and validate the artifact on disk, not just the constant.
  const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
  validate(written);
  if (written !== REVIEW) {
    throw new Error("written review does not match the review constant");
  }

  console.log(`Wrote ${written.length}-char review to ${outPath}`);
}

main();
