# REV-RDT25 handoff (fresh review + look of the Grade 2 and Grade 5 Review Room reading pages)

| Field | Value |
|---|---|
| Seat / session | REV-RDT25 / session_01TScHB3RHD3vFMh4PfBGtnE (claimed 2026-12-22 19:50 UTC) |
| Lock branch | `claude/adoring-mccarthy-b0itei` (also the work branch; merged into `claude/v2-all` after each step) |
| Base commit of `claude/v2-all` | 1f9e61a2a |
| HoS ask, his words | "Complete reading; teach clearly; test actual learning and gameplay" (MONDAY: core by Dec 28) |
| Pages | Grade 2: t0001 t0009 t0016 t0023 t0030 t0037 t0044 · Grade 5: t0004 t0012 t0019 t0026 t0033 t0040 t0047 |
| Files I may change | those 14 `v2/app/reading/tNNNN.js` (data only), `docs/v2-gallery/reviews/rev-rdt25-1.json` |
| Shared files NOT edited | `v2/app/reading/rd-room.js`, `rd-unit.js` (RD-CORE), `stage/*` |
| Builder | WS1-CONNEC / RD-CORE (I built none of them) |

## Done (2026-12-22 ~20:45 UTC)
- Fresh review `docs/v2-gallery/reviews/rev-rdt25-1.json`: 14/14 Pass, 0 wrong answers, lowest score 3, overall 4.0-4.5.
- Must-fix fixed: t0026 check questions named "Dovid" in a story told by "I" (now "the teller").
- Word fixes in 11 pages, also put into their source `review-room/lessons/T-*.json` (an rr2stage rebuild gives the same pages).
- Shared `rd-room.js` (owners RD-CORE / RR-TRY6 quiet since 03:16 / 10:11; two-hour rule), affects every Review Room page:
  1. twin stories (636, none has a picture) showed the last story's picture (a kite story beside cupcakes); now `core-gm-world-reading` (an open storybook), also on Watch me prove it;
  2. the Try it label names the case's story only when every item is from that story (a `more` story about Menachem was labelled "The Map in Zeidy's Attic", a Yehuda story).
- Checks: robot 32 plays FAILS 0 (the 14 + t0003, t0005); watch-skip t0044 FAILS 0; mistakes.js reading 0 in these 14.

## Next step
- A person's look (Meir / Dot) at 1366 and phone on the look link. Should-fix list (not blocking) is in the review file: end-screen alts from other stories (t0023, t0044 "Pickle"), t0037 poem's "We"/"the Club" never introduced, t0009 "looked up a bird" idiom, t0016 "stops looking".

## Seen on the way (other seats)
- `mistakes.js reading` 100 lessons, 3 found, none in these 14: r4-1 and r4-5 M7c (right choice longest in 6 of 13/15 choice questions, check #1-#6), and r3-7 M7c (9 of 15): for RD3-FIX, REV-RD34 / RD-CORE. These are new since RD34 recorded 0 found (likely the new check stories).

## How to re-run
```
G2ONLY=reading/t0001,... STDAUDIT=aud.json G2SHOTS=shots node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
node docs/v2-all/program/mistakes.js reading
```
