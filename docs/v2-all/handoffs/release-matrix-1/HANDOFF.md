# RELEASE-MATRIX-1 (Enterprise, session_01JPKZXDSYPw7HZBdZUg2t7c, DEC26 04:56 UTC)

Evidence only, on candidate `25c62f989` (lock `claude/claim-release-matrix-1`). Sources: `src/V2Ladder.js` (V2_LADDER, V2_APPROVED, V2_CANDIDATE: the school server's own lists), `v2/app/lessons/LESSONS.json` and `CANDIDATE.json`, `src/V2Boys.js` `v2bNext_` (how his day picks a lesson), and the journey logs already on the board. No journeys re-run, nothing on a physical Chromebook, no deploy, no data. Script: `mx.js` (reads the 4 files from the candidate; `node mx.js`), output `mx.json`.

Consistency: server approved 51 = page LESSONS.json 51 (same ids); server candidate 718 = CANDIDATE.json 'ready' 718 (same ids); 3 gated. The 51 live = production (CANDIDATE.md: site main, server af15fc1ec, 51 approved).

## Matrix: built / independently cleared / controlled-live (counted by ladder rung)
Built = every lesson on that grade's rungs (approved + ready + gated). Cleared = ledger DONE (rules, robot at both sizes, independent look) or approved. Live = approved (LESSONS.json, every 2.0 boy). Every cleared lesson has a linked game in the candidate. Ready lessons reach only the test boys named in `V2B_TEST_BOYS` (and `V2B_TEST_GRADES` if set).

| Grade | Math | Spelling (Word study) | Grammar | Reading |
|---|---|---|---|---|
| K | 23 / 23 / 0 | 46 / 46 / 0 | no ladder | no ladder |
| 1 | 26 / 26 / 0 | 23 / 23 / 1 | no ladder | 5 / 5 / 0 |
| 2 | 27 / 27 / 10 | 30 / 30 / 5 | 33 / 33 / 6 | 11 / 11 / 0 |
| 3 | 29 / 28 / 6 (1 gated) | 28 / 28 / 0 | 72 / 72 / 2 | 16 / 16 / 5 |
| 4 | 29 / 29 / 4 | 28 / 28 / 6 | 40 / 40 / 6 | 17 / 17 / 0 |
| 5 | 13 / 13 / 0 | 28 / 28 / 0 | 68 / 68 / 0 | 14 / 14 / 0 |
| 6 | 17 / 17 / 0 | 16 / 16 / 0 | 40 / 40 / 0 | 13 / 13 / 0 |
| 7 | 13 / 13 / 0 | 14 / 14 / 0 | no ladder | 12 / 12 / 0 |
| 8 | 17 / 15 / 0 (2 gated) | 12 / 12 / 0 | no ladder | 12 / 12 / 0 |

**What a real (non-test) boy gets** (simulated with `v2bNext_` from his grade's first rung, finishing each lesson): K, Grade 1 Math and Reading, Grade 2 Reading, Grade 3 Spelling, Grade 4 Reading, and **every subject in Grades 5-8: 0 lessons, 'No lesson is ready at your level yet.'** That is the Grades 5-7 'no lesson' report: not missing code, an empty allowlist (0 of the 51 are Grade 5 or above). A named test boy gets the whole grade in every cell above (the chain runs to the grade's end).

## Exact missing or stale IDs, and why
- **Gated (open to nobody):** `g3-math-frac3e` (the board file differs from the looked candidate version; FIX-FRAC3E-LOOK owner), `g8-math-sys9` and `g8-math-est9` (ledger 'VERIFY (look)': no fresh person look). A G8 test boy skips them and goes on.
- **Rungs with no lesson of their own** (the lesson sits on two rungs, and the server matches the first only): `/g5-math/div6b.html#2` (g5-math-div6b), `/g1-words/ws9.html` on the Grade 1 Reading ladder (g1-words-ws9), `/reading/t0044.html#2` (reading-t0044). Harmless unless a teacher sets a boy's level exactly on that rung (then he gets the next lesson in the grade, or 'No lesson' if it is the grade's last rung, as for the G1 and G2 Reading cases).
- **No Grammar ladder for Grades 7 and 8 (and K, 1):** V2_LADDER's GRAMMAR rungs are Grades 2-6 only, and `v2/app/grammar` holds g2-g6 only (66/144/80/136/80 files). 1.0 has `src/U_G7_LANG_GRAM.html` and the plan `docs/lesson-redesign/plans/G7-LANG.GRAM.md`; there is no 2.0 G7 Grammar lesson and no G8 Grammar anywhere. A G7/G8 boy's desk says 'Grammar: Not part of your work yet.' (JOURNEY-G57/G8 logs). This is a build gap, not a release switch; it needs a builder seat (G7-GRAM-2.0), not COORD.
- **Stale since checks:** none for the proposal below. Its 14 lessons' html/js are the same on candidate `25c62f989` and the board `baa92f895`; the 5 games and the server files (V2Boys, V2Ladder, V2Money, stage) are unchanged from `4bf441eb4` (where the journeys ran) to `25c62f989`. The board's Snowline is 2 files newer (`world.js`, `ws-bank.js`) than the candidate's.

