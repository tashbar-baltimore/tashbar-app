# L-45-G5FRAC handoff: Grade 5 fractions unit (ufr6, mfr6, dfr6)

Seat: L-45-G5FRAC (part of L-45), session_01JPKZXEoN3irW8PctVPiF67, lock `claude/claim-math-finish-L-45-g5frac`,
work branch `claude/compassionate-pascal-krrzjb`, merged into `claude/v2-all` after every step.

## Done (2026-12-21)
- One world for the unit: the shul kitchen before the kiddush (`g3-kiddush-kitchen-wide`, library art; the big empty counter is
  where the work happens). No new picture order: the models (jugs, pans, cups, plates) are drawn on the counter, as frac7 does.
- All three lessons rebuilt in the 1b shape (today, one warm-up, Watch me + Together for each way, a short try of 6, the check),
  each with its own "another way" reteach (`L.reteach`), no big moment / mixed review / oops screen:
  - **ufr6** pour: two jugs (a/b and c/d) and a big jug. He taps + part until both jugs' lines land on a mark (green; red when not),
    pours, counts the parts (any common bottom is right). Stories: he picks "Pour together" or "Pour out" from the words.
    Check: Who's right? (the bottoms-added mistake), a mixed-number pad. Reteach: strips cut smaller, 2/5 shown too small.
  - **mfr6** serve: a/b of a pan has kugel; he cuts across into d rows, taps c rows, then types the pieces of the WHOLE pan and the
    pieces served. cups: he fills a/b of N cups set in b rows. Check: Who's right? ("times makes it bigger"). Reteach: a long strip.
  - **dfr6** share: 1/b of a pan, w plates; he cuts it across into w parts, gives them out, says what part of the whole pan each
    plate gets. pieces: w pans, he sets the pieces a pan (b), counts w × b. Check: Who's right? (4 ÷ 1/3 = 4/3). Reteach: hops of 1/4.
- Every act has `auto(wrong)` for the robot; a no-repeat guard stops the same question twice in a row (it made the robot stall).
- Game halves wired: `v2/app/games/half.js` ufr6 → River Run W5, mfr6 → W6, dfr6 → W7 (G-WATER built them; its handoff listed this
  wiring as its next step).
- Baseline: g5-math/ufr6, mfr6, dfr6 removed from `mistakes-baseline.json` (S1, and dfr6's M7c).
- Test list: their entries in `v2/tests/g2-math-pv.js` are minPaid 9, product 0 (the 1b shape).

## Checks (all passing at 05d9530a8)
- `node docs/v2-all/program/mistakes.js -v g5-math/ufr6 g5-math/mfr6 g5-math/dfr6` → 0 found
- robot play to Done at 1366 (all right) and 390 (with misses), and with `G2FAILB=1` (reteach path): FAILS 0
  (runner: a script that launches chromium and calls `require('v2/tests/g2-math-pv.js')(browser)` with `G2ONLY=g5-math/ufr6,...`)
- `STDAUDIT=... STDAUDIT_FAST=1` run + `python3 docs/v2-all/program/audit.py` → all three meet every rule
- Looked at hook, Watch me, Together, practice, check at 1366 and 390 (screens in the session scratchpad, not stored).

## Fresh review 1 (`docs/v2-gallery/reviews/l45-g5frac-fresh.json`, build 05d9530a8)
0 wrong answers in all three. Scores: ufr6 5,5,4,3,4,4,5,3,5 feel 3 pair 4 words 4; mfr6 the same; dfr6 4,5,3,3,3,4,5,3,5 feel 3 pair 4 words 2.
FIXED after it (2026-12-21 ~17:25 UTC): full jugs drawn for mixed numbers (ufr6); w pans drawn for a whole times a fraction, Avi's
"times makes it bigger" slip is N × top, plainer hints, level names (mfr6); a Watch me for flip with pictures, flip items on a picture
and in plain words ("Flip the 3. What number is missing?"), skill line "I can do 1/2 ÷ 3 and 3 ÷ 1/2.", the pieces story asks how many
boys, shorter hints (dfr6); common bottom at most 12 (ufr6, matches River Run W5).
NOT fixed, and why feel is 3: the jugs, pans, cups and plates are drawn in code on the library scene. The reviewer (and the
"Real art" rule) wants pieces from a world kit. **Waiting for art:** a kiddush-counter kit (empty glass jug, kugel pan seen from
above, a kiddush cup, a plate) would let the same acts use painted pieces. **ORDERED 2026-12-23: `docs/art-orders/G5FRAC-KIT.md` (empty jug, kiddush cup empty and full, plate; the kugel pan is already `bake-kugel-pan`).**

## Next step (exact)
1. A second fresh review of the fixed version (feel and pair 4+, words 3+). If feel stays 3 only because of the drawn pieces, the
   unit is "waiting for art": order the kit (art rule d, one world-kit order), then place it.
2. Then a person looks at the three on the look link (refresh `claude/v2-all-look`, BUILDER-PROMPT step 7) at 1366 and phone size.

## Open
- Answers are not simplified (2/12, 9/4): the River Run W5-W7 ropes take them the same way; simplest form is not a Level 5 goal here.
