# COORD-SPRINT-1: finish sprint to Monday Dec 28 (2026-12-22, night of Dec 21 ET)

> **Superseded for owners and counts (2026-12-22 05:00 UTC):** the shared tracker is `MONDAY.md` + LEDGER "MONDAY" (seat MON). Use this card only for its evidence (section 3, the Add20 proof; section 6, the rules-check findings). See COORD-ROUTE-5.

Seat: COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG), private branch `claude/sharp-pasteur-fsa9zw`. Nothing merged, published or deployed; no student data; 1.0 untouched; no new board or worker. Direct session messages are not used (they all failed); Dot posts the board lines at the end. **Owner receipt: none yet.**

Read from: `claude/v2-all` **1aa50f4a8** (2026-12-22 01:36 UTC; since COORD-ROUTE-4: art, K reading pictures, LIVE-ROYAL done, LIVE-STAFF run 1). STATUS read at the same commit.

## 1. Coverage snapshot, regenerated from today's shared code

The LEDGER seat (session_01Ub8m75t8ANpLXAFDoYCn24) has not yet added the "ready on every check" column. **Blocker for LEDGER:** apply `pieces/LEDGER-READY.patch` (on this branch, unchanged) and regenerate. Until then, I ran it privately at 1aa50f4a8: **781 rungs, 712 built, 242 meet the rules, 536 review ok, 626 game half, 597 played at both sizes, 241 ready on every check.**

Exact rung IDs, each in one bucket (the first thing it lacks): **`pieces/CORE-IDS-1222.md`**.

| Subject | Rungs | 1 ready (checks) | 2 build missing | 3a rules never counted | 3b S1 only (no scene) | 3c S1 + too few hands-on | 3d other rule codes | 3f no game half |
|---|---|---|---|---|---|---|---|---|
| Math K-8 | 196 | 132 | 0 | 0 | 3 | 49 | 11 | 1 (g3-math/meas3a) |
| Word Study K-8 | 225 | 109 | 0 | 93 | 0 | 23 | 0 | 0 |
| Grammar 2-6 | 253 | **0** | **38** | 0 | **108** | 42 | 65 | 0 |
| Reading 1-8 | 102 | **0** | **28** | 55 | 0 | 17 | 2 | 0 |
| Writing 4, 6 | 2 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| Science, History, Financial literacy | 3 | 0 | 3 (one placeholder rung each) | 0 | 0 | 0 | 0 | 0 |

What "ready" is and is not: it means every check a script or robot makes passes (built, rules, a review on file with none below 3, game half, pictures, robot-played at 1366 and 390). **It is not an independent pass.** Independently replayed on an exact version so far: only what COORD-ROUTE-4 lists (SNOW-VT 510e8d644, G4-HALF e0a59564a fact5/cmp5, the coin words). No simulated Done is counted anywhere here.

Counts verified tonight:
- **Grade 5 grammar: 38 missing**, the same as on Dec 21: GRAM.L05.13-29 and .41-55 (32), MECH.L05.04, .05, .10-13 (6). 30 built.
- **Reading: 28 missing**: Grade 1 2, Grade 2 5, Grade 3 4, Grade 5 7, Grade 7 5, Grade 8 5. Not one reading rung is ready.
- **Reconcile for LEDGER + J3:** the board (A8) says "51 of 52 Review Room lessons PREVIEW READY" (12-18), but the ledger finds 0 reading rungs ready and 55 never counted. The Review Room lessons are not mapped to the RDG rung IDs (or not on the shared stage), so they cannot count. One mapping table (Review Room lesson → RDG id) fixes the count; the IDs are in CORE-IDS 3a.

**Scope: nothing narrowed.** Writing (2 rungs) and the Science, History and Financial-literacy placeholders (1 rung each) are on the ladder.
HOS QUESTION (through Dot): "Are Writing, Science, History and Financial literacy part of Monday's required core, or do they come after?" Until he answers, they stay in the count as not ready.

## 2. Batches: one owner each, common defects grouped

