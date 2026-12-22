# GR-A HANDOFF (Monday core: grammar maker scene, S1)

Seat GR-A, session_01XZmJ1esC8PRGMFVcPzDzCV, branch `claude/core-gr-a`. Board row: `docs/v2-all/STATUS.md` section Q.

## Done
- `v2/app/grammar/gr-unit.js` (the maker, one change for all 215 grammar lessons):
  - **Scene** (S1): `PV.run({ scene })` from each lesson's own story picture (`C.hook.pic`, already in art/); grows = pinned notes (`/pics/game-e4-note.webp`, catalog row exists) in two rows along the top, one per first-try right answer; Done shows the scene he grew. `C.scene` overrides any part (`pic, alt, at, grows, off`); `C.scene = false` keeps the old screens.
  - **Choice questions become acts on the scene**: every `pick` (warm-up, together, practice, mixed, check, big moment, What went wrong fix) plays as the Word Study "put it in" kind: the choices are cards, he puts the right one onto the note on the scene (`at`, default bottom band x50 y82 w92). A sentence with a gap `___` sits on the note with the gap empty. `who` (Who's right?), `findall`, `wbuild`, `sort` stay as they are.
  - **Big moment**: its own picture (`C.big.pic`) is the scene for those steps; each fixed line goes onto the note.
  - **M3c / M7c**: cards are shuffled each time (except `keep`, an order that means something; a gap word is always shuffled); `shufPicks` on by default.
  - **Voice not cut off**: a scene question says its title, then the whole question; the second line goes on from the first instead of restarting (maker wraps `STAGE.speak`, only when the new line starts with the line being said).
- `node docs/v2-all/program/mistakes.js grammar`: **215 lessons, 0 found** (was 292: S1 215, M3c 70, M7c 7).

## Also done
- Sorting piles (up to 3) sit on the picture (`places`, bottom band).
- Fix: the big moment's card copy dropped its cards (letters showed); the story picture now comes back after the big moment (`PV.L.scene` is `SCN` itself; kept apart in PIC0).
- Grammar rows removed from `docs/v2-all/program/mistakes-baseline.json` (215; none added). `v2/tests/mistakes.js`: none new; its one fail is Word Study Level 2 "words not taught yet" (decodable.py), not grammar, there before this branch.
- Robot sample (g2-5, g3-39, g4-12, g5-37, g6-29, g4-12): 12 runs Done at 1366 and 390 with misses, 0 fails (before the PIC0 fix; the full run below is on 8c2bd94).

## Next step (exact)
1. Full replay running (commit 8c2bd94): runner `/tmp/claude-0/s/098091695871/scratchpad/runall.sh` = per grade `OUT=play-gN.json STDAUDIT=aud-gN.json G2ONLY=<that grade's pages> node gr-full.js` (gr-full.js: launches chromium, calls v2/tests/g2-math-pv.js, writes {fails, oks}). A new session: re-create the runner (10 lines) and run it again; the scratchpad does not survive.
2. When done: merge the aud files, `python3 docs/v2-all/program/audit.py <aud.json>`; `node docs/v2-all/program/ledger.js --play 8c2bd94 play-g2.json ... play-g6.json`; `node docs/v2-all/program/core.js`.
3. Fresh review (independent reviewer agent) of g2-5, g3-39, g4-12, g5-37, g6-29 -> `docs/v2-gallery/reviews/grammar-scene-gr-a-rev1.json`; fix its must-fix list in the maker; tell GR-B the maker is ready.

## Decisions
- No engine (pv.js) change: a shared-engine change would void other subjects' kept passes. All in the maker (+ a small maker-local style).
- No `look.why` excuse anywhere.

## Open problems
- **Review 1** (`docs/v2-gallery/reviews/grammar-scene-gr-a-rev1.json`, fresh reviewer, 2026-12-22): all answers right; all five samples FAILED feel (2-3) and words (1: "Put it on the note." with no note). Fixed in 847e650: the note is real art on the picture; a sentence is written on the note and he fixes it there (takes the old line off and puts the right one in, the "fix" kind of the engine); a gap stays a gap on the note; a word answer goes on the note beside its sentence; big moment no longer shows the lines twice and its fixed lines are on the note; g3-39 oops and g4-12 step 4 lines. **A second fresh review is needed** before anything is called done.
- Not fixed yet (from review 1): (a) the note's place on each picture (`C.scene.at`) is one default (x50 y80 w78); on some pictures it covers a story detail (g3-39 empty cupcake spot, g2-5 cat). Set per lesson where it matters. (b) Tap items (findall) are not on the picture (engine has no `at` for findall; no engine change on this seat). (c) Runs of the same screen in a ladder (g2-5 L2 six taps, g6-29 L1 seven gap picks) are lesson data. (d) **TEACH-PRACTICE-DEEPEN 1b:** lessons with a game level still run the 12-15 practice, the big moment and mixed review; the rule says a short try of about 6 and no mixed review. That is a shape change for every grammar lesson (Word Study has it as LEAN); not started: decide with COORD/CORE before Monday. (e) g5-35..39 have 10 check items, so set B has 4 under "6 questions" (GR-B's Level 5 fixes).

## Checks
- `node docs/v2-all/program/mistakes.js grammar`
- robot: `G2ONLY=grammar/g3-5,... node <runner>` (see above)
