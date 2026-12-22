# GR2-FIX handoff (Grammar Grade 2: FIX and VERIFY (checks))

Owner: session_01AAtYykvnPrEcxqcoYczSUf, lock `claude/claim-gr2-fix`, taken over from GR-FIX (quiet since 02:53) at 2026-12-22 05:25 UTC.
Branch: claude/v2-all. `gr-unit.js` is GR-A's: not touched here. Grade 3 stays with GR-FIX / REV-GR3-FIX.

## Done (2026-12-22)
- g2-9 (M7c): wrong choices now as long as the right one in check #3, check #6 and the oops.
- g2-10 (S1, 10 of 18 acts): the six "One mouse, two ___" picks put the plural into a real sentence (gap act: "Two ___ ran past the cheese.").
- g2-32 (S1, 11 of 18): "Which words tell who is talking?" picks (L2, check) are now taps on those words in the sentence.
- g2-33 (S1, 9 of 18): five "Fix the title" picks (L3, check) are now "Build the title": tiles come both with a capital and small (`low: false`), so every tile choice is the capital rule.
- `node docs/v2-all/program/mistakes.js -v grammar/g2-9 grammar/g2-10 grammar/g2-32 grammar/g2-33`: 0 found.

## Next step
- Robot play of all 33 g2 at 1366 and 390 (STDAUDIT), audit.py, ledger; fix what fails; then ask a fresh review (GR-BUILD or any seat that did not write them) of g2-9, 10, 32, 33.

## Checks
- `node docs/v2-all/program/mistakes.js -v grammar/g2-1 ... grammar/g2-33`
- `G2ONLY=grammar/g2-1,...,grammar/g2-33 STDAUDIT=<file> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`, then `python3 docs/v2-all/program/audit.py <file>`