| # | Batch (exact IDs in CORE-IDS-1222) | One repair that unblocks many | Owner (existing seat) | Regression for the batch |
|---|---|---|---|---|
| **B1** | **GRAM-SCENE: the 108 grammar rungs that fail only S1** (bucket 3b), plus the S1 part of 3d grammar | All grammar runs through one engine, `v2/app/grammar/gr-unit.js` (101 lines), which calls `PV.run` with no `scene`. Their questions are already 2 of 3 hands-on. Engine: accept `C.scene` (the unit's story picture, already in each lesson's `hook.pic`/`photos`, plus a grower drawn in it). Each unit then names its scene and what grows. **No copy-paste scene:** each unit picks what grows in its own story, and a fresh feel score is required. | Grammar lane **3L** (quiet since 12-18; 2-hour takeover). Proposed taker: **M2** (session_01Ub8m78pXi2xXNNvttUtgyX, "MATH SEAT M2 DONE" 12-21). Fallback: LIVE-ROYAL's released session_01T4M7XkyfTnaj3wMbAHdY9V. Dot confirms. | `mistakes.js` on grammar/*, `gr-check.js`, robot `G2ONLY=` the batch at 1366/390, a fresh feel review of 1 lesson per grade |
| B2 | GRAM-G5-BUILD: the 38 missing Grade 5 rungs (bucket 2) | Built straight onto B1's engine with the scene from the start | A second existing seat on lane 3L. Proposed: **WS4** or **WS2** (both done: 28/28 and 30/30 ready). Dot confirms. | as B1, plus the independent review of every lesson |
| B3 | GRAM-FIX: 42 S1 + too few hands-on, 65 other codes (M3c on two-choice makers, M7c, 16 NEVER BEND) | **M3c is not an engine fix:** 110 grammar lessons already shuffle, so the M3c makers are two-choice questions whose right answer never moves. Per lesson. | B1's owner, after B1 | as B1 |
| B4 | MATH-S1: 49 + 3 + 11 + meas3a's game half | Per lesson (scene and hands-on questions) | Current owners, by the IDs: L-K1 2, **L-23** 14 + meas3a (quiet since 12-21 16:05: takeover allowed), L-45 sub-seats 25, L-68 11 | mistakes.js, robot G2ONLY, fresh review |
| B5 | WS-COUNT: 93 Word Study rungs never counted (K 46, G1 2, G3 28, G7 5, G8 12), then WS5 14 + WS7 9 S1 | **Fastest safe fix tonight: run the rules check.** It changes no lesson; it turns 93 unknowns into counts (running now, section 6). | LEDGER for the count; then WS1 (K, G1), WS3 owner session_018i8rBvbTFErWYRpi4WkiFq (G3), WS5, WS6 (G7, G8) fix what it finds | audit.py + ledger, snowline.js, robot |
| B6 | READING: the mapping above, 28 to build, 17 S1, 2 others | The Review Room → RDG id map (one table) | **A8/J3** (session_01WBvMWymsziSWuQW6gMYBVh; last board note 12-18: check it is active, else 2-hour takeover) | as above |
| B7 | L-23 ADD TO 20 (g2-math/fact1) | the proof in section 3 | **L-23** (or whoever takes over L-23) | robot fact1 at 1366/390, fresh review, a real-speech listen |
| B8 | RELEASE CHAIN (already routed in COORD-ROUTE-4) | SNOW-VT 510e8d644 into v2-all; G4-HALF fixes its failing `sky-bridges.js` TA miss line; COIN-WORDS patch (M5 + L-K1) | as in COORD-ROUTE-4 | their own tests |

## 3. L-23 Add to 20: the proof (built and played tonight)

Files: `pieces/ADD20-PROOF/add20p.js` and `add20p.html`. They go into `v2/app/g2-math/`; nothing is added to the program.
- **Reuses:** fact1's Sky Bridges scene, the blue and gold planks, the cart, both bridges' places and the engine (`PV.ask` pick and pad, `G4.done`). No new art.

What it does:
1. **Watch me, 8 + 5.** 8 blue planks are on the top bridge and 5 gold planks wait below. The 2 empty places on the top bridge ring gold. The 5 split into **2** and **3**, with a number tag over each group. The 2 slide up (10), then the 3 slide onto the bottom bridge, and 13 is shown.
   - Six short lines; each stays on screen, and the next step waits until it has been said (at most 14 s). No timer cuts a line.
2. **One guided choice, 9 + 6:** "How many of the 6 go up to fill the top bridge?" The choices are 1, 5 and All 6 (shuffled).
   - A miss gets the hint "Count the empty places on the top bridge." and "9 needs 1 to make 10. All 6 do not fit: the top bridge holds 10. 6 is 1 and 5."
   - Then the planks move and he hears "1 goes up. Now the top bridge has 10. … 10 and 5 make 15."
