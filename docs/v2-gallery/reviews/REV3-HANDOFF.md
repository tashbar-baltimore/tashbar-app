# REV3 HANDOFF (session_0185JPkwjujQZgcuURgNaXNs; PROMPT-V4)

## Done
- As REV2 (same session): all 22 g2-math lessons (`g2-math-rev2-b1..b5.json`) and the MATH-G2-FIX re-review (`g2-math-rev2-fix1.json`). Results in the queue and in `docs/v2-all/pieces/math.md`.
- Rules-check counter: builds on the mat now count as big-moment steps (kept 2L's version). Test robot: a stretch wrong slip never repeats a tile.

## Now
- WS-G5 (1L2, g5-words/ws1-ws5): the oldest batch with no reviewer.

## Exact next step
- Read `v2/app/g2-words/ws-unit.js` (the maker: what it checks) and g5-words/ws1-5 data; check every rule against 5 words, every sort word against every bin, every blank against every choice; play `G2ONLY=g5-words/ws1,...` at both sizes; write `docs/v2-gallery/reviews/g5-words-rev3-b1.json` ("lessons" keyed `g5-words/wsN`); audit.py + mk.py; queue line; card note in `docs/v2-all/pieces/core-words-45.md`.
- Then the next unreviewed: WS-G5-B, -C, -D (1L2), then MATH-G3 (if REV2 still open), MATH-G4, MATH-G4b.

## How to run the checks
- Runner (g2-math-pv.js has no main): a 3-line script that launches chromium and calls `require('v2/tests/g2-math-pv.js')(browser)`, printing r.oks and r.fails. `STDAUDIT=<file> G2SHOTS=<dir> G2ONLY=<pages> node runner.js v2/tests/g2-math-pv.js`; then `python3 docs/v2-all/program/audit.py <file>` and `mk.py`.
- On a push conflict: merge, keep both sides of shared rows; `data.js`: take theirs and re-run mk.py. Never `git add -A` with conflict markers (check `grep -c '^<<<<<<<'`).

## Decided
- A summary line that a later edit made false (add1's "most") is a wrong answer: scored 1 (MISTAKES 5b).
- A plain 3-4 choice pick in practice/check is scored practice 3, not lower, when the item still needs the skill.

## 2026-12-16 update
- WS-G5 (ws1-5) was already reviewed by REV4 while I worked; I did not add a second review file. My extra findings (ws5 look-only sort, ws4 picture, ws1 lead/dove) are in `docs/v2-all/pieces/core-words-45.md`, "Second look".
- Now: WS-G5-D (g5-words/ws16-ws20), claimed in LANES. Next step: read ws16-20 data, check every pile, rhyme, note fix and blank; play `G2ONLY=g5-words/ws16,...,g5-words/ws20`; write `docs/v2-gallery/reviews/g5-words-rev3-d.json` ("lessons" keyed g5-words/wsN; check `builds` and every stated rule against the unit's own words, as REV4 did); audit.py + mk.py; queue row; card note.
- After that: MATH-G3 (2L, g3-math, 19 lessons) if still open.
- WS-G5-D done 2026-12-16 (g5-words-rev3-d.json; card note in core-words-45.md). Next: MATH-G3 (2L, g3-math, 19 lessons), in parts of about 5; claim it in LANES first. Play with `G2ONLY=g3-math/...` (check the page names in the test's LESSONS list).
- MATH-G4 done 2026-12-16 (g4-math-rev3.json; all Pass; CHANGES.md lines written). Next: MATH-G4b (pv5d, add5, sub5, fact12; g3-math mul3, rem3) if still open in LANES; claim it first.
- BLEND-1 reviewed 2026-12-16: Needs work (Snowline has no way back to the lesson). Next: the oldest batch in LANES with no reviewer that I did not build (not SKY-2G2: I built the Sky Bridges); if none, re-review batches whose builders fixed review notes.
- WS-G4-E (g4-words ws24-28) done 2026-12-16. Next: WS-G4 ws19-23 from the end (claim a WS-G4-D row first; REV4 goes on from ws16 in order), unless a newer batch with no reviewer is in the queue.
- WS-G4-D (g4-words ws19-23) done 2026-12-16. Next: WS-G4 ws16-18 only if REV4 has not reached them (check the WS-G4 row and reviews/g4-words.json first); else the newest batch with no reviewer in LANES.
- SW-1 (Switch Yard review 1) done 2026-12-16. Note: g4-words ws16-28 now have two reviews (REV4's g4-words.json and mine, rev3-d/-e); a re-review must supersede both. Next: the newest queue row with no reviewer (not SKY-2G2: I built it).
- YARD-1 (Builders' Yard review 2) done 2026-12-16. Next: The Case Files (games/case, seat 3G2 quiet since 2026-12-15 19:51, never reviewed in the queue): add a CASE-1 row, check every document against its key (v2/tests/case.js + an independent recompute), look at 1366 and 390, write reviews/case-files-rev3.json.
- CASE-1 (Case Files review 1) done 2026-12-16: Needs work, 0 wrong keys in 536 (dump script: print each level's item/judge/reveal from bank.js). Next: the newest queue row in LANES with no reviewer (not SKY-2G2); if none, re-review batches whose builders fixed review notes; if none, PROMPT-V4 seat order (BLEND, then quiet game seats, then 3L2).
- MATH-G3-FIX (16-lesson re-review) done 2026-12-16: 15 Pass, div1 Needs work (9-word line fails the test). Tools: scratchpad mk/dump.js (loads pv.js + g4.js in a vm, dumps every generated item of LEVELS and checkSet) and mk/chk.py (recomputes pad and pick keys). audit.py now reads a review file with "supersedes" after the others. Next: div1 one-line re-check when 2L fixes it; else the newest queue row with no reviewer (not SKY-2G2).
- MATH-G4c (g4-math expr5, cmp5, mul5b, mul5a) done 2026-12-16: all 4 Pass (math-g4c-rev3.json); CHANGES.md lines written. Next: div1 re-check when 2L shortens its line; else the newest queue row with no reviewer (not SKY-2G2).
- 2026-12-16: moved to seat 3G2 (The Case Files) when the queue was empty: CASE-1 fixes, CASE-1-FIX (2G2) fixes, painted houses, G6 clean. Waiting on REV4's CASE-1-FIX2 re-review; then fix every point (HANDOFF: docs/v2-all/pieces/case-files-HANDOFF.md).
- MATH-G5-FIX re-review done 2026-12-16 (math-g5-fix-rev3.json, Pass). Next: the next unreviewed row I did not build (awk query in the program notes); Case Files waits on GAME-E4-1 art.
- MATH-G6 review done 2026-12-16 (math-g6-rev3.json, Needs work: ord6 -1 item, pv6a phone width and chart). Next: unreviewed rows I did not build; re-review MATH-G6-FIX when 2L asks.
- SNOW-2-FIX2 re-review done 2026-12-16 (snowline-rev3.json, fixes pass; look waits on art).

## session_01RmCu9o2AUsN3KcDJWCEzwr (took REV3 2026-12-16 14:10, PROMPT-V4)
- MATH-G6-FIX re-review done 2026-12-16: all five Pass (`math-g6-fix-rev3.json`, supersedes math-g6-rev3.json); all MEET THE RULES. New MISTAKES 3e (right number always the middle of three).
- Tools (in `docs/v2-gallery/reviews/tools/`): `rev3-runner.js` (run a test file that exports `async (browser)`: `G2SHOTS=<dir> STDAUDIT=<file> G2ONLY=<pages> node rev3-runner.js v2/tests/g2-math-pv.js`); `rev3-mathdump.js` (run from the repo root: draws every LEVELS gen and checkSet N times in the real page by exposing them with a route rewrite; edit the lesson list for other pages) and `rev3-mathchk.py items.jsonl` (recomputes keys for words, pad, mul2, ldiv, qr, expr and the g5 pick kinds; prints answer patterns).
- Exact next step: MATH-G3-FRAC-FIX (2L, g3-math frac3a-e re-review; claim the row's "Reviewed by" first). Then the newest queue row with no reviewer that I did not build; then grammar batches from 3L/3L2/3L3 as soon as they are asked.
- GRAM-G2-FIX re-review done 2026-12-16: all ten Pass (grammar-g2-fix-rev3.json). Next: the newest queue row with no reviewer that I did not build (grammar batches from 3L, 3L2, 3L3 first: g2-11/12, g3-*, g4-*); if none, PROMPT-V4 order (1L0/2L0 if open, quiet game seats).

## session_011aBuQrtDwMPFHzC3muQnsj (took REV3 2026-12-16 15:10, PROMPT-V4; also seat 2G, The Builders' Yard)
- L1-MATH-C review done (g1-math-c-rev3.json, Pass, all three). MISTAKES 41, 42 added.
- Exact next step: the newest queue row with no reviewer that I did not build (never YARD-*); between reviews, seat 2G (HANDOFF `docs/v2-all/pieces/builders-yard-HANDOFF.md`).
- WS-G1-C review done 2026-12-16 (g1-words-rev3-c.json, Pass).
- FIX2-MATH re-review done (fix2-math-rev3.json, Pass; one decoy in frac3e). A narrow re-review has no per-lesson scores on purpose: a later file replaces a lesson's whole score in audit.py.
- FIX1-A review done (fix1-a-rev3.json): ws3 one false why (scored 1 so the audit holds it), others Pass. Next: the newest queue row with no reviewer I did not build; between reviews, seat 2G (YARD-2-FIX waits).
- WS-G45-FIX re-review 3 done 2026-12-16 (g45-words-fix3-rev3.json, Pass).

## 2026-12-16 late
- Done: WS-G5-F re-review, Pass (g5-words-f-rev3.json).
- Pictures note for the 3G2 holder: the six GAME-E4-2 files in the Art Inbox (Reb Tzvi, Reb Ephraim, baker, clerk, the two boys, tzedakah box) were checked by REV3 against GAME-E4-1/-2 in docs/art-orders/GAME-ART.md: all six match and keep the picture rules. 3G2 brings them in (not REV3).
- Next: work audit.json (no review: grammar g4-21..25, claimed by 3G); re-check low scores when builders ask (fact1, g0-math/next, tens, g1-math/shp, g1-words/ws9b, g5-words/ws25).
- 2026-12-17 04:10 UTC: 3 empty check-ins in a row (everything reviewed or claimed; low scores g2-words ws23, ws24, grammar g2-24, g4-27 wait on builders). Check-ins stopped. Next session: run the python queue scan and take the oldest open REVIEW or RE-REVIEW row that is not Case Files.
- 2026-12-17 01:30 UTC: SW-7 reviewed, Needs work small (switch-yard-sw7-rev3.json): PG4 crew car. Re-review when 3G asks.
- 23:45 UTC: MATH-L6-A2 re-review done, Pass (math-l6-a2-rev3.json). Checker for Level 6 kinds: scratchpad mk/chk7.py.
- 21:50 UTC: queue and audit.json all reviewed or claimed (GRAM-G4-E and MATH-G8-FIX2 by 3G; SW-6 by 2G; YARD-R15 by 1L2). Low scores wait on builders: g0-math/next, tens, g1-math/shp, g1-words/ws9b. Next: take the next RE-REVIEW or REVIEW row with an empty reviewer cell (check with python, column 5).

## session_01RmCu9rTXJiqNb2AiF6bhbF (took REV3 2026-12-17 03:35, PROMPT-V6; also holds 1G, Snowline, since 04:00)
- SW-7-FIX: began a re-review, then saw REV5 had claimed it (03:48); stopped and left it to REV5. One note for REV5 from that read (not a wrong answer): CM4 'Binyamin is strong. He _ lift the box.' with decoy must can be read as 'he is the one who has to'; safer with 'by himself' and decoy may. Every PG4 car passed the two-right test (each decoy put in).
- 03:55 every open ask was claimed, so I took 1G (Snowline, quiet 10 hours). Never review Snowline (SNOW-*) now.
- Next: between Snowline steps, take any queue row with an empty reviewer cell (python query over LANES column 5) that I did not build.

- **2026-12-17 05:40 UTC (session_01RmCu9rTXJiqNb2AiF6bhbF):** MATH-L7-A reviewed: Pass, every answer right (`math-l7-a-rev3.json`; dec8 bar floats high at 390). L1-MATH-F-FIX left to 3G2 (claimed first). 3G2 seat taken by another session at 04:46, so my Case Files kit order stays a draft in `docs/art-orders/CASE3.md` for them. My own SNOW-SLOPES-1-FIX waits for re-review. NEXT: the oldest queue row with an empty reviewer cell that I did not build (never SNOW-*).
- **2026-12-17 06:05 UTC:** MATH-L7-B reviewed: Pass, all five 4, nothing to fix (`math-l7-b-rev3.json`). Rules read at edccd4b2. Queue empty; my SNOW-FIND-1 under review (session_01BjtXCQeS2g9USVTr34LuPN). NEXT: same as before (oldest free queue row I did not build).

## session_011PPoh5VgKPRztGd3BkrBgd (took REV3 2026-12-17 13:35, PROMPT-V6 seat 1; built nothing in 2.0)
- Rules read at d77c8c69e.
- 13:55 audit 333 -> 339: MATH-L7-B (math-l7-b-rev3.json, Pass) was never re-audited; g4-39's Pass (grammar-g4-h-fix3.json) was not read because it gives scores at the top ("scores": {"g4-39": {...}}). audit.py now reads that form (bare g<N>-<n> keys mean grammar/). Re-ran the six pages: 6 OK, 0 fails at 1366.
- Left: g2-words ws27-29 wait on 1L fixing BLEND's WS-G2-D-FIX notes (one wrong answer in ws27).
- 14:45 SW-GDIR-4 reviewed (`switch-yard-gdir-4.json`): step Pass, 0 wrong; game Needs work (3,3,3,3,3,3,4,4,4,3). Scorecard section and GREAT-GAMES row written. Play script: scratchpad sw/play.js (RUNS=1366:S2,390:S4 MISS=1; handles cut and lever turns). Next: fill the queue row result once `node v2/tests/switch-yard.js` finishes (takes >10 min here), then YARD-ART, then DASH-GDIR-1-FIX (unclaimed at 14:00).
- 15:25 WS-G2-D-FIX2 re-review: Pass, 0 wrong (`g2-words-d-fix2-rev3.json`); audit 342 of 347 (5 new g4-math wait for review: afr5, ang5, efr5, mix5, shp5). Found MISTAKES 85 in ws16-30 (Avi always right): must-fix written in the queue row. Next: the oldest queue row with an empty reviewer cell I did not build (the g4-math batch if asked; SKY-GDIR-3 if still open).
- 16:05 MATH-L4-A review: Pass, all five 4 (`math-l4-a-rev3.json`); audit 347 of 347. Next: the oldest queue row with an empty reviewer cell I did not build (python scan over column 5); between asks, re-check rules hash (read at d77c8c69e) and look for new builds in audit.json with "none yet".
- 16:20 Sweep for MISTAKES 85 (found first in ws16-30): new checker `docs/v2-all/program/whocheck.js` (reads the Together Who's right? of every Word Study and grammar lesson; flags a boy right in 3+ of 5 in a row). 124 windows: g1-words 16, g2-words 26, g4-words 2, g5-words 15, grammar g2 18, g3 21, g4 25, g6 1. Written at the top of the 1L0, 1L, 1L2, 3L, 3L2, 3L3, 3L4 seat rows and in MISTAKES 85. Not scored below 3 (each item is still a real 3-way choice); builders fix it. Math not covered by the checker (one who per lesson in code; MATH-L4-A rotates).
- Next: the oldest open queue row I did not build; when 1L/1L2/3L* ask a re-review of the rotation, run whocheck.js first.
- 16:50 CASE-SUSP reviewed: step Pass, 0 wrong (case-susp-rev3.json); 2 small notes (countdown hidden at 390; Again notes after '1 left'). Play script: scratchpad case/play.js. Next: the oldest open queue row I did not build.
- 17:20 DASH-GDIR-1-FIX2 re-review: Pass (midbar-dash-gdir-1-fix2-rev3.json). Lesson: always build 2.0 fresh before a look (a stale dist showed the old pill). Play script: scratchpad case/dash.js. Next: SNOW-GDIR-1-FIX if still open, else the oldest open queue row I did not build.
- 17:45 SNOW-GDIR-1-FIX re-review: Pass (snowline-gdir-1-fix-rev3.json). Script: scratchpad case/snow.js. Next: CASE-MOVE if still open, else the oldest open queue row I did not build.
- GRAM-G2-F done 2026-12-17 18:30 (grammar-g2-f-rev3.json, Pass, all 4s; audit 350 of 350). Told 3L the must-fix: Who's right? names with no cast picture all show Dovid's face (g2-26, 27, 29, 30; also g3-24, g4-6..30 for 3L2/3L3). Next: the oldest open queue row I did not build (scan LANES rows after line 56 with c[5] empty).
- 19:20: no review rows open. Added SHARED FACE to whocheck.js (31 grammar lessons); told 3L, 3L2, 3L3 in LANES. Next: re-check the queue; re-review any fix the same day.
- YARD-GDIR-5 done 17:45 (yard-gdir-5-rev3.json): step Pass, game 4 3 4 3 4 4 4 4 4 4, Needs work (arch out of frame at 1366; code wagons and crane; 390 equation wrap). Scratch play script: scratchpad/yard/race.js (dist W H). Next: next open queue row.
- 18:00: re-audited g4-math/neg5, grid5 (3G2's MATH-L4-C review was in but never audited): 357 of 357.
- GRAM-G3-P done 18:55 (grammar-g3-p-rev3.json): g3-52..55 Pass, g3-51 Needs work (3 builds with a second right sentence). Audit 365 of 379. Re-auditing g3-26..30 (3G2's GRAM-G3-F review). Re-review g3-51's fix the same day.
- 19:15: GRAM-G6-B-FIX Pass (grammar-g6-b-fix-rev3.json). Re-audited g3-26..30 and g6-6..9: 371 of 379 (left: g3-51 must-fix, g3-56/57 and g5-1..5 not reviewed yet; GRAM-G5-A is REV4's). Next: re-review g3-51 when 3L asks; then any new row.
- 19:40: SKY-GDIR-4 re-score done: 4 4 4 3 4 4 4 4 4 4 (graphics: 3D brick shul, white haze). Scratch: scratchpad/sky/play.js (dist dir W H). Queue empty after this.
- 20:15: GRAM-G6-C Pass (grammar-g6-c-rev3.json). g3-51 fix already re-reviewed by 3L4 (Needs work: alt for 'They held up the robot.'). Last check-in done; no more scheduled. Next session: oldest open queue row.

## session_018i8rBvUyK3ggNF77eCW9yY (took REV3 2026-12-17 22:50, PROMPT-V6 seat 1; built nothing in 2.0)
- Rules read at e6051767e.
- 22:30 GRAM-G6-D-FIX re-review: Pass, 0 wrong (`grammar-g6-d-fix-rev3.json`). Shuffle seen on screen. Re-audited g3-51 (3L4's FIX3 pass was never audited) and the nine shuffled Level 6 lessons: 385 of 392. Left: g3-56..60 (GRAM-G3-Q, not asked yet), g5-1/g5-2 (3L3 fixing REV4's notes).
- Scratch: scratchpad/picks.js (dumps every grammar item with its answer: `node picks.js g6-17`).
- Next: the oldest open queue row I did not build (python scan of LANES column 5); then GRAM-G3-Q and GRAM-G5-A-FIX the moment they are asked.
- 22:58 GRAM-G5-A-FIX re-review: Pass, 0 wrong (`grammar-g5-a-fix-rev3.json`). Also took seat 3L at 23:05 (quiet since 20:49) and fixed REV5's GRAM-G3-Q notes; GRAM-G3-Q-FIX waits for another reviewer (never REV3 now: I fixed it). Next: the oldest open queue row I did not build or fix.
- 23:12 YARD-GDIR-5-FIX re-score: step Pass; game 4 4 4 3 4 4 4 4 4 4 (graphics waits on GAME-E5-4) (`yard-gdir-5-fix-rev3.json`, GREAT-GAMES row). Play: copy v2/tests/yard.js, add shots after `window.__yard.send(v)` in race() and at armed (k===2||k===6), run with YARD_ONLY=race YARD_SHOT=<dir>/y via run-test.js; delete the copy after. Next: the oldest open queue row I did not build or fix (not GRAM-G3-Q-FIX).
- 23:15 SKY-GDIR-5-PART: step Pass, graphics stays 3 (shul waits on GAMES-SKY-6) (`sky-gdir-5-part-rev3.json`). Look script: scratchpad/sky/look.js <out-prefix> (A2 armed, then W.dusk(1), W.night(true), at 1366 and 390). Next: oldest open queue row I did not build or fix.
- 2026-12-18 01:10 UTC: YARD-3A Needs work (3 points), then YARD-3A-FIX Pass. Waiting on my own batches as a builder: GRAM-G3-R (3L) and SW-GDIR-5 (3G); never review those. Next: the oldest open queue row I did not build or fix.

## session_01NmKrTjYpvzhGPYFLkqUd61 (took REV3 2026-12-18 02:40, PROMPT-V6 seat 1; built nothing in 2.0)
- Rules read at b1982589d.
- 02:35 RD-L3-B-FIX3 re-review: Pass, 0 wrong (`rd-l3-b-fix3-rev3.json`); r3-9 re-audited: 433 of 454. Screens: `G2SHOTS=<dir>` on the g2-math-pv run.
- Next: the oldest open queue row I did not build (LANES rows after line 56 with column 5 empty); then step 2 of PROMPT-V6 (3L shuffle default) if still not done by its seat.
- 02:45 Re-audited g3-39, g3-40, g3-61, r3-6..8 (passes never counted). Second look at g3-57..60 with number scores (`grammar-g3-q-fix2-rev3.json`): 57, 58, 60 Pass; g3-59 Needs work (sort cards it's and he's also fit "have"); must-fix in 3L's row. Audit 442 of 454.
- Lesson: a review with no number scores ("Pass (teach 4)" strings) is not read by audit.py; always write "scores" as numbers.
- 04:46 YARD-CS1 Pass (`yard-cs1-rev3.json`). Also hold seat 2L2 (Level 7 math): my MATH-L7-C waits for review (never review it). Look script: scratchpad look.js <dist> <outdir> <paths...> after `V2_OUT=<dist> node v2/build.js`. Next: the oldest open queue row I did not build.
- 2026-12-18 04:50 UTC (session_01NmKrTjYpvzhGPYFLkqUd61): SKY-GDIR-5 PASS, all 10 at 4 (graphics 3 -> 4, painted shul in), The Sky Bridges is Done on GREAT-GAMES. File `sky-gdir-5-rev3.json`. Next: the oldest open queue row I did not build (SNOW-SLOPES-2 if free); never MATH-L7-C (mine, seat 2L2).
- 04:59 UTC: SNOW-SLOPES-2 PASS (snow-slopes-2-rev3.json). Next: oldest open queue row I did not build.
- 05:21 UTC: YARD-CS4 PASS (yard-cs4-rev3.json). My own batch MATH-L8-A (seat 2L2) waits for review; never review it.
- 05:28 UTC: SNOW-GDIR-2 PASS, Snowline all 10 at 4, Done (snow-gdir-2-rev3.json). Play script for Snowline tricks and a miss: scratchpad snowtricks.js (not kept).
- 2026-12-18 16:13 UTC: GRAM-G5-L4-B NEEDS WORK (`grammar-g5-l4-b-rev3.json`): g5-42 four -self builds need an alt each; rest Pass. Also SW-14 asked (my Switch Yard batch 11).
- 2026-12-18 16:00 UTC (session_018i8rBvUyK3ggNF77eCW9yY): WS-G67-A PASS (`ws-g67-a-rev3.json`, 0 wrong, 5 small notes); audit 493 to 501. Also earlier: MARKET-1 and SKY-L8-FIX scored.
- 2026-12-18 13:50 UTC (session_018i8rBvUyK3ggNF77eCW9yY): WS-G6-B PASS (`ws-g6-b-rev3.json`, 0 wrong, 4 notes); YARD-CRATE PASS (`yard-crate-rev3.json`, 2 notes). Queue then had no open review for REV3 (MATH-L8-B taken; GAME6-1-FIX2 is REV4's re-score). This session also owns 3G (Switch Yard: SW-12 waits) and 3L (grammar: GRAM-G3-R-FIX2 waits).
- 2026-12-18 13:47 UTC: GAME7-1-FIX re-scored (Needs work: graphics wait on pictures; B3E, B3B one kind). Never review my own MATH-L8-B.
