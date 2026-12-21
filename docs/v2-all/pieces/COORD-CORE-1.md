# COORD core-finish checkpoint 1 (2026-12-21, about 15:00 UTC)

Owner of this card: COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG), private branch `claude/sharp-pasteur-fsa9zw`. Nothing merged, nothing live, 1.0 untouched.
Base: `claude/v2-all` **a65064fb6** (the shared branch had no new commit between 12:10 and 15:00 UTC).

## Who is active (read from the commits, no full fetch)
- No seat pushed after 11:36 UTC except the board adoption (12:10).
- Last commits on `claude/v2-all`: WS3 (it also worked K reading and Level 2) at 11:36; L-23 at 05:16; F-LOOP at 05:17; LEDGER at 05:03; WS5/WS6 at about 05:40.
- By the two-hour rule every math and Word Study line is open to take over. COORD took only P3 and P4 below. It cannot push a lock branch or edit the board (private branch only), so **Dot posts the claim lines**.
- **Messages:** to WS3 (session_01MRZDZMAPpXnwDoENcex7qi), 14:10 UTC, it failed "not found" and was not retried. LEDGER and F-LOOP failed the same way earlier.

## 1. P3 + P4: answer patterns a boy could pass without the skill. DONE (needs the independent look)
**SUPERSEDED 16:20 (see COORD-ROUTE-2.md): the seats fixed P3/P4 on claude/v2-all; do not apply.** Patch: `docs/v2-all/pieces/P3P4-ANSWER-PATTERNS.patch` (against a65064fb6, sha256 `8fd9b97b0e59…`; 14 files, small).

**The shared cause, fixed once.** Each maker put its two wrong numbers one step below and one step above the answer (±1,000, ±1, ÷10 and ×10), so the right answer was always the middle-sized number. A boy who always picked the middle one passed the check, which is the gate to the game.
- New in the shared stage: `PV.around3(v, up, down, ok)` in `stage/pv.js`. The wrong numbers come from the same slip, and the right number is at random the smallest, the middle or the biggest.
- Used in g3-math col3, frac3a and pv10k, and in g4-math add5, mul5a and mul5b.

**P4, the same kind of pattern:**
- The right choice was too often the longest: g4-math dec5, div5b, pv5b. Wrong choices were rewritten so they are as long as the right one. Two examples: "Straight" in place of "Right" for an angle, and "1,000 times" in place of "The same".
- The mixed review never asked today's skill: pv5a and pv5c now ask it once.
- prop7 asked "Work it out the smart way." It now says "Add b + c first. Then times a." Its level name is now "put the parts together".

**Baseline (may only shrink):** 15 entries smaller, 3 removed (cmp5, fact12 and fact5 already pass). Total 367 → 364.

**What passed:**
- `node docs/v2-all/program/mistakes.js` on all math: 0 findings of M3e, M7c, M7 or W1. Every lesson left is S1 only, the scene rebuild.
- `game-mistakes.js`: every game is clean (quiz-show G3c 1, outside the core).
- Robot play of the 12 lessons at 1366 and 390: 24 oks and 2 fails, both "wider than the screen at we2 (390 with misses)":
  - **g4-math/pv5a** fails the same way WITHOUT this patch. It is old, not caused here, and appeared after dca802540. Lead for L-45 and AUDIT: the "Who's right?" cards with long number words at 390 after a miss.
  - **g3-math/pv10k** passed on the second run without the patch. Its fail is random (the misses differ per run), and its we2 is not touched by the patch. It needs one more play after the patch is applied.

**Blocked or not done:**
- An independent reviewer has not looked. The rule needs someone other than the builder; COORD may not start new workers. Dot or a math seat looks at the 12 lessons.
- The S1 scene rebuild of these lessons stays with L-23 (g3) and L-45 (g4, g6 prop7 → L-68).

**Next (anyone):**
1. `git apply --3way docs/v2-all/pieces/P3P4-ANSWER-PATTERNS.patch` on `claude/v2-all`.
2. `node docs/v2-all/program/mistakes.js -v g3-math g4-math g6-math` shows no M3e, M7c, M7 or W1.
3. Robot play with `G2ONLY=<the 12 pages>`: `v2/tests/g2-math-pv.js`, called with a Playwright browser.

