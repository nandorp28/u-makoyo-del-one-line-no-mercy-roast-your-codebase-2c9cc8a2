# One Line, No Mercy: Roast Your Codebase

[![make.fun](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![Rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/nandorp28/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![Reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/nandorp28/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

Entry for the [make.fun](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2) bounty "One Line, No Mercy: Roast Your Codebase" — one line, at most 180 characters, roasting a messy codebase with a real, specific flaw.

## The line

> I pushed a one-line typo fix Friday at 5 p.m., and by 5:04 my checkout page was apologizing to 40,000 customers in a language I don't speak.

(140 characters — one sentence, one clause pair, named antagonist: the checkout page; concrete cost: 40,000 customers.)

## Run

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`):

```sh
node main.ts
```

It writes only to the output directory and refuses to write an entry outside the 1–180 character gate.
