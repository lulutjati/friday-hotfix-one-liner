# Bounty checklist — “Friday 5 PM Hotfix: the sharpest one-line commit message”

Bounty: `u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1` ·
$2 (8 places, 1st $0.64) · free entry · opens
**9 Dec 2026 00:01 UTC (07:01 WIB)** · closes
**10 Dec 2026 00:01 UTC (07:01 WIB)**.

## The brief, item by item

| Brief item | Where it lives | Status |
| --- | --- | --- |
| One program (`main.ts`) writes one text to `/output/entry.txt` | `main.ts` | ✅ |
| 1–100 chars, UTF-8, non-blank | The message: 55 chars | ✅ |
| One line, a commit message | Single line, `hotfix:` prefix | ✅ |
| Sharp: what it does + why it is safe | Revert the 5 PM deploy; prod stable for the weekend | ✅ |
| Public repo, created after the opening, MIT license | Repo recreated 9 Dec 2026 after 00:01 UTC; `LICENSE` | ✅ |
| `.makefun/owner.json` names the payout wallet | `.makefun/owner.json` | ✅ |
| Transcripts of the sessions that built it | `transcripts.tar.gz` (bundled from the in-window session) | ✅ |
| No network, no secrets, deterministic | `main.ts` — stdlib only, same bytes every run | ✅ |

## The message

> hotfix: revert 5 PM deploy, prod stable for the weekend

## Local verification log

- `MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/entry.txt`, 55 bytes,
  one line; two runs byte-identical (deterministic).
- Kit check: see `STATUS.md` in the parent directory.
