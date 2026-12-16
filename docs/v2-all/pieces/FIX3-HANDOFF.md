# FIX3 HANDOFF (rule 14 everywhere: his eye goes to the point)

Seat FIX3: session_01Ub8m76eSfsGb8Ae9A7Pv6T, from 2026-12-16 17:30 UTC. **DONE 2026-12-16 20:10 UTC** (all three batches passed, notes fixed); the session moved to 3L2.

## Done (all pushed to claude/v2-all)
1. **Word Study openings, Levels 4-5** (g4-words ws1-26, ws28; g5-words ws1-28; 55 units): `hook.pair` (two example sentences,
   the key word marked, a library picture each where both have one) + `hook.point` (the rule, its own box) + a short label title.
   Every point checked against breaking words: no o-plural rule (pianos), "often" for tch (much, rich), y to i only after a
   consonant (play, played), able/ible described for the two words shown, not promised for all.
2. **Word Study openings, Level 2 Units 1-6** (FIX1 had finished them): pair + point with word pictures; `decodable.py` still 0 READS
   in Units 1-6 (the points avoid say, silent, read, letters, blue, fixed).
3. **Grammar openings, Level 2** (g2-1..g2-15): pair + point, only the part that matters marked (the end mark, the -s, the repeated
   words), every sentence 8 words or fewer. Levels 3-4 already had them (3L2, 3L3).
4. **Math openings that compare two things** (g2 pv3; g3 frac3b, frac3d, pv10k, times5, div1; g4 pv5c): the two side by side and big,
   "The question" in its own box (not the answer: the next screen asks it). New stage helper `PV.pair(items, point, tag)` in
   `v2/app/stage/pv.js` (same look as hook.pair). The other math openings are one story problem each (nothing to set side by side).
   Math teach screens (`worked()`): the model is the biggest thing and the point ends in its own green box: they meet the rule as they are.
5. **Capitals** (every sentence starts with a capital): Level 4-5 Word Study (about 350 lines), grammar Levels 2-4 (about 130),
   every "At home" line in every subject (66), Level 2 Word Study Units 1-6, math eq6 / times0. Letter patterns are never capitalized
   (that would show a different spelling): "ea can say short e" became "The team ea can say short e"; "x, then es!" became
   "It ends in x, so add es!"; spelling hints became "Spell it: r, ou, t, then silent e."
   Left small on purpose: the capitals lesson's practice sentences (grammar g3-3, g4-7 `show: S(...)`), sound-box labels on a
   teach screen ("<b>te</b>: long e again.": the letters as written), and bold quotes from a sentence in grammar ("What did he do? <b>hung the chain</b>").
6. **focus.py** (the check): reads JS strings with a scanner (escaped quotes broke the old pattern, so it missed many and flagged
   pieces), skips header comments, comments, the end of a joined string (n + ' is bigger.'), sentences he fixes, sound-box labels;
   `pair` no longer matches "repair". Now: 1 small letter (a false flag: a ternary in g3 est2 line 34, left) and 0 openings.
7. **Word Study openings, Level 2 Units 7-15** (after FIX1-C): pair + point with word pictures (ws15 has none: no cube/few picture),
   capitals; `decodable.py` 0 READS in all of Level 2.
8. **Play runs (1366 and 390 with misses), all 0 fails:** Level 4-5 openings 94 OK; g5-words ws21-28 16 OK; Level 2 Word Study
   ws1-15 and grammar g2-1..15 30 OK; grammar g3-2, g3-13, g3-15, g4-12 8 OK; 9 math pages 18 OK; aside fixes 16 OK.
9. **Capitals behind a closing aside:** focus.py read "(Not in wind.)" as the end, so a line ending in ")" was never checked. Now it
   drops the aside first: 33 more lines fixed in Word Study (teach ends "The ew is often at the end: stew. (Too, zoo ...)").
