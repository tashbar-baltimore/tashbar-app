# FIX1 HANDOFF (rule 11 for Level 2 spelling, units 2-15)

Seat: session_0185JPkxBZppDTjyh1BHKxgQ, taken 2026-12-16.

## Done
- Units 2-6 (`v2/app/g2-words/ws2.js` .. `ws6.js`): 0 READS flags (was 26, 22, 20, 24, 24). Review asked: FIX1-A in LANES.md.
- `decodable.py`: cast names and Hebrew words added to NAMES (its header already allows them).
- Play test: 10 OK, 0 fails (scratch runner: set `G2ONLY=g2-words/ws2,...` and call `v2/tests/g2-math-pv.js` with a chromium browser).

## How I fix a unit (so the next one is the same)
1. `python3 docs/v2-all/program/decodable.py --md docs/v2-all/DECODABLE.md`, read the unit's READS lines.
2. Only READS words are fixed (fields SENT, CLUE, hook title/lines/label, par, warm, review, heart, RHY, opts, done, oops opts/wrote, who show). "hears" lines (say, notes, why, hint) are lower priority and left alone.
3. New sentences use the unit's own words and Grade 1 patterns; one beat words only (syllables are Unit 26), no -ed/-ing.
4. Every new SENT blank is tried against all ten unit words (only one may fit); CLUE too.
5. The note to fix keeps its six misspellings; a misspelling that reads as two beats is shortened.
6. Rewrite the JSON inside `WSU(...)` with `json.dumps(d, indent=0, ensure_ascii=False)` (round-trips the file byte for byte).

## Decisions
- "lamb" (Unit 2 opening) became "sheep": the picture is a lamb, and a lamb is a sheep; "lamb" has a silent b (Unit 16).
- While FIX1-A waits for review, I keep fixing Units 7-15 (it is fixing a rule in my seat, not building new lessons), and review a batch I did not build when one is open.

## Also done
- Reviewed WS-G1-RULES (Level 1, 1L0's work): Needs work, `docs/v2-gallery/reviews/g1-words-rules-fix1.json`; MISTAKES 51.
- FIX1-A came back (REV3): one false why in ws3 (ss rule), small clue notes; all fixed; FIX1-A-FIX re-review asked.

## Done since
- FIX1-A-FIX passed (1L2); Abba, not Dad (ws2, ws5); CHANGES.md lines written.
- Reviewed WS-G45-FIX re-review 2 (1L2's): 3 wrong answers in g4 ws10 and ws15; `docs/v2-gallery/reviews/g45-words-fix2-fix1.json`.
- Units 7-11: 0 READS; false rules fixed in ws8-ws11; FIX1-B review asked.

## Done since (2)
- Units 12-15: 0 READS (decodable.py: 0 in all of Level 2); false rules hedged (ws12 y at the end / i before ld, nd; ws13 oa, ow; ws14 ea, y, who; ws15 ew, c, u). 8 OK, 0 fails. Committed, NOT yet asked for review (FIX1-B still waits; one batch at a time).

## Next step
- When FIX1-B comes back: fix every point, then add the FIX1-C row (Units 12-15) to the review queue (text ready: 'REVIEW asked (rule 11, and rule 1 in the same units): g2-words ws12 .. ws15 ...').
- While waiting: review any open queue row that is not mine; else look at the 'hears' lines (directions) for very hard words, lowest priority.

## Open problems
- none