## Accepted game receipts (from the board's journey logs, on `4bf441eb4`, made-up boys, real server code)
- G5/G6/G7 (JOURNEY-G57-GAMES, 1366 money off and 390 money on): pv6a→yard, exp7/rat8a→sky-bridges, ws1→snowline, g5-1/g6-1→switch-yard, r5-1/r6-1/r7-1→word-tower, each played to its end; 0 of ~290 server saves refused; lesson saved; desk and fresh sign-in show the next lesson.
- G8 (JOURNEY-G8-GAMES): fn9→sky-bridges (15 saves), ws1→snowline (20), r8-1→word-tower (9), 0 refused; next lessons slope9 / ws2 / r8-2 shown.
- G2-G4 (JOURNEY-G24-GAMES): first rungs, every save accepted. K/G1 (JOURNEY-K1 on `de78e9bcf`): 1 MUST on K ABC, else FAILS 0.
- Limits (theirs): answers through each game's hook, always right, stand-in voice, not a Chromebook.

## Proposal for COORD: smallest safe older-grade batch (14 lessons)
The first lesson of each subject a G5-8 boy would get, each with: ledger DONE (independent look), a journey with real taps at both sizes, and its game played to the end with every server save accepted:

| Grade | Math | Spelling | Grammar | Reading |
|---|---|---|---|---|
| 5 | g5-math-pv6a (yard) | g5-words-ws1 (snowline) | grammar-g5-1 (switch-yard) | reading-r5-1 (word-tower) |
| 6 | g6-math-exp7 (sky-bridges) | g6-words-ws1 (snowline) | grammar-g6-1 (switch-yard) | reading-r6-1 (word-tower) |
| 7 | g7-math-rat8a (sky-bridges) | g7-words-ws1 (snowline) | (no ladder) | reading-r7-1 (word-tower) |
| 8 | g8-math-fn9 (sky-bridges) | g8-words-ws1 (snowline) | (no ladder) | reading-r8-1 (word-tower) |

Batch 1 gives each boy one lesson per subject, then 'No lesson is ready' until batch 2. Batch 2 would be the next 4 per subject (the journeys showed slope9/ws2/r8-2 etc. as next, but did not play them).

**Remaining gates before any of it is live (none are mine to clear):**
1. **The HoS approves each lesson** (approvedBy in LESSONS.json): no session adds to the 51 on its own.
2. A full test-kit pass on the candidate that carries them: run 14 on `61fc5dd38` had 6 failing shards (flight, snowline 1366, trail, k-abc-paths, k-abc-route-u23, play-k1). play-k1's Start needs REV-DESK-STEPNOW's fix (STEPNOW-ENTER.patch, NOT PASSED as built) and a fresh reviewer.
3. A person look on a physical Chromebook (all evidence here is emulation).
4. The gate 6 HOS LOOK of the games as a G5-8 boy sees them, if not already given for these games.
5. Money stays off (NO_MONEY) as now, unless the HoS turns it on.
6. Rollback: remove the 14 rows from LESSONS.json / V2_APPROVED (the 51 return as they are).

Until then, the slice already in place (V2B_TEST_BOYS + V2B_TEST_GRADES=5,6,7) is the safe way for test boys to use the 237 G5-7 ready lessons.
