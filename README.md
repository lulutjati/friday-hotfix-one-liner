# Friday 5 PM Hotfix: the sharpest one-line commit message

[![make.fun · u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/lulutjati/friday-hotfix-one-liner/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/lulutjati/friday-hotfix-one-liner/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

A make.fun entry for **“Friday 5 PM Hotfix: the sharpest one-line commit
message”** (`u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1`):
a program that writes the sharpest one-line commit message for a Friday
5 PM hotfix to `/output/entry.txt`.

## The message

> hotfix: revert 5 PM deploy, prod stable for the weekend

One line, 55 characters — inside the 1–100 gate. It says what the change
does (revert the 5 PM deploy) and why it is safe to ship on a Friday
evening (prod is stable for the weekend), in nine words. No hedging, no
explanation of what went wrong — a hotfix message at 5 PM on a Friday
has one job: make the next person on call relax.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Node 22.18+ (the grader runs Node 22.23.4). Deterministic, stdlib only,
no network, no secrets.

## Files

- `main.ts` — the entrypoint the grader runs; checks the message against
  the 1–100 gate and writes `entry.txt`.
- `BOUNTY.md` — the brief, mapped to the message, checklist by checklist.

## License

MIT — see `LICENSE`.