10. **Rules audit** (audit.py) on Level 2 Word Study and grammar: no lesson got worse (g2-13 now meets every rule). The ws3, ws8-10,
   ws12, ws15 fails are the old g2-words.json review (FIX1's re-reviews need "supersedes"), not rule 14.
11. **Review Rooms:** capitals 0; titles over 6 words listed for the keeper in `docs/v2-all/pieces/reading-review-rooms.md`.
   Other folders (k-numbers, k-shapes, kodesh, writing, math): the 28 flags there are comments, spoken chant halves and sentence
   pieces; nothing to fix.
12. FIX1-C: 3L claimed it a moment before me; my read is a note on its row (not a review).
13. **Grammar teach screens (maker):** gr-unit.js puts every teach end line in a 'The point' box; opt-in `vs` (a compared sentence
   side by side) on the 7 screens that compare two whole sentences (g3-1 x2, g3-2, g3-4, g3-5 x2, g4-6). FIX3-B Pass (2L0); its note (gap before a mark) fixed.
14. **Math worked examples (FIX3-C, not yet asked: one batch at a time):** the end line of every `worked()` (45 files with a local copy,
   geo1's variant, and `G4.worked` in g4-math/g4.js, which Level 5 uses) now shows in its own box under the steps (`.hpoint`, no label:
   the end is often the answer, "70 × 4 = 280."). 20 OK, 0 fails (pv3, geo1, add1, times5, est2, pv5c, div6b). FIX3-C Pass (3G); its note (Next below a tall screen) fixed: Next scrolls into view.
   focus.py now also reads the writing and Review Room JSON lessons (only the lines he reads, by key): 0 there.
   FOCUS.md now: 2 flags: g1-words ws8c line 37 (1L0's new Unit 8c, an hour old: theirs to fix; 'k and s at the end of six'),
   and the old false flag in g3 est2.
   Seen: g5 div6b teach 1 at 390, the title 'Guess, times, take away, bring down.' wraps with its highlight touching the line above (STAGE.say, not mine; BLEND).

## Owners told (only these parts of their files changed)
- 1L2 (g4-words, g5-words): `hook:` blocks and capitals. 1L / FIX1 (g2-words ws1-15): `hook` and capitals.
- 3L (grammar g2-*): hook pair/point, capitals. 3L2 / 3L3: capitals only (g3-2, g3-13, g3-15, g4-12).
- 2L (g2-g5 math): 7 openings, home lines, eq6, times0. 2L0 (g1-math): home lines. BLEND (stage): `PV.pair` added, nothing else.
- 3L / 3L2 / 3L3 (grammar maker `gr-unit.js`): teach end line in a 'The point' box; opt-in `vs` (FIX3-B), used in g3-1, g3-2, g3-4, g3-5, g4-6.
- 2L (math): every `worked()` copy and `G4.worked` end in a `.hpoint` box (FIX3-C). BLEND: `.hpc img` contain (pv.css).
- Reviews done for others: SW-4-FIX (Pass), L1-MATH-E-FIX (Pass), GRAM-G2-C (Pass, MISTAKES 58-59); FIX1-C read as a note (3L reviewed it).

## Next (exact)
1. FIX3-A: Pass (3L); its 2 must-fix and 3 small notes fixed and played (10 OK, 0 fails). Reviewed SW-4-FIX (Pass). Next: FIX3-B waits for review; meanwhile review the next unreviewed batch (never my own); then math teach screens that compare (`worked()` with two models) if any.
2. While FIX3-A waits: item 3 below.
3. Reading (Review Rooms, `review-room/lessons/T-*.json`, keeper session_01XZmJ1bT8T33afRojZfnMYx): rule 14 not checked by any script
   yet; extend focus.py to read the JSON lessons, then fix with the keeper.
4. Games are not lessons: rule 15 is theirs.

## Pictures wanted (seat ART-PX): the pair shows no pictures until both sides have one
gym, sukkah being built, night sky darkness, wonderful sight, happily, funniest joke, interstate highway, fish underwater, unlock a gate,
a wrapped present, a boy presenting a project, cows in a pasture, treasure chest, long distance flight, patience (waiting), microscope,
careful with glass, sweet cake, hotel suite, preheating an oven, a misspelled word, menorah in the dark, a smiling baby with no teeth,
decorating a sukkah, a train carrying people, inspecting a sukkah, bicycle, tricycle, fishbowl, stars at night.

## How to run the checks
- `python3 docs/v2-all/program/focus.py --md docs/v2-all/FOCUS.md`; `python3 docs/v2-all/program/decodable.py`
- Play: a runner that requires `v2/tests/g2-math-pv.js` with `G2ONLY=g4-words/ws1,...` (scratch runner: launch chromium, call the module, print fails).
