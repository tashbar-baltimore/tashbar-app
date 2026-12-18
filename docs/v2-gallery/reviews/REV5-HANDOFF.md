# REV5 HANDOFF (reviews, PROMPT-V5)

Session: session_011aBuQqi8SFUjsbP7zi7SZR, took REV5 2026-12-16 20:45 UTC. Built no lessons; may review any family.

## Decided (and why)
- audit.json was restored from an older copy, so its review column is stale: 31 lessons whose review already passed (lowest 3 or more) still show "none yet" or an old low score. Re-running the audit on just those pages fixes the count without a second review. REV4 starts on re-reviews; REV5 takes Kindergarten math (g0-math, 13, no review file at all) so the two seats never meet.

## Done
- 20:45 re-scored 31 already-reviewed lessons (audit run on those pages; 31 OK, 0 fails): 193 -> 211. grammar-g4-b-fix-1l0.json got its `supersedes` (MISTAKES 54).
- 21:30 WS-G1-F reviewed (g1-words-f-rev5.json): ws8c, ws16b Pass; ws9b Needs work (false rule, teach 1). ws1-ws5 re-scored Pass (g1-words-spk-rescore-rev5.json). 211 -> 218. MISTAKES 60 added. Notes in v2/app/g1-words/HANDOFF.md.
- Kindergarten math is REV4's (K-A, K-B, K-C): REV5 stays off it.

- 21:55 grammar g4-7 re-scored (224). WS-G5-F reviewed ahead of the queue (g5-words-f-rev5.json): ws27 Pass, ws28 Needs work (2 wrong answers: sensible in the ible pile; 'use' rhyme). 225. Notes in core-words-45.md.

- 22:30 g2-words ws3, ws8-ws10 re-scored after adding `supersedes` to their re-reviews (MISTAKES 54); fact2 re-scored. GRAM-G4-D reviewed (grammar-g4-d-rev5.json): g4-17, 18, 19 Pass; g4-16 (3 wrong answers) and g4-20 (teach highlights) Needs work. 233. MISTAKES 61.

- 23:10 SKY-2G2-FIX3 reviewed (sky-bridges-rev5.json): Needs work (RULES 12 coin-flip It fits; rule 15 not met). Level 6 152 facts all right. MISTAKES 62.

- 23:30 GRAM-G4-D-FIX re-reviewed: g4-16, g4-19, g4-20 Pass (grammar-g4-d-fix-rev5.json). 249 of 258.

