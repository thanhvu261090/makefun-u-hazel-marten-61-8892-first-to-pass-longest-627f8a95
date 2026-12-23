// First to Pass: Longest Palindromic Substring
//
// For each input line, write the length of its longest palindromic
// substring (contiguous). Characters are compared exactly as written:
// letter case, spaces and punctuation all count.
//
// Algorithm: Manacher's algorithm, linear time per line. Odd-length and
// even-length palindromes are handled with two separate radius arrays
// over the line's bytes, so no sentinel characters are inserted into the
// data (input may itself contain ^, # or $).
//
// I/O: the grader puts the single test file at /input/<id>.in and expects
// answers at /output/<id>.out. MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR
// override those directories. Input is printable ASCII, every line ends
// with LF (including the last); an empty line is a line whose answer is
// 0, and nothing after the final LF is a line.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Length of the longest palindromic substring of buf[start .. start+len).
function longestPalindrome(buf: Buffer, start: number, len: number): number {
  if (len <= 1) return len;
  let best = 1;

  // Odd palindromes: d1[i] = radius count, palindrome is
  // [i - d1[i] + 1, i + d1[i] - 1], length 2*d1[i] - 1.
  const d1 = new Int32Array(len);
  let l = 0;
  let r = -1;
  for (let i = 0; i < len; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < len &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    const cur = 2 * k - 1;
    if (cur > best) best = cur;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // The whole line is already an odd palindrome; nothing can beat it.
  if (best === len) return best;

  // Even palindromes: d2[i] = radius, palindrome is
  // [i - d2[i], i + d2[i] - 1], length 2*d2[i].
  const d2 = new Int32Array(len);
  l = 0;
  r = -1;
  for (let i = 0; i < len; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < len &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    const cur = 2 * k;
    if (cur > best) best = cur;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

function main(): void {
  const inputDir: string = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  const entries: string[] = readdirSync(inputDir).filter((name: string) =>
    name.endsWith(".in"),
  );
  if (entries.length === 0) return;
  const inName: string = entries[0];
  const stem: string = inName.slice(0, -".in".length);

  const data: Buffer = readFileSync(join(inputDir, inName));

  // Split into lines at LF bytes. Every line is LF-terminated, so the
  // piece after the final LF is not a line and is dropped; interior and
  // trailing empty lines before that final LF are real lines.
  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      const len: number = i - lineStart;
      answers.push(String(longestPalindrome(data, lineStart, len)));
      lineStart = i + 1;
    }
  }
  // If the file somehow does not end with LF, treat the remainder as a
  // final line rather than dropping it.
  if (lineStart < data.length) {
    answers.push(
      String(longestPalindrome(data, lineStart, data.length - lineStart)),
    );
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(
    join(outputDir, stem + ".out"),
    answers.length === 0 ? "" : answers.join("\n") + "\n",
  );
}

main();
