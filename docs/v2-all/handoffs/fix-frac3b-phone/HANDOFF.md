# FIX-FRAC3B-PHONE — HANDOFF

Seat: FIX-FRAC3B-PHONE (lock `claude/claim-fix-frac3b-phone`), session_01CJTs1dqhHAdFw7VBeF1pj8. Branch `claude/fix-frac3b-phone` (from claude/v2-all).

## The fail
Candidate run 6 (51705303962, 4f5e3771e), g2-math-pv.js: `G2 Math g3-math/frac3b: no new question at check (390px)`
{"kind":"fbar","short":"cover 1/4/8","head":"On your own · 1 of 6","h1":"Shade the same as 1/4."} then "did not reach Done".

## Cause (a real lesson bug, in the shared stage)
frac3b's check set is fixed and always opens with "Shade the same as 1/4." in 8 pieces; practice Level 3 draws a random
cover pair that includes 1/4 in 8. When practice ended on it, the check opened with the very same question (he had just
been shown its answer). PV.check already tries 12 draws to avoid "the question asked just before the check", but a fixed
set draws the same every time, so it kept the repeat. Reproduced: 1 in 12 local runs, logged last item == first check item.

## Fix
`v2/app/stage/pv.js` PV.check: if the chosen set still opens with the question just asked, another question of the same set
goes first (one that was not just asked, and no two the same in a row). Any lesson with a fixed check set gets it.
`v2/tests/check-fresh.js` (new): on the real frac3b page, a fixed set after "1/4 in 8" starts with another question, all 6
asked, none twice in a row; a set that opens with something new keeps its order.

## Evidence
- check-fresh.js: ok with the fix; FAIL without it ("the check opened with the question just asked").
- G2ONLY=g3-math/frac3b,g3-math/div3 g2-math-pv.js: 4 ok (both to Done at 1366 and at 390 with misses).
- As a boy, 390 and 1366: the check opens with "Shade the same as 2/5." after practice ended on 1/4 in 8; 0 page errors.

## Open (for the frac3b owner, not changed here)
- The second set after a missed check is the same fixed set again (only I.same() varies): the "new set never repeats" rule
  cannot be met for frac3b. A check set that draws its pairs (as practice does) would give a really fresh second set.
