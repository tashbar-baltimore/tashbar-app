# GR2-FIX handoff (Grammar Grade 2: FIX and VERIFY (checks))

Owner: session_01AAtYykvnPrEcxqcoYczSUf, lock `claude/claim-gr2-fix`, taken over from GR-FIX (quiet since 02:53) at 2026-12-22 05:25 UTC.
Branch: claude/v2-all. `gr-unit.js` is GR-A's: not touched here. Grade 3 stays with GR-FIX / REV-GR3-FIX.

## Done (2026-12-22)
- g2-9 (M7c): wrong choices now as long as the right one in check #3, check #6 and the oops.
- g2-10 (S1, 10 of 18 acts): the six "One mouse, two ___" picks put the plural into a real sentence (gap act: "Two ___ ran past the cheese.").
- g2-32 (S1, 11 of 18): "Which words tell who is talking?" picks (L2, check) are now taps on those words in the sentence.
- g2-33 (S1, 9 of 18): five "Fix the title" picks (L3, check) are now "Build the title": tiles come both with a capital and small (`low: false`), so every tile choice is the capital rule.
- `node docs/v2-all/program/mistakes.js -v grammar/g2-9 grammar/g2-10 grammar/g2-32 grammar/g2-33`: 0 found.

- g2-2: no scene on any screen (its big picture was the Zeidy portrait = the guide; the stage never repeats a picture already on screen): now `g1-sukkah-p8`. audit.py: g2-2 meets every rule but the review.
- All 12 g2 entries removed from `mistakes-baseline.json`; monday.json seat GR2-FIX (split `^grammar/g2-`), reviewer GR-BUILD.
- Robot play all 33: 66/66 Done (1366 all right, 390 with misses), 0 fails.

## Next step
- Record the play in play.json: `node docs/v2-all/program/ledger.js --play <commit> <json output>` (run with a runner that prints `{fails, oks}` as JSON).
- Fresh review asked (GR-BUILD or any seat that did not write them): g2-2, g2-9, g2-10, g2-32, g2-33. Fix its MUSTs.
- For GR-A (not ours): the scene note cuts off a long last line at 390x844 (g2-2 practice).

## Checks
- `node docs/v2-all/program/mistakes.js -v grammar/g2-1 ... grammar/g2-33`
- `G2ONLY=grammar/g2-1,...,grammar/g2-33 STDAUDIT=<file> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`, then `python3 docs/v2-all/program/audit.py <file>`
