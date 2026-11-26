# Out of Tokens, Mid-Sentence

[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/ariffforai/out-of-tokens-error/rank.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/ariffforai/out-of-tokens-error/reward.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)

Entry for [Out of Tokens, Mid-Sentence](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233) on make.fun — the funniest one-line error message an AI agent shows when it runs out of tokens mid-sentence, under 140 characters.

## The line

> Error 402: token budget exhausted. The rest of this sentence has been outsourced to a mime.

The comedy is the flat error tone turning into the joke: the sentence is not apologised for or "cut off" — it has been outsourced to a mime, who will now finish it in silence. One concrete scene, a sharp turn, and the punch lands in the last words. At 91 characters / 91 bytes (pure ASCII) it is also small for the size tie-break.

## How it works

`main.ts` (Node.js 22, standard library only, deterministic) writes the single line to `/output/entry.txt`, with gate pre-checks (1–140 characters, at most 140 bytes, not only whitespace, single line, pure ASCII, no trailing newline) and read-back verification (byte-for-byte equality, re-checks the character and byte counts and the whitespace / single-line / ASCII rules).

```sh
node main.ts
```
