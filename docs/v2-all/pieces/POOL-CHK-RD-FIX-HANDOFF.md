# POOL-CHK-RD-FIX handoff (session_01T4M7XoQFsLuFqVXaYwoq4j, 2026-12-23)

| Field | Value |
|---|---|
| Seat | POOL-CHK-RD fixes (MONDAY.md row POOL-CHK-RD; `program/monday.json` POOL-CHK-RD-FIX) |
| Work branch | `claude/laughing-gates-hau9k0` (merged into `claude/v2-all`) |
| Ask (COORD's look, 08:02 UTC) | reading r4-1 r4-4 r4-5 r6-2 r7-1 r8-1 r8-3 NOT PASSED, feel 2: (1) a scene he acts on, not one picture with a text box; (2) at 1366x768 the third choice or Hint below the fold; (3) Try it 1 opened on another lesson's skill |
| I built or fixed none of these before | yes, so the LOOK goes to another session; I cannot record it |

## What changed
- **`v2/app/reading/rd-unit.js`** (the 26 Reading pages on RDU: r1-1..3, r3-*, r4-*, r6-*):
  - the picture turns to the story page each question, Watch me and Together is about (was: the hook picture stayed until a tap item);
  - a row of page marks on the picture shows where he is in the story; a page turns gold when he proves a sentence on it;
  - every sentence he proves is pinned on the picture as a note, the newest stamped in, with "N proofs found": the scene fills with his proof (`C.board: false` turns it off);
  - the check's new story (`checkStory`) shows its own picture with none of the lesson story's notes or marks;
  - a long story paragraph asked with choices (Who's right? and the like) shows as a compact page with the question under it; smaller choice, sort, pile and Who's right cards and Watch me sentence in the reading column (buttons stay 44 px+);
  - Try it's first item is never from `C.L3` (the review skill): fix (3).
- **`v2/app/reading/rd-compact.css`** (new) linked by r7-1, r8-1, r8-3 (grammar engine pages): the same compact sizes; fix (2).
- **`v2/app/grammar/gr-unit.js`**: one opt-in line, `C.scene.over(grew)` adds a lesson's own marks on the scene beside the note. No other page uses it.
- **r8-1**: the voyage on Dot's map: each right answer about a part lights that place (Bari, the sea, Alexandria, Kairouan, Cordoba) with a gold ring and star, one new place per answer, the glowing marker moves there, "N of 5 places proved"; the note moved to the top right so no city is covered.
- **r8-3**: the "real history / made up" piles are a green history book and a red novel with a ribbon; the sorted sentences fill the books.

## Checks (emulated Chromium, not a Chromebook)
- Robot play at 1366x768 (all right) and 390x844 (with misses) of the 7 at a0a38c353: 14 plays FAILS 0 (play.json rows).
- All 26 RDU pages replayed on the rd-unit change: 52 plays FAILS 0; r4-2 and r6-5 replayed after the last card-size tweak, FAILS 0.
- Fold probe (bottom of the lowest enabled button at 1366x768, every asking screen): 0 below the fold in the 7 (was: Who's right Hint and third choice, sort piles, r8-3 "Real history, or made up?" at 1117 px). Left: the **Next** button after a long answer sits under the fold; `PV.fb` scrolls the message into view but not Next. That is the shared stage (`stage/pv.js`), every lesson, not changed here.
- Rules check (audit.py, full run): 772 of 772 meet. mistakes.js on the 7: 0 found.

## Next step
A fresh LOOK (person, or a Claude look recorded as one) of the 7 at 1366 and 390 by a session that did not build or fix them, then `look.js add`. Score feel against COORD's 08:02 note.

## Open / not done
- COORD's fix (1) for r4-1 named "the silo, the mice and the candle he finds"; r4-1 now turns through the story's own three paintings (field, silo with mice, Rabbi Pinchas, the well) with the proof board; no new art was ordered.
- r7-1 kept its note scene (the grammar engine's); only the fold fix.

## For FIX-R72 (r7-2, not mine, active)
The fold probe on r7-2 after its 06abab21 fixes: Hint or Check below 1366x768 on 8 screens (we2, practice sorts, check, up to 1479 px). Linking `rd-compact.css` in `r7-2.html` (one `<link>`, as r7-1, r8-1, r8-3 do) is the same fix; left to its owner.
