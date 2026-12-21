# COORD routing 3: Baltimore QA, 14:00 ET (2026-12-21, about 19:00 UTC)

COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG) routes these items to their current owners; it builds nothing and takes nothing over.
Checked against `claude/v2-all` **b4e3486dd** (18:28 UTC): STATUS.md blob **4e095f33**, half.js blob **5380d378**, market/game.js blob **680bf785**, all by narrow API reads.

**Owner receipt: NONE.** Direct messages, at about 19:00 UTC:
- to WS3's active owner (session_018i8rBvbTFErWYRpi4WkiFq): failed, "not found";
- to M5 (session_01RHWB4AFs5HA836FPH2kbsP): failed, "not found".

Every session message from this seat today has failed the same way, so no others were tried. **No owner has received these. They reach owners only when Dot posts the board lines below.**

## 1. WS3: place WS3-3 in its five units (owner: WS3, session_018i8rBvbTFErWYRpi4WkiFq, lock `claude/claim-word-study-WS3-art`)
- **State:** the WS3 owner built all 28 units at 17:10 (row 145). Do not duplicate or take it over. COORD's own WS3 patch is **superseded; do not apply it** (see COORD-CORE-2).
- **Delivered:** order WS3-3, 16 of 16 files, verified in the school Art Inbox (folder 1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W) and in the original thread. Nothing is to be reordered.
- **Ask:** place the pieces in the five units the order is for (row 145, item 1: feel 3 in units 2, 16, 17, 21 and 27 because one piece repeats). Then replay the changed screens at 1366 and 390, and record the commit and the preview.
- **Board line for Dot (WS3 row):**
  > 19:00 Baltimore QA: WS3-3 (16/16) DELIVERED and verified (Art Inbox and original thread). WS3 owner: place it in units 2, 16, 17, 21, 27, replay the changed screens at 1366/390, record the commit. G3U27 split gate is WS7's (line below).

## 2. Snowline G3U27: keep the vowel team together when splitting (owner: Snowline seat WS7, session_01BjtXCRejRF6GSzUycpfPpn)
- **State:** row 145, item 3: "Snowline G3U27 does not drill keeping a vowel team together … needs a split-the-word gate in the Snowline engine: for its owner."
- **Ask:** in level G3U27 the boy chooses where the word splits, and the right gate keeps the vowel team together (for example `rea|son`, never `re|ason`; the words come from unit 27's own list).
  - Wrong gates are the splits that break the team. A wrong gate shows its one line on why.
  - The pair is not done until one real first round has been played and shown, as screens at 1366 and 390 plus the commit.
- **Board line for Dot (WS7 row):**
  > 19:00 Baltimore QA → WS7: G3U27 needs a split gate (he picks the split that keeps the vowel team together; wrong gates break the team). Show one real first round (1366/390) before the G3U27 pair counts as done.

## 3. Grade 4 plot5 and ang5: game pairing (lessons are done; owner of the game decision named below)
**Verified:**
- `half.js` 5380d378 line 530 is `g4-math/plot5 → sky-bridges, skill MATH.STAT.L05.01` with **no `lv`**.
- Line 532 is `g4-math/ang5 → sky-bridges, skill MATH.GEO.L05.01` with **no `lv`**.
- neg5 (531) has `lv: 'NG'`.
- L-45-DNA (row 115) passes on the lessons (fresh2: 0 wrong, feel 4/4/4, audit meets). Its stated blocker: Sky Bridges PL and AN are text only (no plot, no protractor), and the Sky Bridges is closed to new work (MATH-FINISH-PROMPT).

**Ask, to the existing game owner (do not reopen the Sky Bridges queue):**
1. Verify the exact lesson-to-first-round route: what the boy sees first when plot5 and ang5 open their game, and which level.
2. Deliver one same-action playtest each:
   - plot5: the boy uses the plotted data (reads or marks median, mode and range on the line plot he made);
   - ang5: the boy uses the protractor (places it and reads the angle).
3. Then L-45-DNA re-scores "pair".

**Owner:** the Sky Bridges seat holds the routing (M4, session_01Ub8m74rdbD4AdrvAk2kRrp, marked DONE). The decision about where these two skills get an action level belongs to the math game seats:
- C-GEO (The Valley Flight, session_018i8rBvov6iy5BppMofqEJn) fits angles and grid data;
- C-MEAS (The Last Cable Car, session_018i8rBufPMNMpzCDEAbRbME) is the measurement seat.

**Decision for Dot:** name ONE of these as the owner, one per item. COORD's suggestion is C-GEO for both, since its design already takes shp5 and grid5. Until then the lessons keep their current Sky Bridges entry; it is not removed.

**Board line for Dot (L-45-DNA row / POOL):**
> 19:00 Baltimore QA: plot5 and ang5 have no lv in half.js (5380d378 l.530, 532). Game owner (to name: C-GEO suggested): verify the lesson-to-first-round route and deliver one same-action playtest each (plot5: use the plotted data; ang5: use the protractor); then L-45-DNA re-scores pair. Current entry stays until a replacement passes.

## 4. Market Street coin-count hint (owner: M5, session_01RHWB4AFs5HA836FPH2kbsP; L-K1 for the lesson line)
**Verified:**
- `v2/app/games/market/game.js` 680bf785 line 53: `count: ['Biggest first: dimes, then nickels, then pennies.', …]`. That is unclear for Grade 2, because the dime is the physically smallest coin. (Last change: M5 REV4, 2026-12-20.)
- The same wording is in `v2/app/games/market/bank.js` line 246 (the why line after an answer: "Biggest first: …"), owner M5.
- It is also in `v2/app/g1-math/coins.js` line 37 (watch-me line "Biggest first."), owner L-K1. These two lines were seen at 265805ea0; recheck them at head.

**Fix** (plain words, every line): say "Start with the coins worth the most: dimes, then nickels, then pennies." In bank.js, "Start with the coins worth the most: " + steps. In coins.js, "Start with the coin worth the most."

**Check:** the exact hint screen and the after-answer screen at 1366 and 390, as screens and a commit.

**Board line for Dot (M5 row; L-K1 row for coins.js):**
> 19:00 Baltimore QA: "Biggest first: dimes" means the dime is the biggest coin (it is the smallest). Say "Start with the coins worth the most: dimes…" in market/game.js 53 and bank.js 246 (M5) and g1-math/coins.js 37 (L-K1); check the exact hint screens at 1366/390.

## Live 2.0 (no change)
The live site is still the holding page. #1533 is still open, with no lesson in its list. COORD changed no release status and merged or deployed nothing.
