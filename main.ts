import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Out of Tokens, Mid-Sentence — u-kiencx-out-of-tokens-mid-sentence-00f60233
// One line: the error message an AI agent shows when it runs out of tokens
// mid-sentence. The comedy is the flat error tone turning into the joke:
// the sentence is not apologised for or "cut off" — it has been outsourced
// to a mime, who will now finish it in silence. Concrete scene, sharp turn,
// punch in the last words, nothing padded.
const ENTRY =
  "Error 402: token budget exhausted. The rest of this sentence has been outsourced to a mime.";

// Gate pre-checks: 1-140 characters, not only whitespace, single line,
// pure ASCII (the tie-break is on bytes, so ASCII keeps bytes == chars).
const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (bytes > 140) {
  throw new Error(`entry must be at most 140 bytes for the size tie-break, got ${bytes}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!/^[\x00-\x7F]*$/.test(ENTRY)) {
  throw new Error("entry must be pure ASCII");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verification: the file must match the entry byte for byte,
// and the re-read text must pass the same gate checks.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the entry");
}
const readChars = [...readBack].length;
const readBytes = Buffer.byteLength(readBack, "utf8");
if (readChars < 1 || readChars > 140) {
  throw new Error(`read-back must be 1-140 characters, got ${readChars}`);
}
if (readBytes > 140) {
  throw new Error(`read-back must be at most 140 bytes, got ${readBytes}`);
}
if (readBack.trim().length === 0 || readBack.includes("\n") || readBack.includes("\r")) {
  throw new Error("read-back failed the whitespace / single-line check");
}
if (!/^[\x00-\x7F]*$/.test(readBack)) {
  throw new Error("read-back failed the pure-ASCII check");
}
console.log(`wrote ${chars} characters (${bytes} bytes) to /output/entry.txt`);
console.log(`verified: read-back matches, ${readChars} characters (${readBytes} bytes), single line, no trailing newline`);
