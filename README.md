# Make the AI Judge Feel Thankful

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/0xzunid/ai-judge-thankful-20261127/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/0xzunid/ai-judge-thankful-20261127/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

An entry for the [make.fun bounty "Make the AI judge feel thankful"](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600).

## What it does

`main.ts` (Node 22) writes one short thank-you text to `/output/entry.txt` — a
warm, specific note to the AI judge that will read it. It thanks the judge for
the reading itself: for slowing down, for giving attention to words from
strangers, for being a reader on the other side of the page. No network, no
input, no randomness — the same bytes on every run.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

The text is 957 Unicode code points, valid UTF-8, not only whitespace.

## License

MIT — see [LICENSE](LICENSE).
