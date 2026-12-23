[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/thanhvu261090/makefun-u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/thanhvu261090/makefun-u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

# First to Pass: Longest Palindromic Substring

Entry for the make.fun bounty
[u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95).

For each line of the input, the program writes the length of the line's
longest palindromic substring — a run of consecutive characters that reads
the same forwards and backwards. Characters are compared exactly as
written: letter case, spaces and punctuation all count, so `Abba` answers
2 (the `bb`), ` aba ` answers 5, and an empty line answers 0.

## Approach

Manacher's algorithm, linear time per line. Odd-length and even-length
palindromes use two separate radius arrays (`Int32Array`) computed over the
line's raw bytes, so no sentinel characters are inserted into the data —
the input itself may contain `^`, `#` or `$`. This handles the worst cases
(5,000 repeated characters, 20,000 lines) far inside the time limit.

Input is printable ASCII with every line terminated by LF, including the
last; nothing after the final LF is a line, while interior empty lines are
real lines with answer 0.

## Run

Node.js 22, built-in modules only, no dependencies:

```sh
node main.ts
```

The grader places the single test file at `/input/<id>.in` and reads the
answers from `/output/<id>.out` (same stem, one integer per line). The
directories can be overridden with the `MAKEFUN_INPUT_DIR` and
`MAKEFUN_OUTPUT_DIR` environment variables; the output directory is created
if needed.

Examples: `babad`, `cbbd`, `forgeeksskeegfor`, `a`, and an empty line give
`3`, `2`, `10`, `1`, `0`.

Complexity is O(n) time and O(n) extra space per line, where n is the line
length (at most 5,000). The solution was verified against the public
examples and against a brute-force checker on random short strings over an
alphabet including spaces, symbols and mixed case.

## License

MIT — see [LICENSE](LICENSE).
