# GR6-FIX and GR3-FIX handoff (session_01T4M7XpxozMkyVf2M3nZWkN, 2026-12-22)

## What was asked
The scene rule (S1): at least 2 of every 3 practice and check questions are acts (tap, build, sort, tap-every, gap).
27 grammar lessons failed it: Grade 6 (g6-2, 3, 6, 8, 32, 36, 37, 38, 39) and Grade 3 (g3-1, 2, 9, 14, 18, 19, 22, 25, 28, 29, 30, 31, 35, 38, 39, 41, 45, 48).

## What was done
Each lesson's own data was changed; the maker `gr-unit.js` (GR-A's) was not touched.
- "Which word is the X?" on one sentence became "Tap the X." (only where no other word in the sentence fits).
- Runs of the same "what is it?" pick became sorts (2 or more bins in every sort).
- Pairs of "Which one is right/wrong?" became one tap-every set of 4 to 6 cards.
- "Which is the plural of X?" became a build with the wrong spellings as tiles.
- Join-the-sentences picks became builds (time-order builds marked `one: 'time order'`).
- End-mark picks got a `___` so the maker plays them as the gap act.
- Swapped orders the two-right check found (names, lists) were added to alt.

## Checks (all on the shared build)
- `node docs/v2-all/program/mistakes.js` 0 on all 27; their S1 lines left `mistakes-baseline.json`.
- `node docs/v2-all/program/tworight.js` 0 fails on all 27; g3-14 and g3-25 left `tworight-baseline.json`.
- Robot `v2/tests/g2-math-pv.js` (G2ONLY, and G2FAILB=1) to Done at 1366 and 390: Grade 6 all 9 clean; Grade 3 see STATUS.
- Fresh reviews: `docs/v2-gallery/reviews/gr6-fix-rev1.json` (fixed: one wrong card, missing alts); `gr3-fix-rev1.json`.

## Scripts used (scratch, not in the project)
The conversions were made by small Python scripts and then read line by line; anything odd was fixed by hand.

## Open
- The person look at 1366 and 390 for all 27.
- Shared `v2/tests/tworight.js` fails on grammar/g5-46 and g5-48 (Grade 5 builders' new lessons, not this seat's).