3. **A fresh problem with no help:** never 8 + 5 or 9 + 6; 7-9 plus 4-7, always over 10. The picture shows the planks before any move, and he writes the total.
   - A miss names the usual slip: "3 of the 7 go up to make 10. Only 4 are left, not 7. 10 + 4 = 14."
   - Then **Watch me again** with new numbers, and another fresh problem.

Played tonight (robot with real taps, at 1366 and 390, from claude/v2-all 1aa50f4a8 plus these two files):
- All screens reach Done, with no page errors and nothing wider than the screen.
- The guided miss path and the fresh-problem miss path (17 for 7 + 7) both work as described.
- `mistakes.js g2-math/add20p`: 0 found.

**Compared with the current fact1** (same moment, same size):
- fact1 never shows the 5 as 2 and 3.
- Its planks are thin side-on sticks a boy cannot count.
- Its sceneDemo writes "I put 3 more" before the 3 have moved, and the next line cuts the last one off (timers).
- fact1 teaches three ways in one lesson; the proof teaches the make-ten move only.
- The proof draws the planks upright as slats (CSS only), so every plank can be counted, and the waiting planks stay apart on a phone.

**COORD's view:** for the make-ten part, the proof beats the current lesson. It does not replace the whole lesson: fact1's warm-up, doubles, count-on, check set and game half stay.

**Decision for L-23:** replace fact1's teach1, we1 and the check's make-ten item with these three screens. Get a fresh review and a real-speech listen on a Chromebook (not done here: headless has no voices), then merge. If L-23 does not take it, it is not used.

## 4. Live 2.0 release check (fictional students only)

