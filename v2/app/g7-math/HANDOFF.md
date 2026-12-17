# HANDOFF: seat 2L2, Math Levels 7-8 (PROMPT-V6)

Session: session_019CjfB5C9Czo8Lgnvr7EfFc, seat taken 2026-12-17 04:50 UTC.

## NOW
- MATH-L7-A PASSED (REV3, 0 wrong, all 4s); REV3's 3 small notes fixed; CHANGES.md lines written; eq8 "class trip" became "Our trip" (rule: never "class" on screen). YARD-K reviewed (Needs work, MISTAKES 81).
- Building Level 7 batch 2 (design below), one lesson at a time, pushed after each: story8 -> ineq8 -> prop8 -> scale8 -> pct8. Then section 4 on all five, then ask for review (MATH-L7-B).
- Exact next step: the first lesson in the list above without a .js file in this folder (all five built; next: section 4 steps on the batch, then ask review MATH-L7-B 2026-12-17: generator dump 0 bad, play 1366 + 390 OK, screens looked at). ineq8: the screens showed a wrong key (4n − 6 = 3n + 6 keyed n = 3); fixed, and every n-on-both-sides item is now solved from its shown equation by value, 8,000 draws, 0 wrong (scratch chkeq.js). Do the same value check on every new equation generator.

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

## Batch 2 design (MATH-L7-B)
Same shape as batch 1 (copy eq8.html; review 2, teach 4, together 4 with a 3-person Who's right?, 3x6 ladder, a big moment of 5 (pick then pad), oops, mixed 5 with today's skill, check 6, the check never starts with the mixed review's last kind).
- **story8** (NUM.L08.05) "I can solve stories with numbers below zero." Builds on rat8a/rat8b. Picture `core-map-eretz-yisroel`. Heights (about): Chermon 2,814 m, Yerushalayim 754 m, Kinneret −209 m, Yam HaMelach −430 m. Items: far (how far apart, pad), temp (start and change, pad), owe (money below zero), pt (read a point on a drawn grid: (x,y) vs (y,x) vs one sign flipped, x ≠ ±y, no zeros), quad (which quadrant, 4 choices, never on an axis), dist (two points with the same x or y: pad). Big: five places on the map grid.
- **ineq8** (ALG.L08.05) "I can solve with n on both sides, and an inequality." Builds on eq8. Picture `city-bus-seats-inside` (at most 40 seats). Items: next (take the smaller n-term from both sides, pick what is left: right / added / took from one side only), both (pad, neg), line (an SVG number line with an open or filled dot and an arrow: pick n > a / n ≥ a / n < a), ineq (solve to n > a: pick 3; dividing by a minus flips the sign), fit (which number makes it true: exactly one of three by checking). Two-right: an inequality has many answers, so a "which number" pick is checked by value, and a "which inequality" pick is checked against the line at 5 test points.
- **prop8** (ALG.L08.01) "I can find a unit rate and solve a proportion." Builds on Level 6 ratios. Picture `core-math-alg0702-today` (two boxes of cereal). Items: rate (pad, dec), buy (which is the better buy: 3 deals, unit prices all different), solve (a/b = n/d, pad), prop (is the table proportional: Yes k = .../ No, checked by every row), k (y = kx, pad). Big: five shop compares.
- **scale8** (GEO.L08.01) "I can use a scale to find real sizes." Builds on prop8. Picture `baltimore-map-with-key`. Items: real (map cm to km, pad), map (km to map cm, pad dec), sf (scale factor of two similar shapes, pad), side (the missing side, pad), area (the area grows by k², pick k / 2k / k²). Big: five map trips.
- **pct8** (ALG.L08.02) "I can find a percent of change." Builds on prop8. Picture `core-c45-p-bakery`. Items: of (percent of, pad), what (what percent, pad), whole (the whole from the part, pad), chg (percent of change up or down: pad; the slip divides by the new number), sale (sale price, pad dec), dir (pick: up 25% / down 25% / up 20%, checked by value). Big: five bakery prices.

## Open problems
- Game half: the five rows say "(game to find)" (Coming soon). The Sky Bridges has no Level 7 levels yet; ask its seat (2G2) for an equations / rational numbers chapter, or BLEND.
- MISTAKES checks done in my own dump (`/tmp` scratch script, not in the repo): every generator 2,000 draws, choices distinct by value, pad answers whole/fit, longest-right share, right-rank share. Worth putting in v2/tests later.

## How to run the checks
- Play: add each page to `LESSONS` in `v2/tests/g2-math-pv.js`, then `G2ONLY=g7-math/eq8 node v2/tests/g2-math-pv.js` (Done at 1366 all right and at 390 with misses, 0 fails).
- Score: `python3 docs/v2-all/program/focus.py`; the audit on my pages, `audit.py` with that run file, then `mk.py`; the count of lessons meeting the rules must not go down.
