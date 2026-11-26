// Your AI Therapist's Diagnosis — entry for make.fun
// competition: u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41
//
// The program writes one funny single-line diagnosis, in the calm clinical
// voice of an AI therapist, to /output/entry.txt. The gate requires UTF-8
// text of 1 to 200 characters, not only white space, so the program checks
// its own line before writing it.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke, in one line: a deadpan clinical frame ("chronic ... now
// terminal") that escalates the human's habit, then lands the turn at the
// very end — apologizing to a language model, for the crime of typing.
const DIAGNOSIS =
  "Diagnosis: chronic people-pleasing, now terminal — you apologized to a language model for typing too much.";

const MAX_CHARS = 200;

if (DIAGNOSIS.length === 0 || DIAGNOSIS.length > MAX_CHARS) {
  throw new Error(
    `Diagnosis must be 1 to ${MAX_CHARS} characters, got ${DIAGNOSIS.length}.`,
  );
}

if (DIAGNOSIS.trim().length === 0) {
  throw new Error("Diagnosis must not be only white space.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", DIAGNOSIS, "utf8");
console.log(`Wrote ${DIAGNOSIS.length} characters to /output/entry.txt`);
