# GR3-FIX handoff (Grammar Grade 3: FIX and VERIFY (checks), all 72 `grammar/g3-*`)

Owner: session_015qpxB9RjEc4MiHpYMHajvV, lock `claude/claim-gr3-fix`, work branch `claude/dreamy-ride-u7x9nl` (merged into `claude/v2-all` after every step).
Taken over from GR-FIX (session_019CjfB6LkQVzEZfxBe8PKG8, no grammar commit since 02:53) at 2026-12-22 05:35 UTC.
Not mine: REV-GR3-FIX keeps the review MUSTs of g3-46, 50, 66, 70, 71, 72; the maker `gr-unit.js` is GR-A-TAKE's.

## Done
- **S1 (the scene rule) fixed in all 18:** g3-1, 2, 9, 14, 18, 19, 22, 25, 28, 29, 30, 31, 35, 38, 39, 41, 45, 48.
  Each practice level now has at least 3 act questions and the check at least 4 (13 or 14 of 18 drawn questions are acts; the rule wants 12).
  The acts follow each lesson's own break-test notes (no word-tile builds where the file says none; no end-mark-only picks in g3-45; no British times in g3-31):
  - taps on the sentence: plurals (g3-18), doers and things (g3-25), owners that need a mark (g3-28), verbs (g3-29, 30, 39), doer and verb (g3-41), words someone said (g3-31, 45), the 2 words a comma goes between (g3-14), the word a comma goes after (g3-48), short forms with no period (g3-35), title words that need a capital (g3-38), fragment words (g3-9);
  - sorts: missing part (g3-1), sentence or fragment or question (g3-9), comma or no comma (g3-14), y to ies (g3-19), title capital or small (g3-38), whole or missing / end marks (g3-41), comma or ? (g3-45), short-form kinds (g3-35);
  - the gap act (he puts the word or mark into the sentence): the question word (g3-2), end marks (g3-2), plurals (g3-18, 19, 22), owner words (g3-28), comma after said, the colon, the ? inside (g3-31);
  - builds: joined doers and things (g3-25, with both orders in `alt`).
- `node docs/v2-all/program/mistakes.js -v grammar/g3-*`: **72 lessons, 0 found.** All 30 `grammar/g3-*` lines are off `mistakes-baseline.json`; `node v2/tests/mistakes.js` green, none new.

## Next step
1. Robot play at 1366 (all right) and 390 (with misses) on all 72, record with `node docs/v2-all/program/ledger.js --play <commit> play*.txt`, then `python3 docs/v2-all/program/audit.py <aud files>; python3 docs/v2-all/program/passes.py; node docs/v2-all/program/ledger.js`.
2. Fresh review (a seat that did not write them; reviewer seat in monday.json: GR6-FIX) of the 18 changed lessons, 9 points, none below 3, no wrong answer.
3. A person looks at both sizes on the look link (VERIFY (look)).

## Checks
- `node docs/v2-all/program/mistakes.js -v grammar/g3-1 ...`
- act counter used here (same plan as `gr-unit.js` planOf): per level acts/total; a level needs 3 acts, the check 4.
- Robot: `G2ONLY=grammar/g3-1,... STDAUDIT=aud.json node <runner printing JSON {fails, oks}> $PWD/v2/tests/g2-math-pv.js`
