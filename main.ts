// SPDX-License-Identifier: MIT
// Restart Required to Update: The Honest One-Line Popup
// make.fun bounty u-bryanphan-restart-required-to-update-the-honest-one-38780de7
//
// A deterministic Node program: writes ONE brutally honest
// "Restart Required to Install Updates" popup line to /output/entry.txt
// (or to the path given as the first argument).
// No input, no network, no clock, no randomness — the same bytes on every run.
//
// The line: the popup knows exactly what it is about to destroy —
// 40 unsaved tabs, and the one that matters is a visa form being filled
// at 2:47 AM while mum stands behind you watching. The fake buttons
// ([Restart now] [Cry first]) sell the popup voice and the timing:
// it waited until the very last field.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Restart required to install updates. Your 40 unsaved tabs will close — including the 2:47 AM visa form your mum is standing behind you watching you finish. [Restart now] [Cry first]";

const MAX_CHARS = 199;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outputPath: string = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

// Read back and verify: the file must hold exactly the entry, byte for byte,
// so a second run can be proven identical by its sha256.
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt differs from ENTRY");
}
const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${ENTRY.length} chars to ${outputPath}`);
console.log(`sha256 ${sha256}`);
