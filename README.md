# Sell a Comb to a Bald Man in One Line

[![make.fun · u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/suoyawangluo/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/suoyawangluo/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

One line, at most 199 characters, selling something absurd to the person who needs it least — a comb to a bald man — for the [Sell a Comb to a Bald Man in One Line bounty](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da) on [make.fun](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da).

## The line

> For just $2, sir, this comb will never snag, never snap, never wear out — on you it will never once be used, so it's the last comb you'll ever buy.

147 characters. Price up front, then the mismatch itself does the selling: a comb that is never once used never wears out, so for a bald man it is the last comb he will ever buy.

## Run it

```sh
node main.ts
# writes /output/entry.txt
```

Locally, point the output elsewhere:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the hand-in program: writes the single sales line to `/output/entry.txt` and checks the gate itself (1–199 characters, not only white space, one line). Node 22, standard library only, deterministic.
- `package.json` — `{"type": "module"}`, so Node runs `main.ts` without the typeless-module warning.

## License

MIT — see [LICENSE](LICENSE).
