# REV-SKY-COMMAND-P4: fresh cold play of Sky Command patch 4 (`73a6e6581`, lab/sky1)

Reviewer: session_011zsETKcnCbpNDTD9c64vte (wrote none of Sky Command), lock `claude/claim-rev-sky-command`, 2026-12-24 22:10-22:35 UTC.
How: the exact commit built with `v2/build.js`, served locally, emulated Chromium (SwiftShader). NOT a person, NOT a Chromebook, no sound heard.
Runs: (1) 1366x768, Level 1, number keys, misses on purpose at questions 2 and 4; (2) 390x844 touch, tiles, miss at question 3;
(3) `?part=2` and `?part=4` at both sizes, screenshots every 5 s (2.5 s at the landing).

## Verdict: NOT PASSED (mechanics pass; scenery fails the flagship bar)

Mechanics (PASS): both full flights finished: 1366 23 of 25 first try, 3 stars, 1st, 269 s; 390 25 of 26, 3 stars, 1st, 253 s;
0 page errors. Watch me opens each part; a miss shows "You chose X" and the rows and the fact comes back; while he thinks
the card keeps the part's instruction ("Take your time. Drop the crates on the boat with the answer." seen at 390); at the
landing the wrong gates fade after his pick; end screen: stars, count, place, reward names with no stray full stop,
one gold next step ("Short check: open Level 2") and Fly again, flight buttons hidden. Patch 4's asks are met as written.

## MUST (scenery, seen at both sizes)
1. **The Sea Run: a flat tan straw-textured slab fills the right third of the screen** for the whole part (1366 and 390,
   every shot of `?part=2` and the full flights), plus a loose tan fragment at the bottom left at 1366. It reads as an
   unfinished block, not a coast. Same look as REV-G-HOVER's earlier MUST (a); patch 4's coast-wall change did not remove it.
2. **The Sea Run: a hard white horizontal line where the near water meets the painted sea** (about 48% down at 1366,
   45% at 390), across the whole width. A seam, not a shoreline.
3. **The Storm Race is the plain grey canyon of the Mountain Pass with a storm sky** (REV-G-HOVER's earlier MUST (b), still so):
   no rain, dark rock, lightning or cloud near him; only the sky and the eagles say "storm".

## SHOULD
- Landing (both sizes): the upper hillsides on both sides are washed by a pale lavender sheet with a sharp diagonal edge
  (distance fog on the tall walls); it looks like a glitch over the trees.
- Mountain Pass: smooth grey slopes and low-poly pillars; the plane on the Watch me pass hugs the right wall, small.
- Boats are small at 1366 (about 30 px) and the crates on them cannot be counted; the number labels carry the choice.
- Emulated fps at 1366 was 8-21 (SwiftShader, one browser); 390 34-41. Real Chromebook fps still unmeasured.
- 390 end screen: "Fly again" sits right against the gold button's shadow.

Owner: G-HOVER (session_015qUdtmpGrUMuMvnC96qe7r). MUSTs 1-3 are scene work in `v2/app/lab/sky1/` with approved art only.
