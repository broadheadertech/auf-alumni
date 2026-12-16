#!/usr/bin/env node
/**
 * lint-error-copy.mjs
 *
 * Error messages are read by people at the worst moment, and they were the
 * least-reviewed strings in the codebase: 63 of them said some version of
 * "Failed". The text shown when the server supplies nothing better is exactly
 * the text a reader has least context for, so "Save failed" is the one place
 * a vague sentence costs most.
 *
 * The rules are about what a message must NOT be, not about house style:
 *
 *   - It must name what did not happen. "Failed", "Save failed", "Error",
 *     "Something went wrong" name an outcome and no subject.
 *   - It must not carry one of our identifiers. `videoUrl` means nothing to
 *     an alumna and tells an attacker where to look.
 *   - It must not depend on a glyph. The codebase already spells out
 *     "500 characters or fewer"; the same message elsewhere used a symbol.
 *
 * Checked in two places: the `errorText(err, "...")` fallback on the client,
 * and `message: "..."` inside a thrown ConvexError on the server.
 *
 * Exits 1 on a violation.
 */

import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { globSync } from "glob";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** Outcome without a subject. */
const VAGUE = [
  "failed",
  "error",
  "something went wrong",
  "an error occurred",
  "oops",
  "invalid",
  "unknown error",
  "try again",
];

/** "<verb> failed" with nothing else said. */
const BARE_FAILURE = /^[a-z ]{0,14}failed\.?$/i;

/** A camelCase identifier is ours, not the reader's. */
const IDENTIFIER = /\b[a-z]+[A-Z][a-zA-Z]*\b/;

/** Glyphs that do not survive every font and mail client. */
const GLYPHS = ["≤", "≥", "≠"];

const files = [
  ...globSync("src/**/*.{ts,tsx}", { cwd: root, ignore: ["src/test/**"] }),
  ...globSync("convex/**/*.ts", { cwd: root, ignore: ["convex/_generated/**", "convex/tests/**"] }),
];

const violations = [];
let checked = 0;

for (const rel of files) {
  const src = readFileSync(join(root, rel), "utf8");
  const lines = src.split("\n");

  const patterns = [
    /errorText\([^,]+,\s*"([^"]+)"\)/g,
    /message:\s*"([^"]+)"/g,
  ];

  for (const re of patterns) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(src)) !== null) {
      const text = m[1];
      checked += 1;
      const line = src.slice(0, m.index).split("\n").length;
      const at = `${rel}:${line}`;
      const lower = text.trim().toLowerCase().replace(/[.!]$/, "");

      if (VAGUE.includes(lower) || BARE_FAILURE.test(text.trim())) {
        violations.push(`${at}  "${text}" names an outcome but not a subject`);
      } else if (IDENTIFIER.test(text) && !/^[A-Z]/.test(text.match(IDENTIFIER)[0])) {
        violations.push(`${at}  "${text}" contains the identifier "${text.match(IDENTIFIER)[0]}"`);
      } else {
        const glyph = GLYPHS.find((g) => text.includes(g));
        if (glyph) {
          violations.push(`${at}  "${text}" uses "${glyph}"; spell it out instead`);
        }
      }
      void lines;
    }
  }
}

if (violations.length > 0) {
  console.error("Error-copy lint failed - a message must say what did not happen.");
  console.error("");
  for (const v of violations) console.error("  " + v);
  console.error("");
  console.error('Fix: name the subject - "Could not save the article", not "Save failed".');
  process.exit(1);
}

console.log(`lint:copy OK - checked ${checked} error messages, 0 vague.`);