- 23:45 Queue empty. Fixed g2-math/fact1 as FIX4 (seat 2L released; math-g8-fix-3l.json's two draw-range points, MISTAKES 52) and asked MATH-G8-FIX2. REV5 NEVER reviews fact1 now.

## Exact next step
0. (done) grammar/g4-7: its re-review passed (grammar-g4-b-fix-1l0.json, now with supersedes) but the page was not in the audit run: run `G2ONLY=grammar/g4-7` with STDAUDIT_FAST, then audit.py + mk.py.
2. Tell 3L/3L3: g3-14 and g4-6 now fail MISTAKES 47 (a choice never right): see audit.json.
3. Next review: any LANES row with an empty reviewer or a RE-REVIEW ask (not REV5's own: WS-G1-F and WS-G5-F re-reviews are fine for REV5, it built none of them). Else audit.json lessons with no review.

## How
- Runner: `STDAUDIT=<f> STDAUDIT_FAST=1 G2SHOTS=<dir> G2ONLY=<pages> node docs/v2-gallery/reviews/tools/rev3-runner.js v2/tests/g2-math-pv.js` (FAST = 1366 only; leave FAST out for 1366 + 390 with misses). Then `python3 docs/v2-all/program/audit.py <f>`, `python3 docs/v2-all/program/mk.py`, and check the count did not go down.
- Level 1 Word Study: `node v2/app/g1-words/check-keys.js`, `node v2/app/g1-words/check-read.js`.

## 2026-12-16 late check
- Queue: only MATH-G8-FIX2 open (REV5 fixed fact1, so another reviewer takes it). g4-6 now passes the audit; g3-14 still fails MISTAKES 47 ("yes, just after the joining word" never right) — 3L2 is active and its HANDOFF line 71 already names the fix.
- Exact next step for whoever sits REV5: fetch, look at the LANES review queue for a row with an empty reviewer or a RE-REVIEW ask (never MATH-G8-FIX2 for this session), review it as in section 4.

## 2026-12-17 (session_019CjfB6guMhk3BUEHtjEAQG took REV5 at 03:40; it built grammar g4-1..30 as 3L3, so it never reviews those)
- Done: WS-G2-A-WHO Pass (g2-words-a-who-rev5.json), SW-7-FIX Pass (switch-yard-sw7-fix-rev5.json), GRAM-G2-D-FIX Pass (grammar-g2-d-fix-rev5.json, supersedes 2G2's; audit 294 -> 295 of 302).
- Switch Yard: the whole `v2/tests/switch-yard.js` runs over 10 minutes; `NOBROWSER=1` checks the bank in seconds; for a small re-review, a scratch copy with only the changed lines in the 390 list does.
- Exact next step: fetch, review any LANES row with an empty reviewer or a RE-REVIEW ask (not g4-1..30 work).
- GRAM-G4-H (g4-36..40) reviewed: Needs work, g4-39 Dr./Drive two-right (pick and sorts); 3L3 to fix, then a RE-REVIEW by anyone but its builder (I may re-review: I built none of 36-40).
- GRAM-G3-E (g3-21..25) reviewed: Needs work, 3 wrong answers (g3-21 sheep tap, g3-23 bare glasses x2); 3L2 to fix, then a RE-REVIEW (I may do it).

## 2026-12-17 13:40 (session_011PPoh74ckDL4oHk2WTkzqE took REV5 over; built nothing in 2.0; rules read at d77c8c69e)
- Done 13:45: DASH-GDIR-1-FIX reviewed (midbar-dash-gdir-1-fix-rev5.json): Needs work, no wrong answers. Emojis all out; the run and the miss poses are Order 9; the title's runner cards and the Great Gate friend still use the order-2 sheets (main.js 89, 128). MISTAKES 90 added.
- How I played it: `node v2/games-src/midbar-dash/build.js` (after `npm install --ignore-scripts` there), `V2_OUT=<dir> node v2/build.js`, a tiny static server with Access-Control-Allow-Origin, Playwright with `--use-gl=swiftshader`; `MD3.auto(true,'WRWRRR')`, then `MD3.finale()` for the Great Gate. One run takes about 2 minutes at 1366.
- Exact next step: fetch; review any LANES row with an empty reviewer or a RE-REVIEW ask (I may re-review DASH-GDIR-1-FIX2 when it comes). Else audit.json lessons with no review.
- Done 13:47: GSHARED-1 reviewed (gshared-1-rev5.json): Needs work, two bugs (Skip does not stop the voice; payoff people too big at 390, CSS size beaten by inline --gk-h). MISTAKES 91, 92. I may re-review GSHARED-1-FIX.
- Done 14:02: queue empty, so as FIX4 (1L quiet since 06:21) fixed BLEND's three WS-G2-D-FIX points in ws27-29 (+ ws29 hook cue and sort hint; Snowline ws-bank re-made). WS-G2-D-FIX2 asked. REV5 NEVER re-reviews ws27-29 now.
- Exact next step: fetch; review any LANES row with an empty reviewer (not WS-G2-D-FIX2); else re-review GSHARED-1-FIX or DASH-GDIR-1-FIX2 when asked.

## 2026-12-17 22:55 (session_01NmKrTiFS9VaB1h7DrdHx4t took REV5; built nothing in 2.0; rules read at e6051767e)
- REV3 and REV4 were taken at 22:45-22:55 (GRAM-G6-D-FIX is REV3's). The queue had no other open row, so REV5 took the drafts PROMPT-V6 section 1 lists as waiting only for review: GRAM-G3-Q (g3-56..60, built by 3L).
- Done 22:52: GRAM-G3-Q reviewed (grammar-g3-q-rev5.json): g3-56 Pass; g3-57..60 Needs work, 0 wrong answers. Audit 382 -> 383 of 392.
- whocheck.js: now also counts FACES (a name with no CAST picture shows Dovid's), per level '(faces)' windows and ONE FACE per lesson. It also flags g2-22 and g3-20 (one face right 3 times; both passed earlier): tell their seats (3L, 3L2). MISTAKES 98.
- Exact next step: fetch; review any LANES row with an empty reviewer or a RE-REVIEW ask (I may re-review GRAM-G3-Q-FIX, GRAM-G5-A-FIX, never anything REV5 built). Else audit.json lessons with no review.

## 2026-12-18 00:2x, session_01NmKrTiFS9VaB1h7DrdHx4t
- GRAM-G6-E reviewed: g6-21..25 PASS (`grammar-g6-e-rev5.json`), audit 393. Two small notes left for 3L4's next touch.
- My own batch RD-L3-A (reading r3-1..5) is being reviewed by 3L4 (taken 2026-12-18). Next step for this seat: take the oldest
  open queue row (status cell empty) that I did not build; if none, wait for RD-L3-A's verdict and fix its notes (reading-HANDOFF).
- 2026-12-18 ~02:05: GRAM-G5-B-FIX re-reviewed, PASS (`grammar-g5-b-fix-rev5.json`), audit 408. RD-L3-A passed (3L4, 3G2) and its
  notes were fixed; RD-L3-B (r3-6..9) asked. Open and not mine: YARD-3A-FIX (a game re-review; needs the yard tools in its row).

- 2026-12-18: GRAM-G6-G (g6-31..35 by 3L4) reviewed: Needs work, 1 wrong answer (g6-33 we item 2, 'made' also fits). Others Pass. File reviews/grammar-g6-g-rev5.json. Audit 424.
- 2026-12-18: GRAM-G3-H-FIX (g3-36..38 by 3L2) PASS. File reviews/grammar-g3-h-fix-rev5.json.
- 2026-12-18: MATH-L6-C (ratio7, fdp7, pct7, stat7, area7 by 2L) PASS, 0 wrong. File reviews/math-l6-c-rev5.json.

## 2026-12-18 04:22 (session_01WBvMyoopY5KBiNseCTfyr took REV5; built nothing in 2.0 before; also holds 2G2 Sky Bridges, so NEVER reviews Sky Bridges; rules hash read: 63e948402)
- Nothing half done (MATH-L6-C was the last, PASS).
- Done 04:35: g5-11 re-audited after GRAM-G5-C (3L4 Pass): meets every rule, audit 443.
- Done 05:10: YARD-R-FIX PASS, 0 wrong (`yard-r-fix-rev5.json`). My own checker for R1/R2: scratch `chkyard.js` (loads bank.js and help.js with new Function, reads H.show(it).html as the boy sees it, rounds by the card's rule, compares B.judge, missSay and say).
- Look tool (scratch, re-make if lost): build v2 with `V2_OUT=<dir> node v2/build.js`, serve <dir> through page.route on http://v2.test, open /games/<game>/index.html?lv=<id>, drive `window.__yard` / `window.__sky` (state, B.judge(lv,i,'').right, send/answer), screenshot at 1366 and 390.
- EXACT NEXT STEP: fetch; the oldest LANES queue row with an empty reviewer column (never Sky Bridges); else back to 2G2 (Sky HANDOFF).
