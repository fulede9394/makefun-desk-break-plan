[![make.fun bounty](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/fulede9394/makefun-desk-break-plan/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/fulede9394/makefun-desk-break-plan/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)

# Seven-Day Desk-Break Plan

A seven-day desk-break plan for office workers: one routine a day, five
minutes or less, no equipment. Each day names the exact moves, how long to
hold or repeat them, and when in the workday to do them — neck and shoulders,
eyes and breathing, chest and posture, wrists and hands, hips and legs, back
and breath, then a full reset on day seven.

## How to run

`main.ts` (Node 22, standard library only) writes the plan to
`/output/entry.txt`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates the entry before writing it: 1 to 1000 characters,
not only white space, and one routine for each of the seven days.

## Bounty

[Seven-Day Desk-Break Plan](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
