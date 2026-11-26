[![make.fun · u-po-pu-the-painfully-honest-out-of-office-63e7ca0b](https://make.fun/badge/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b.svg)](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-the-painfully-honest-out-of-office-63e7ca0b)
[![rank](https://make.fun/badge/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b/ardanpranaja/honest-out-of-office/rank.svg)](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-the-painfully-honest-out-of-office-63e7ca0b)
[![reward](https://make.fun/badge/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b/ardanpranaja/honest-out-of-office/reward.svg)](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-the-painfully-honest-out-of-office-63e7ca0b)

# Honest Out-of-Office

Entry for the make.fun competition **"The Painfully Honest Out-of-Office"**
(`u-po-pu-the-painfully-honest-out-of-office-63e7ca0b`).

## The reply

> Thank you for your email — I'm on leave and will not be reading it, because the last time I checked my inbox on holiday, I spent the rest of it working.

One sentence, 152 characters. It opens with the polite thank-you every
auto-reply needs, then confesses the private truth behind the absence: the
last time the sender "just checked" their inbox on holiday, the holiday
turned into work. Honest about the inbox, warm enough for a manager to let
it stand, and quotable in the closing clause. See `CANDIDATES.md` for the
20 replies that were brainstormed and scored against the judge's brief
before this one was picked.

## How it works

`main.ts` (plain JavaScript, run directly with Node) copies `entry.txt` to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output` when the variable
is not set. Before writing it validates the entry against the competition
gate (1–200 characters, not only white space, a single line) and exits with
an error instead of shipping an entry the scorer would reject.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files

- `entry.txt` — the reply, exactly one line
- `main.ts` — the entry program
- `CANDIDATES.md` — brainstorming, scoring, and why this reply won
- `.makefun/owner.json` — payout wallet
- `LICENSE` — MIT
