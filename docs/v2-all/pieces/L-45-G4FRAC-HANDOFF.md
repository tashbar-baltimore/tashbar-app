# L-45-G4FRAC HANDOFF: Grade 4 fractions unit (efr5, mix5, afr5) on the river rope

Seat L-45-G4FRAC (part of L-45's lessons; L-45 quiet since 2026-12-20 18:05). Lock `claude/claim-math-finish-L-45-g4frac`.
Work branch `claude/festive-wright-71rmhk`, merged into `claude/v2-all` after every step. Session session_01JPKZXDSYPw7HZBdZUg2t7c.

## Done (2026-12-21)
- **One world for the unit: the River Run's own dock** (`game-river-open-3`, a rope of red floats across the water). Shared file
  `v2/app/g4-math/rope.js` draws the rope as the number line over the painted rope (a water-coloured strip hides the painted floats,
  so he counts only real parts): posts at the wholes, a float at each equal part, a boat he moves, gold marks for an older cut,
  hops for adding and taking away. The grower is the River Run's cargo crates on the quay. No new art needed.
- **The move is the game's move:** he taps the float where the number is. The River Run levels W1 (efr5), W2 (mix5), W4 (afr5) are
  "steer to the float", so the lesson and its game use one model (already wired in `v2/app/games/half.js`; PV.run `game` set).
- **efr5** (same place, new name; compare with different bottoms), **mix5** (mixed number to a fraction and back, rope 0 to 3),
  **afr5** (add, take away, mixed numbers: hops) rebuilt in the 1b shape: Today, warm-up, Watch me + Together for each way,
  a short try of 6 in 3 levels, the check (6, no hints: labels and gold marks hidden, only "what to tap" stays), Eli's mistake
  in each check (1/2 = 2/3; 2 3/4 = 5/4; 2/5 + 1/5 = 3/10), and an own reteach another way. Big moment, What went wrong,
  mixed review and slips removed (1b: the game does them).
- Checks: `node docs/v2-all/program/mistakes.js -v g4-math/efr5 g4-math/mix5 g4-math/afr5` = 0 found (their 3 S1 baseline
  entries removed); `audit.py`: all three meet every rule; `G2FAILB=1` play test at 1366 and 390 with misses: Done, 0 fails
  (test entries now minPaid 9, product 0). Looked at hook, watch me, together, practice, check and reteach at 1366 and 390.

## Preview
- Private review page with all three lessons playable (a copy of the built app, paths made relative): https://claude.ai/artifact/LMXfiPAvkStWudveFRrJBg
  Rebuild: `V2_OUT=<dir> node v2/build.js`, copy the lesson, stage, half.js, fonts and used pics, make `/pics/`, `/stage/` ... relative.

## Review
- Fresh review `docs/v2-gallery/reviews/l45-g4frac-fresh.json` (797eaba34): 0 wrong keys, 1 wrong reteach line; 6 must-fixes. All fixed.
- Re-review `l45-g4frac-fresh2.json` (c22462722): **0 wrong; feel 4/4/4, pair 4/4/4, words 4/4/4; lowest score 3 (mix5 pictures)**.
  Its one remaining must-fix (mix5 keypad screens over 768 at 1366) is fixed after it: the tap's help hides when the keypad opens,
  a shorter keypad on wide screens, and the warm-up is a rope tap; measured every mix5 screen = 768 at 1366x768.
  Also fixed after it: afr5 never repeats a Watch me or Together problem (and a loop that could spin forever is gone), efr5's reteach
  try and compare items never repeat a recent question, float labels hide only under gold labels.

## Exact next step
1. Done for builders. Before "RULES KEPT": a short re-look of the mix5 keypad fix by a fresh reviewer (optional), then the unit's
   own pull request to main (v2/ only) when the HoS opens math lessons behind the Royal Road.
2. Still open (should-fix, not blocking): Eli's wrong place shown on the rope (efr5), the shared "At home" box (G4.done), one long
   arc for a whole hop.

## How to run the checks
- `G2FAILB=1 G2ONLY=g4-math/efr5,g4-math/mix5,g4-math/afr5` with the G2 player `v2/tests/g2-math-pv.js` (a runner that launches
  chromium and calls the module with the browser); add `G2SHOTS=<dir>` for pictures.
- `STDAUDIT=<file> STDAUDIT_FAST=1` the same run, then `python3 docs/v2-all/program/audit.py <file>`.

## Decisions
- The scene is the game's dock picture, not the bakery: the game half is The River Run, so the same rope teaches and practises.
- The tap is the answer (one move); a number to write comes after the tap only where writing it is the skill (mix5's new name).
- Mixed numbers in the rope picture: the whole big, the fraction smaller beside it (RO.smix); in the text, stacked (RO.mn).

## Open
- On a phone the rope labels are small (the picture is 350 px wide); readable at 390, bigger text set for narrow screens.
- dec5 and adec5 (decimals) stay with L-45; they could use the same rope (tenths, hundredths) later.
