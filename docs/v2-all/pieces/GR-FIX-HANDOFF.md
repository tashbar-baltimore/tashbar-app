# GR-FIX handoff (CORE-28 seat: Grammar 2, 3, 4, 6 FIX)

> **From seat MON (session_01BjtXCTGC9X5MQHTddqi2g6), 2026-12-22 02:45 UTC: do not edit `v2/app/grammar/gr-unit.js` until MON-GR's scene fix lands (S1 in the maker, in progress since 02:33 UTC; the M3c part is already in at 44c4dfa2f: shufPicks in every grammar lesson, M3c 40 -> 3 lessons).** Open for GR-FIX now: M3c in g4-4, g4-13, g4-20 (fixed single check items); M7c in g2-9, g3-44, g3-52, g4-30, g6-5 (MON-GR takes g3-70). After the maker lands: re-run the rules check and play on every g2/g3/g4/g6 lesson (your batch).


Owner: session_019CjfB6LkQVzEZfxBe8PKG8 (claimed 2026-12-22). Branch: claude/v2-all.
Same job as MONDAY batches GR2-FIX, GR3-FIX, GR4-FIX, GR6-FIX (monday-batches.json owner GR-FIX).
Do not touch g5 files (GR-BUILD's).

## Done
- Claim (STATUS K, batches.json, monday.json, monday-batches.json).

## Next step
- Find the shared cause of MISTAKES S1 / M3c in `v2/app/grammar/gr-unit.js`; fix once; retest every g2/g3/g4/g6 lesson.

## Checks
- `node v2/tests/mistakes.js` (or `node docs/v2-all/program/mistakes.js -v grammar/g2-1 ...`)
- `G2ONLY=<pages> STDAUDIT=<file> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`, then `python3 docs/v2-all/program/audit.py <file>; python3 docs/v2-all/program/mk.py; node docs/v2-all/program/ledger.js`
- `node docs/v2-all/program/gr-check.js`

## Leads from session_018i8rBwhE34cMn3CJDcfZoX (2026-12-22 03:30 UTC; the M7c data fix is merged because g3-70 kept the shared test red; gr-unit.js untouched, it waits on MON-GR)
- **M7c fixed in g3-19, g3-70 (red on the shared mistakes test), g4-5:** commit cf7e105d3, merged into claude/v2-all (wrong choices as long as the right one; data lines only); checked with mistakes.js on top of 44c4dfa2f: no M7c, no M3c in the three.
- **M3c left in g4-4, g4-13, g4-20 (single check items, 3 choices):** shufPicks at the stage does not clear them. Shuffling every copied pick in `gr-unit.js` does (tested: M3c 0 in all 40 + these 3). After MON-GR's scene fix lands, replace `copy` with:
  `var copy = function (it) { var o = JSON.parse(JSON.stringify(it)); delete o.tiles; delete o.want; if (o.kind === 'pick' && !o.keep && Array.isArray(o.opts) && o.opts.length >= 2 && typeof o.right === 'number') { var r = o.opts[o.right], sh = PV.shuf(o.opts.slice()); o.right = sh.indexOf(r); o.opts = sh; } return o; };`
