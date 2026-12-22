# GR-BUILD handoff (CORE-28 seat: Grammar Level 5 BUILD + FIX)

Owner: session_019CjfB3zsWm4uSjFBSCM6Mq (claimed 2026-12-22). Branch: claude/v2-all. Due ready-for-final-review Sat 2026-12-26 12:00 ET.
Same job as MONDAY batches GR5-BUILD and GR5-FIX (monday-batches.json owner GR-BUILD). Reviewer: GR-FIX (fresh agent).
Files only this seat writes: `v2/app/grammar/g5-*.js|html`, `docs/v2-all/program/gr5-wire.py`, this file.

## The job
1. BUILD 38 rungs: g5-16..g5-34 (program.json Level 5 rows 16-34 = GRAM.L05.13-29 + MECH.L05.04, 05) and g5-50..g5-68
   (rows 50-68 = GRAM.L05.41-55 + MECH.L05.10-13). File g5-N = program.json Level 5 grammar row N.
   Plans: `grammar-3L3-G5D-PLAN.md` (16-20), `grammar-3L4-G5D-PLAN.md` (50-54); rows 21-34 and 55-68 have no plan yet: plan in the
   lesson file header (rules taught, break cases kept out, two-right test, Who's right? rotation), as g5-16 does.
2. FIX g5-1..15 and g5-35..49 (MISTAKES S1, M3c, M7c in mistakes-baseline.json). Each has a game level, so per TEACH-PRACTICE-DEEPEN
   1b they take `short: true` (RD-BUILD's maker option: watch me + together per way, a short try of 6, the check; no big moment, mixed
   review or What went wrong?) plus `scene: true`, then their practice/check items moved to acts (taps, gaps, builds, sorts).

## Done
- Claim (STATUS K, batches.json, monday.json, monday-batches.json).
- Maker `gr-unit.js` (shared; told GR-FIX by message), opt-in, backward-safe: `scene: true` (big-moment picture, pinned notes grow along
  the top, off on Done) and `look`; with `scene` or `gap: true` a GR.pick whose show has one ___ and 1-3-word choices is played as
  putting the word into the sentence (act: true, drawn: 1, auto for the robot). CHANGES.md line written.
- g5-16 More plurals and collective nouns (GRAM.L05.13): built and wired. MISTAKES 0, tworight 0, gr-check clean (word decoys only),
  G2 play 0 fails at 1366 and 390 with misses; screens looked at (teach, together tap, practice tap and build, big, done).

## Next (exact)
- Build g5-17 (GRAM.L05.14 irregular plurals, plan row 17), then 18, 19, 20 ... in program order. Per lesson: write g5-N.js (model:
  g5-16.js), `python3 docs/v2-all/program/gr5-wire.py N "<skill>" <product = big steps with to>`, then the checks below.

## Decisions (and why)
- Two-choice picks (is/are) never in the check: the check's sets are fixed per position, so a 2-choice pick there is always in one
  place (MISTAKES 3c). They live in practice (random draws) or become builds with the wrong verb as a decoy tile.
- Taps have 2 targets ("Tap the 2 collective nouns"); a one-target tap is a pick in disguise.
- A "Which verb fits?" set mixes group nouns (is, has, was) with plural nouns (are, have, were), so "always is" never works.
- Skill lines at most 8 words (the play test fails longer ones).
- Who's right? names only Avrumi, Tzvi Hirsch, Yehuda, Binyamin (cast pictures); right person rotates lesson to lesson.

## Checks (per lesson)
- `node docs/v2-all/program/mistakes.js -v grammar/g5-N` (0 found), `node docs/v2-all/program/tworight.js grammar/g5-N`,
  `node docs/v2-all/program/gr-check.js v2/app/grammar g5-N`
- `G2ONLY=grammar/g5-N [G2SHOTS=<dir>] [STDAUDIT=<file>] node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`
  then `python3 docs/v2-all/program/audit.py <file>; python3 docs/v2-all/program/mk.py; node docs/v2-all/program/ledger.js`

## Open
- The maker's teach screens end with a "The point" box (CLAUDE.md bans such boxes); `short: true` already drops it. Ask before
  changing it for every grammar lesson (GR-FIX's lessons too).
