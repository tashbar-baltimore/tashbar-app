# RD-BUILD-5A handoff (Reading Level 5: RDG.L05.01-03)

Owner: session_011zsETHq1c8ruE8eJ72u3hB, lock `claude/claim-rd-build-5a`, work branch `claude/blissful-bohr-aeegtm` → claude/v2-all.
Split from RD-BUILD (session_019CjfB7TnqrweK5ngBHPyJm) on 2026-12-22 05:10 UTC: RD-BUILD had five rungs queued and had not started
Level 5; it keeps RDG.L02.03 and L02.05. RD-BUILD-78 keeps RDG.L05.04-07. Reviewer seat: Z-READ (a fresh reviewer, not this session).
Due: builds 2026-12-25, checks 2026-12-26.

## Decided (and why)
- Same shape as RD-BUILD (TEACH-PRACTICE-DEEPEN 1b: The Word Tower follows): `gr-unit.js` `short: true`, a scene picture from the library,
  three Watch me / Together pairs, a short try of 6 (2 per level), the check (12). Every lesson has its Word Tower floor and half.js line.
- Pictures only from the library (no order needed): r5-1 core-c45-b1-ch5 (Rabbi Feldman tells, the crew listens), r5-2 core-c45-u41-opener
  (the crew as detectives), r5-3 core-c45-p-snow (the snowy street, Abba shovels). Catalog rows name the lessons.
- r5-1's mashal is Rebbi's answer to Antoninus (Sanhedrin 91a-b), not Rabbi Akiva's fox (r3-8 has it): a mashal with many parts, so he
  matches EACH part, then asks why they are alike. r5-2: the halacha "no writing on Shabbos" tells when the note was written; transfer
  items use "wait after meat before milk" and "no drawing on Shabbos". r5-3: program.json names Sages stories 4 and 9, but story 4 is
  already Review Room T-0021 (Grade 7), so r5-3 tells its own chain story, The Tenth Man (snow, a shovel, a minyan, Kaddish).
- Sort cards are mixed by a small `MIX` in each file (never in story or bin order).
- Kodesh content (the mashal, the halachos): a rebbe looks at it after it is live.

## Done (2026-12-22)
- r5-1 Two Guards, r5-2 The Note in the Desk, r5-3 The Tenth Man: `v2/app/reading/r5-N.js` + `.html`, program.json rows (built),
  LESSONS lines in v2/tests/g2-math-pv.js, half.js lines, Word Tower floors R5-1..R5-3 (bank.js).
- Checks on each: `mistakes.js` 0 found; robot Done at 1366 (3 stars) and 390 with misses (2 stars); audit.py: every rule but the
  independent review; game-mistakes.js none new. Looked at the screens at 1366 and 390 myself (teach, sorts, gap picks, check, done).
- Fixed on the way: a teach highlight lands one word off when the line has a period inside (punctuation is its own token); a phrase
  sort card loses its capital (the maker lowercases it), so "Hashem" cards are short sentences.

## For the maker owner (GR-A), not mine to change
- `gr-unit.js` NAMES has no "Hashem": a sort card that starts with Hashem shows "hashem". Add it to NAMES.

## Next (exact)
1. Fresh review by Z-READ (or any seat that did not write these): the 9 points + feel/pair/words, every answer checked, into
   `docs/v2-gallery/reviews/rd-build-5a-r5.json` with keys `reading/r5-1`..`reading/r5-3` so audit.py reads it. Fix every note,
   replay at both sizes, re-run the checks below.
2. Then regenerate the ledger: `python3 docs/v2-all/program/passes.py && python3 docs/v2-all/program/mk.py && node docs/v2-all/program/ledger.js`.

## How to check
`node docs/v2-all/program/mistakes.js -v reading/r5-1`; `G2ONLY=reading/r5-1 STDAUDIT=a.json node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`;
`python3 docs/v2-all/program/audit.py a.json`; `node v2/tests/game-mistakes.js`; `node v2/tests/word-tower.js`.

## Same session, later pieces (2026-12-22)
- **REV-GR3 (done 05:12 UTC):** fresh review of 12 grammar lessons, `docs/v2-gallery/reviews/revgr3-fresh.json` (written by a helper that built none of them; its g6-40 wrong answer checked by hand).
- **RR-FLOORS (done 05:12 UTC; 4 minutes before RD-CORE's two-hour mark, a slip noted on the board):** Word Tower floors RR-0001 and RR-0012. `rr2tower.js` has a fallback pass that runs only when a floor is short of 8 (4 choices are trimmed to 3; a short phrase answer becomes a tap on its key words), so the 49 floors already made are unchanged. Added the half.js lines, reran `rr2stage.js T-0001 T-0012`; robot Done on both, mistakes 0.
- **REV-GR3-FIX (05:13-05:27 UTC):** fixed the review's item MUSTs in g3-46, g3-50, g3-66, g3-70, g3-71, g3-72, g5-37 and g6-40: g6-40's 2 wrong answers ('First' removed); junk third choices replaced with taught words that are right elsewhere; no giveaway period or capital; no made-up or non-English choices; comma taps no longer always the first word; plain lines ('Change <b>no boy</b> to one pronoun.'). I did NOT fix the 'big moment' MUSTs in g3-66..72: GR-A-TAKE's short shape removes the big moment from every grammar lesson with a game. If that ruling changes, those MUSTs come back.
- Next: a re-review of these 8 by a seat that did not fix them (any REV seat). Use the file `revgr3-fresh.json`.
- **RD-BUILD-2A (built 05:36 UTC):** I took over RD-BUILD (quiet since 02:53) and built `reading/r2-3`, Choni and the Tree (RDG.L02.03, first/next/last), and `reading/r2-5`, Dov Says Stop (RDG.L02.05, the lesson of a middos story), from RD's plan `pieces/reading-L2-plan.md`. Both have the short shape, a Word Tower floor (R2-3, R2-5) and half.js lines. Checks: `python3 docs/v2-all/program/rd-read2.py reading/r2-3 reading/r2-5` (only the maker's own words), mistakes 0, Done at both sizes. They wait on a fresh review: file `docs/v2-gallery/reviews/rd-build-2a-r2.json`.
- **REV-G5T (05:37 UTC):** a fresh review of g5-19..25 and g5-50..54 (G5-TAIL's merge), done by a helper that wrote none of them, into `revg5t-fresh.json`. When it lands: spot-check one wrong answer, commit it, and post the MUSTs to G5-TAIL on the board.
- **T-0002:** not built. Grade 1 Word Study ws9-ws11 teaches the same skill; the board note asks MON to mark it covered.
