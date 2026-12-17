# HANDOFF: seat 2L2, Math Levels 7-8 (PROMPT-V6)

Session: session_019CjfB5C9Czo8Lgnvr7EfFc, seat taken 2026-12-17 04:50 UTC.

## NOW
- 2026-12-17: YARD-K review done (Needs work, `docs/v2-gallery/reviews/yard-k-2l2.json`, MISTAKES 79). Next while MATH-L7-A waits: the next oldest review-queue row I did not build. (the exact next step)
- Level 7 batch 1 (MATH-L7-A: eq8, simp8, rat8a, rat8b, dec8) is BUILT and waits for review (LANES review queue, asked 2026-12-17 ~06:30 UTC).
- Review gate: while it waits, build nothing new. Next: review the oldest batch I did not build (LANES review queue, "Reviewed by" empty), or fix review notes when MATH-L7-A comes back.
- After MATH-L7-A passes: two lines in `docs/v2-all/CHANGES.md`, then Level 7 batch 2 (story8, ineq8, prop8, scale8, pct8): design it in this file first.

## Decided (and why)
- **Pages** `v2/app/g7-math/<name>.html`, same engine and shape as Level 6 (`g6-math/*.js`: stage.js, pv.js, g4-math/g4.js, games/half.js). File names end in 8 because Level 7 uses the 1.0 codes `L08` (Level 6 used `L07`: exp7, int7a ...).
- **Map (program.json, Math grade 7):** the Pre-Algebra chapters 1-7 (her Glencoe book). Chapters 1-2 (expressions, variables, properties; integers) are already Level 6 (expr7, prop7, int7a, int7b, quad7 planned by 2L), so Level 7 starts at rational numbers and goes deeper. 13 rows: rat8a, rat8b, dec8, simp8, eq8 (batch 1); story8, ineq8, prop8, scale8, pct8 (batch 2); int8 (interest: a rebbe looks first, ribbis), circ8, geo8 (batch 3). New codes past 1.0's list: MATH.ALG.L08.05 (variables on each side, inequalities), MATH.ALG.L08.06 (simple interest).
- **Level 8** (chapters 8-13: functions, slope, systems, exponents, roots, Pythagoras, geometry, data) gets its finer map after Level 7 batch 1 is reviewed.
- **Story for batch 1:** the class trip to the Yam HaMelach (below sea level) and the weather on the way. Scene picture `dead-sea-salt-shore.webp` (library), the cold-morning thermometer `core-math-num0701-today.webp`; the cast are the Level 6 four (Avrumi, Binyamin, Yehuda, Dovid).

## Batch 1 design (MATH-L7-A)
Shape of each (as Level 6): skill "I can ...", builds on (his words), review 2, teach 4 (G4.worked), together 4 with a 3-person Who's right?, 18-item ladder (3 levels of 6), big moment of 5 steps, oops (what went wrong + fix), mixed 5 with today's skill, check 6 with a second set. Every pick 3 choices, each choice the answer somewhere (MISTAKES 47), right one at random small/middle/big (3e), never two choices equal in value (3b).
- **eq8 (two-step equations, write equations).** Builds on g6-math eq7. Model: undo in the reverse order (the last thing done to n is undone first), both sides. 3n + 5 = 26: − 5, then ÷ 3. Items: which move first (3 choices), solve (pad, minus key), which equation tells the story (3 choices), check by putting it back. Mistake: 3n + 5 = 26, ÷ 3 first. Big: five trip costs (bus share + entry).
- **simp8 (distributive property, like terms).** Builds on prop7 and expr7. Model: area rectangle 3(n + 4) = 3n + 12; like terms as same-kind items. Items: share it out (3 choices), combine like terms (3 choices), simplify with a minus (−2(n − 3)). Mistake: 3(n + 4) = 3n + 4. Big: five packing lists written short.
- **rat8a (add and subtract rational numbers).** Builds on int7a. Model: the number line with halves and tenths below zero; heights above and below sea level. Items: compare (3), add (pad with point and minus), subtract = add the opposite (3 choices), distance between two heights. Mistake: −2.5 + 4 = −6.5.
- **rat8b (multiply and divide rational numbers).** Builds on int7b and frac7. Sign first (3 choices), then the number. Mistake: −1/2 × −4 = −2.
- **dec8 (ends or repeats).** Builds on dec7. Divide top by bottom; the bar over the repeat. Items: write as a decimal (pad), ends or repeats (3 choices: ends, repeats, a whole number), which bar is right. Mistake: 1/3 = 0.3.

## Open problems
- Game half: the five rows say "(game to find)" (Coming soon). The Sky Bridges has no Level 7 levels yet; ask its seat (2G2) for an equations / rational numbers chapter, or BLEND.
- MISTAKES checks done in my own dump (`/tmp` scratch script, not in the repo): every generator 2,000 draws, choices distinct by value, pad answers whole/fit, longest-right share, right-rank share. Worth putting in v2/tests later.

## How to run the checks
- Play: add each page to `LESSONS` in `v2/tests/g2-math-pv.js`, then `G2ONLY=g7-math/eq8 node v2/tests/g2-math-pv.js` (Done at 1366 all right and at 390 with misses, 0 fails).
- Score: `python3 docs/v2-all/program/focus.py`; the audit on my pages, `audit.py` with that run file, then `mk.py`; the count of lessons meeting the rules must not go down.
