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

- **Robot play: all 72 reach Done at 1366 (all right) and 390 (with misses), 0 fails** (run at 2c62fd620; g3-2, 3, 14, 59 re-run after their fixes). Recorded in play.json and audit.json; VERIFY (checks) is empty for Grade 3.
- g3-2, g3-3: end-mark choices are . ? ! (rule 12: 3 choices; MISTAKES 47: each right somewhere): the speaker "says calmly" (rules out !, not ?) or "shouts" (one ! line each), so the sentence itself decides . or ?.
- g3-14: review fix4-b-3g wrong answer fixed: the choices are actions ('add a comma before the joining word' / 'keep the comma it has' / 'no comma: leave it'), the ask 'What should you do?'.
- g3-59: review fix2-rev3 wrong answers fixed: sort cards you're and we're (it's and he's can mean has).

- Looked at as a student (robot screenshots at 1366x768 and 390x844, g3-28, g3-31, g3-2, g3-3): the new taps, sorts and gap acts sit next to the scene and play right. Fixed from that look: at phone size the time (7 ___ 15), a closing quote mark and an end-mark gap broke across lines; now each stays on one line with its word (nowrap in the data). Shared-stage note for the stage owner: the '10 in a row! +$1.00' toast briefly covers the start of the question line at 1366.
- The shared look link (PR 1479, `claude/v2-all-look`) was last refreshed 12-21, before this work: a person's look needs it refreshed (coordinator).

## Waits on others (not mine to do)
- **Re-review asked** (a seat that did not write them; the reviews on record still score them below 3 although the files are fixed): g3-5, g3-6 (`grammar-g3-ab-fix-1l0.json`, wrong decoys already replaced by questions), g3-14, g3-59 (fixed above), g3-2, g3-3, and the 18 S1 lessons (new act questions). Write the re-review with `"supersedes": ["grammar-g3-ab-fix-1l0.json", "fix4-b-3g.json", "grammar-g3-q-fix2-rev3.json"]` so audit.py reads it last.
- g3-66, 67, 69, 70, 71, 72: their 'big moment' scores of 2 (`revgr3-fresh.json`) go away with GR-A-TAKE's short shape (no big moment when the lesson has a game); then a re-review. REV-GR3-FIX fixed their item MUSTs.
- **Audit note:** audit.py orders reviews by git history; in a shallow clone every review has the same date and the wrong one wins (g3-57..60 looked failed). Run `git fetch --unshallow` before audit.py.

## Next step
1. When the re-review lands: `python3 docs/v2-all/program/audit.py` on a run file (or re-run STDAUDIT on the changed pages), `passes.py`, `ledger.js`; fix any MUST it lists, replay, ask again.
2. When GR-A-TAKE's short shape lands: replay g3-66..72 at both sizes, then ask their re-review.
3. A person looks at both sizes on the look link (VERIFY (look)); the HoS-facing look is not done by a robot.

## Checks
- `node docs/v2-all/program/mistakes.js -v grammar/g3-1 ...`
- act counter used here (same plan as `gr-unit.js` planOf): per level acts/total; a level needs 3 acts, the check 4.
- Robot: `G2ONLY=grammar/g3-1,... STDAUDIT=aud.json node <runner printing JSON {fails, oks}> $PWD/v2/tests/g2-math-pv.js`