## 2. P1 ledger: regenerated PRIVATELY, plus a "Ready" column. The owner publishes it.
Patch: `docs/v2-all/pieces/LEDGER-READY.patch` (ledger.js only, sha256 `dfd0ba0992c7…`).
- **Bug fixed in the same patch:** Grade 2 math WAS played (27 pages, all pass at both sizes, play.json), but the robot stores Grade 2 under the bare name (`add1`), so the ledger showed 0 played. It now finds them.
- **Ready (every check)** = built, rules met (an excused exception never counts), review ok, game half (Math, Word Study), pictures, and played at both sizes.
- The ledger now says this is not cleared for students: that still needs a person, a real Chromebook and Meir.
- COORD did NOT commit LEDGER.md. The owner (LEDGER, quiet since 05:03) or whoever takes P1 runs `node docs/v2-all/program/ledger.js` after both patches.

Counts from current code (a65064fb6 plus both patches):

| | Rungs | Built | Rules met | Review ok | Ready (every check) |
|---|---|---|---|---|---|
| All | 781 | 684 | 206 (was shown 536) | 536 | **205** |
| Math K-8 | 196 | 196 | 97 | 193 | **96** (K 21, 1 26, 2 23, 3 13, 4 3, 5 0, 6 2, 7 1, 8 7) |
| Word Study K-8 | 225 | 197 | 109 | 132 | **109** (Level 3: 0 built) |

Math not ready, by cause: 99 lessons do not meet the rules, 93 of them for S1 (no story scene, mistakes.js); the rest lack review, a game half or a play. Biggest gaps: Grade 4 (3 of 29 ready), Grade 5 (0 of 14), Grades 6-7 (3 of 30).

## 3. Word Study: WS3-1 scenes 1-5 delivered (Meir 2026-12-21). ROUTED to WS3; COORD is not placing them.
- Delivered and verified in the Art Inbox: `ws3-u01-hardware`, `ws3-u02-paint`, `ws3-u03-snack`, `ws3-u04-lamps`, `ws3-u05-boatyard` (order lines WS3-1-01..05, `docs/art-orders/WS3.md`).
- Still pending: 23 scenes and the 8 WS3-2 pieces.
- **For WS3 (handoff step 1, for these five only):** check each picture against its line, then add it to `art/` with catalog rows; adjust `at`/`places` in `ws3-units/mk.py`; emit g3-words/ws1-ws5.
- **Then:** WS7 (or WS3 with `mk-ws.js`, already answer-key read) adds Snowline levels `WS.G3.U01`-`U05`. Wire each unit to its own level and play that exact pair at 1366 and 390.
- ws6-ws28 stay "waiting for art". Stand-ins are never final, and nothing is reordered.
- **Board line for Dot (WS3 row):** "2026-12-21 ~14:00: WS3-1 scenes 1-5 delivered (hardware, paint, snack, lamps, boatyard); place, emit ws1-ws5, wire their Snowline levels, test each pair; 23 scenes + WS3-2 pending. Message to this session failed; open under the two-hour rule if still quiet."

## 4. F5 comeback (unchanged)
F5 is open at card v3 (`F5-COMEBACK-QA.md`). It is not widened: one pair only, as asked.

## Board lines for Dot to post (COORD cannot edit the board)
- P3: "DONE privately by COORD, patch `pieces/P3P4-ANSWER-PATTERNS.patch` (a65064fb6); needs an independent look + apply; S1 rebuild stays with L-23/L-45."
- P4: same patch; pv5a's we2 phone width is an older fault, assigned to L-45.
- P1: "ledger.js 'Ready' column patch `pieces/LEDGER-READY.patch`; LEDGER (or a taker) applies both patches, runs ledger.js, commits LEDGER.md; then plays Grade 2 math."

## 5. Grammar Grade 5: gap verified against current files (not started: math and Word Study first)
- Built: `v2/app/grammar/g5-1`..`g5-15` and `g5-35`..`g5-49` (30 lessons).
- **Missing: 38 skills**, with no lesson and no Switch Yard level, for example GRAM.L05.13-29 (plurals, possessives, prepositional phrases, verbs, pronouns), GRAM.L05.41-55 (adjectives, adverbs, negatives, combining) and MECH.L05.04/05/10-13 (program.json rows, "lesson": "").
- Next when capacity frees: the Grammar seat (P6) builds them in book order from `pieces/core-grammar-HANDOFF.md`.
