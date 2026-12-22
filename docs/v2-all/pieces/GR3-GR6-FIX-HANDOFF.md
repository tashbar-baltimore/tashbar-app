# GR6-FIX and GR3-FIX handoff (session_01T4M7XpxozMkyVf2M3nZWkN, 2026-12-22)

## What was asked
The scene rule (S1): at least 2 of every 3 practice and check questions are acts (tap, build, sort, tap-every, gap).
9 Grade 6 grammar lessons failed it: g6-2, 3, 6, 8, 32, 36, 37, 38, 39.

**Grade 3 (GR3-FIX): withdrawn as a double claim.** Session_015qpxB9RjEc4MiHpYMHajvV claimed the same 18 Grade 3 lessons at 05:25 and merged first; its files are kept. From this seat only the missing alt orders and fixed-order marks in g3-14 and g3-25 were added (tworight 0 fails; both left `tworight-baseline.json`).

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
- `node docs/v2-all/program/mistakes.js` 0 on all 9; their S1 lines left `mistakes-baseline.json`.
- `node docs/v2-all/program/tworight.js` 0 fails on all 9.
- Robot `v2/tests/g2-math-pv.js` (G2ONLY, and G2FAILB=1) to Done at 1366 and 390: all 9 clean.
- Fresh review `docs/v2-gallery/reviews/gr6-fix-rev1.json` (fixed: one wrong card, missing alts; none below 3).

## Scripts used (scratch, not in the project)
The conversions were made by small Python scripts and then read line by line; anything odd was fixed by hand.

## Open
- The person look at 1366 and 390 for all 9.
- Shared `v2/tests/tworight.js` fails on grammar/g5-46 and g5-48 (Grade 5 builders' new lessons, not this seat's).
