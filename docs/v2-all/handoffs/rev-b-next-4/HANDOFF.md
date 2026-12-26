# REV-B-NEXT-4 (session_01T5wrco47A5hZZ6LhGnpp1T, DEC26) — fresh review of Royal Next `ebeeeb627` (REV-B-NEXT-3 SHOULDs)

Change under review (vs `c2c4bdb71`): `kriah-site/public/royal/journey.js` +5 -3 (SHOULD-1: a re-read never lands after the gate;
SHOULD-2: a missed easy sign is said together once, then on; easy signs come from what he read alone today, never a whole row) and
`learning/tests/academic-flow.js` +4 (the gate is the last reading step; easy signs counted, no whole rows).

## Checks on `ebeeeb627`
- The 8 suites: play-royal 249 ok, next 114, learning 66, academic-flow 111 (101 + the new check), new-reader 34, returning 28,
  journey-check 26, run-precision 20; 0 FAIL. The new academic-flow check saw 0 easy signs in every run (it never meets the case it guards).
- Forced (REV-B-NEXT-3's `play-struggle-rev3.js`, copied into `royal/tests/` to run):
  - gap miss (PLACE_RIGHT=1, SOPTS `{"allMiss":false,"gateMiss":1,"gapMiss":true}`), 1366 and 390: after the 1st gate miss: repair, easy א,
    repair א, easy בּ, repair בּ, then the gate; from the gate: gate, run, end. **SHOULD-1 and SHOULD-2 fixed** (was: 5 easy reads incl.
    whole rows, and 4 re-reads after the gate). (`run-gapmiss.txt`; its 2 FAILs are the probe's 3-gate assertion, which fails by design with gateMiss 1.)
  - all miss (every read alone 'Not yet', 3 gate misses), 1366 and 390: see MUST-1.

## MUST-1 (fixed here, tested): the weakest reader's chapter now ends on a miss
REV-B-NEXT MUST-1: after the 3rd gate miss the lamp waits, but the chapter ends on a success (one easy sign he knows).
A boy who has read nothing alone right has no such sign (`knownToday` empty, `easySign` null), so nothing is added after the gate.
- `c2c4bdb71`: the chapter still ended on a success, by accident: the misplaced re-reads after the gate ended on 'right repair:בּ'
  (`run-allmiss-base.txt`: steps gate, run, read בּ, teach, read בּ, repair בּ, end).
- `ebeeeb627`: those re-reads are gone (SHOULD-1), so his last read is **'notyet gate:בּ א'** and the day ends on the miss (`run-allmiss.txt`).
- Fix (`RN-END-ON-SUCCESS.patch`, 1 line in journey.js + the academic-flow filter): if there is no easy sign, the gate's sign is said
  together once (`{t:'repair', it, n:1, last:1}`). After: steps gate, repair בּ א, run, end; last read **'right repair:בּ א'** (1366 and 390,
  `run-allmiss-fix.txt`). The probe's own line still FAILs on 'easy >= 1', as it did on `c2c4bdb71`: a boy who knows no sign cannot meet it.

## NIT
- The gate-last clamp looks only for `t === 'gate'`; a listen lesson ends on `eargate` (journey.js line 304). If a listen lesson gets reads
  (line 303 adds up to 3 fresh reads when it has none), a gap re-read could still land after the ear gate. Not forced here.

## With the fix (this branch): the 8 suites again, 0 FAIL
play-royal 249, next 114, learning 66, academic-flow 111, new-reader 34, returning 28, journey-check 26, run-precision 20.
Looked at the struggling reader's end screen (390): 'Good work today', his two signs, 'Keep going. You are close.', Next time: Meet Alef and Beis, one gold Try again.

## Verdict
PASSED WITH ONE ADDED FIX: SHOULD-1 and SHOULD-2 of REV-B-NEXT-3 are fixed; MUST-1 (new, caused by SHOULD-1's fix) is fixed on branch
`claude/rev-b-next-4` (journey.js +1, academic-flow.js filter). COORD: take this branch's two files, not `ebeeeb627` alone. No deploy.