State (issue #1536, LIVE-STAFF):
- The Royal Road is **live** (#1533, 12-22 01:20 UTC).
- Run 1 passed locally at 1366, with the reopen bug fixed (c62bf2d90).
- The live run waits on: (1) `src/V2Money.js` + `src/V2Give.js` + c62bf2d90 on main in a server pull request (MONEY / LIVE-GIVE); (2) one reviewed lesson on LESSONS.json + `src/V2Ladder.js` (LIVE-ROYAL's launch1 set; pv1's game half still fails S0.3 on art).
- My candidate from COORD-ROUTE-4 (g1-math/add1 + Sky Bridges, ready on every check) stays an option if pv1 is still blocked. This card changes neither list.

Which tests need the three physical Chromebooks (everything else runs by robot):

| Chromebook | Who | Tests only a real machine can pass |
|---|---|---|
| CB1 | a staff member (test codes only) | staff sign-in; add a test boy; Give Work; Boys' Levels progress and the log, after the boys' runs |
| CB2 | test boy A | a real finish (real taps, over 3 minutes, not a simulated Done); **real speech**: no line cut in the lesson's Watch me, Snowline G3U27's first gate, Sky Bridges FP/TA; the game half; sign out, sign in, reopen and move up; the money jar |
| CB3 | test boy B, at the same time | two boys at once keep their own progress; work given to A only does not appear for B; a K-1 boy's full-screen path on touch (`k1home`) |

**For Dot: the Chromebooks are NOT ready yet.** They are ready when (1) and (2) above are on main. LIVE-STAFF then posts the live run on #1536, every step at 1366.

## 5. Dates

- **Dec 22:** LEDGER applies the ready column, and the rules-check results (section 6) go in. Dot confirms the B1-B8 owners. The Review Room map is made. The HOS QUESTION on scope is asked.
- **Dec 23-26:** B1 first (the biggest unblock), then B2 and B3 on the same engine. B4, B5 and B6 in parallel by their seats. B7 by L-23. Each batch is re-checked with its own regression before it counts.
- **Dec 27-28:** a full regression (ledger, mistakes, game-mistakes, robot play of all core), a fresh review sample, the three Chromebooks, then Meir decides.

## 6. Rules check on the never-counted rungs (done, 03:55 UTC)

Run: `audit.py` over the 96 never-counted pages at 1aa50f4a8 (robot G2ONLY = the 3a list, then `mk.py`, then the ledger, privately; nothing pushed to v2-all).
- **95 of 96 played to Done**. `k-read/r11` did not: "no new question at check (1366px)". Owner WS1.
- Ready on every check is **unchanged at 241**: every newly counted page fails at least one rule. Now the counts are real instead of "—".
- The pictures column rose to 654 (Word Study K 42/46, Grade 3 28/28).

What the newly counted pages fail, grouped (one repair for each group):

| Group | Pages | Fails | One repair | Owner |
|---|---|---|---|---|
| Word Study Grades 3, 7, 8 (g3-words 28, g7-words 5, g8-words 12) | 45 | "practice ladder: 6 questions in 1 level (aim 5+ in 3)", and **no independent review yet** | **Rules-check question, not a lesson fault.** `g2-words/ws-unit.js` 286-289 makes the short try one level of 6 when its Snowline level is ready (Meir 12-20: "a short try of about 6 replaces the 18-question practice"). `audit.py` line 99 still asks for 3 levels when a game follows. Either audit.py drops the 3-level aim for a gamed short try, or the engine splits the 6 into 3 levels of 2; one line either way. COORD does not change a gate. | **J1/LEDGER** owns audit.py and decides; WS3/WS6 follow. Then **the fresh review of all 45** (the real blocker) |
| Kindergarten reading (k-read, the 46 Word Study K rungs) | 45 | "teach (I do): 1 teaching screen (aim 2+)", no review; 8 also no earlier-lesson review; 3 pictures not from the library | the k-read engine's Watch me (one place) | **WS1** |
| Grammar | 22 | no independent review | review only | B1's owner |
| g1-words 2, reading 4, g3/g6/g8-math 1 each | 9 | no review (g1-words also no earlier-lesson review) | review only | their seats |

So the biggest blocker in these groups is **about 120 independent reviews**, not building.

## 7. Capacity risk: Monday is at risk in Grammar and Reading

- **Grammar:** 253 rungs, 0 ready, no seat since 12-18. It needs about 215 lesson changes plus 38 new lessons, each with a fresh review, in 4 build days. With no new workers, that takes **at least two existing seats moved to Grammar by Dec 23** (B1/B3 and B2). One seat cannot do it.
- **Reading:** 0 ready; 28 to build, 55 not counted, a seat whose last note is 12-18.
- **Reviews:** about 400 changed lessons need a fresh independent review by Dec 27. Reviewers must run beside the builders from Dec 23, not at the end.
- **Quiet seats:** L-23 (since 12-21 16:05) and 3L. Takeovers follow the 2-hour rule with a HANDOFF.
- Math (132/196 ready) and Word Study (109/225, 93 not yet counted) can finish on time if their seats stay active.

## Board lines for Dot (existing rows; no new queue)

- **LEDGER row 157:** `COORD 12-22: ledger regenerated privately at 1aa50f4a8 with pieces/LEDGER-READY.patch: 781 rungs, 241 ready on every check (Math 132, WS 109, Grammar 0, Reading 0). Exact IDs by bucket: pieces/CORE-IDS-1222.md on claude/sharp-pasteur-fsa9zw. Next for LEDGER: apply the patch, regenerate; map Review Room lessons to RDG ids with J3.`
- **P6 / Grammar (row 180):** `Grammar is open (Meir, Monday core). B1 GRAM-SCENE: 108 grammar rungs fail only S1 because gr-unit.js passes no scene; one engine change plus a scene per unit. Proposed owner: M2 session (2-hour takeover of 3L); B2: 38 missing Grade 5 rungs to a second seat (WS4 or WS2). Card pieces/COORD-SPRINT-1.md section 2.`
- **L-23 row 111:** `ADD20 proof for g2-math/fact1 (8 + 5 moving 2 of 5, one guided choice, a fresh problem with no help): pieces/ADD20-PROOF/ on claude/sharp-pasteur-fsa9zw; played at 1366/390, mistakes 0. L-23 decides; needs a fresh review and a real-speech listen. Plus 14 Math S1 + meas3a game half (CORE-IDS).`
- **A8 row 35:** `Reading: 0 of 102 rungs ready; 28 to build, 55 not counted (Review Rooms not mapped to RDG ids), 17 S1. Is J3 active? Exact IDs: pieces/CORE-IDS-1222.md.`
- **LIVE-STAFF row 159:** `Chromebook map in pieces/COORD-SPRINT-1.md section 4: CB1 staff, CB2 boy A (real finish, real speech, reopen), CB3 boy B (two at once, K-1 path). Not ready until the money/give server PR is on main and one reviewed lesson is on LESSONS.json.`
- **HOS QUESTION:** `Are Writing, Science, History and Financial literacy part of Monday's required core?`
