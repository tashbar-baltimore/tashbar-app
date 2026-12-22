# RD-FIX handoff (CORE-28 reading fixes)

Seat RD-FIX, session_019CjfB43Q4WgRzbr44nvxFv, started 2026-12-22. Board line: STATUS section K, RD-FIX.

## Done
- Claimed: STATUS K, `program/batches.json`, `program/monday.json` (seat RD-FIX; "split" sends T-xxxx and reading/ IDs to RD-FIX,
  RDG.* to RD-BUILD; `ledger.js` splits each reading batch between the two seats).
- Baseline of the 26 existing pages (r1-1..3, r3-1..9, r4-1..8, r6-1..6), 2026-12-22 03:30 UTC: robot play FAILS 0 at 1366 and 390
  (misses); audit.py: all meet the count rules except the review (none yet: r1-1, r1-2, r1-3, r6-6). MISTAKES: S1 (no scene) in all
  26 (shared cause: `v2/app/grammar/gr-unit.js` has no scene); M7c in r3-1, r3-7, r3-8.
  **S1 is being fixed in gr-unit.js by MON-GR (session_01BjtXCTGC9X5MQHTddqi2g6, since 02:33 UTC; GR-FIX-HANDOFF says do not
  edit gr-unit.js until it lands).** So RD-FIX does not touch gr-unit.js; after it lands, re-run the checks on all 26.
- **The Review Room move (step 2): one maker, `v2/app/reading/rr-stage.js`**, and `docs/v2-all/program/rr-port.py`, which writes
  `v2/app/reading/r<grade>-t<NNNN>.html/.js` from each `review-room/lessons/T-xxxx.json` (the Review Room file stays the source;
  never edit the .js), adds each page to the play test (`v2/tests/g2-math-pv.js` LESSONS), and lists proofs not found in their text.
  mk.py now points each Review Room row at its moved page (so the ledger counts it).
  51 of 52 moved. T-0002 (Grade 1 "sound it out", DRAFT, not a story lesson) is not moved: see Open.

## How a moved lesson plays (rr-stage.js header has the full order)
hook (cover + the story's question) -> guess (T-0001 suspects, T-0024 guess; nothing marked) -> warm-up (the Quick review) ->
I do: Watch me (each step lights its words) + the guide answers the story's first question on its page -> we do: 2-3 story pages,
hint open, then behind Hint -> on your own (PV.ladder): the rest of the story, the new short story (case), say it with proof ->
check (the last story + fresh twins, no hints, pass all but one, set B from the same order) -> done (the case card he filled).
Each question: pick the answer, then tap the sentence that shows it (Review Room proof groups: one sentence from each group).
A miss: why + the sentence lit, then the twin; a second miss: the teaching again (PV.reteach). Scene = the page's picture; it grows
(each first-try right pins a page picture in the strip). Instruction h1 is short (8 words) and the question is in its own card.

## Next step (exact)
1. Fix the MISTAKES findings in the Review Room sources (M7c right choice longest; W1 "best way", "fastest way", "strategies"):
   `node docs/v2-all/program/mistakes.js reading` lists them; edit review-room/lessons/T-xxxx.json; run rr-port.py again.
2. T-0042 proof "I can't imagine doing anything else." not in its text (rr-port.py prints it).
3. Play + audit all 51: `STDAUDIT=<f> G2ONLY=<pages> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`, then
   `python3 docs/v2-all/program/audit.py <f>; python3 docs/v2-all/program/mk.py; node docs/v2-all/program/ledger.js`.
4. Look as a student (1366, 390) at a sample per grade; ask RD-BUILD for the fresh review (reviews in docs/v2-gallery/reviews/).
5. When MON-GR's gr-unit.js scene fix lands: re-run the checks on the 26 old pages; fix M7c in r3-1, r3-7, r3-8; reviews for
   r1-1..3, r6-6.

## Decided (and why)
- One maker for all 51 Review Room lessons (fix once, every lesson changes): the Review Room content is reused as it is
  (text, questions, choices, proofs, twins, pictures); nothing is rewritten in the move.
- `game: word-tower` (as the old reading pages): the lesson only teaches and checks; its game half is The Word Tower.
- Page names r<grade>-t<NNNN> (audit.py reads the grade from reading/rN-; RD-BUILD's new rungs use other names).

## Open
- T-0002 (Grade 1 phonics "sound it out", DRAFT, never reviewed; kinds rule/make/hearspell/readpick the maker does not have).
  Not a reading-comprehension story lesson. BLOCKER for Dec 26 unless someone decides: it is Grade 1 phonics, not Grades 2-8 reading.

## How to run the checks
See STATUS K, RD-FIX line, "Test for done".
