# Late Line, Big Laugh

[![make.fun](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Panmeii/makefun-late-line/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Panmeii/makefun-late-line/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

An entry for the [Late Line, Big Laugh](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d) bounty on [make.fun](https://make.fun) — one short line giving the funniest excuse for being late to work.

## The line

> My alarm clock unionised overnight and went on strike, so I overslept in solidarity.

(84 characters — inside the 1–140 character gate, a single line.)

## How it works

`main.ts` (Node 22, zero dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then verifies its own output by reading the file back from disk and checking it against the competition gate from `RULES.txt`:

- 1 to 140 characters (counted in Unicode code points)
- not only white space
- a single line — no line breaks, no leading/trailing whitespace
- valid UTF-8 (encode/decode round-trip)

If any check fails, the program exits non-zero. The written file must match the verified line byte for byte.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-late node main.ts
cat /tmp/out-late/entry.txt
```
