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

## Next step
- Units 7-11, same steps (also: no 'short vowel, then s: ss' or other rule a common word breaks, MISTAKES 1); ask review FIX1-B for 7-11 when FIX1-A-FIX is back. If a review is open and not mine, review it first.

## Open problems
- none
