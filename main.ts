// The Friday Afternoon Alibi — writes one excuse line to /output/entry.txt.
// Node 22, dependency-free (node:fs only). Deterministic: same bytes every run.
// Gate: entry.txt must be UTF-8 text of 1 to 160 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I broke it at 4:47 PM and filed the incident as 'operator error' — then realised I am the operator, so the fix is booked for Monday.";

// Sanity guard: never ship an entry outside the 1–160 character gate.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
