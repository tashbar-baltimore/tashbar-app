# RD-CORE HANDOFF (Reading comprehension 1-8, Monday core)

Seat RD-CORE, session_01XZmJ1bhUQE5MBBdj2xMxA1, branch `claude/core-rd` (from claude/busy-wright-gwj7bl + claude/v2-all). Took over A8/J3 2026-12-22 02:40 UTC. Board: STATUS row Q "RD-CORE" (and the A8 row note).

## Done (2026-12-22)
1. **Reading maker `v2/app/reading/rd-unit.js`** (loaded after `../grammar/gr-unit.js`, which seat GR-A owns and RD-CORE does not edit). The 26 built pages (r1-1 .. r6-6) call `RDU({...})` with their old data plus `pages` (the story) and `pics` (one picture per page, literal /pics paths so v2/build.js ships them). Shape (TEACH-PRACTICE-DEEPEN 1b, every page has a Word Tower level): Today, Warm-up, Watch me then Together for each way, Try it (6), check (6, pass 5, set B), Done. The story page is the scene: he answers by tapping the sentence of the story that tells him; proved sentences stay starred (scene.work) and Done shows them. Choice questions whose answer is written in exactly one sentence become taps (`proofOf`); others stay choices, at most 1 in 3 of the try. S1 gone on all 26; M7c fixed (r3-1, r6-5 choice lengths).
2. **Review Room player `v2/app/reading/rd-room.js` + generator `docs/v2-all/program/rr2stage.js`**: the 51 Review Room lessons (all but T-0002, the Grade 1 phonics draft) become `reading/t0001` .. `reading/t0052` on the shared stage, data unchanged. Two steps on the page: tap the answer, then "Now show me" (tap the proof sentence, or both for proofAll); no-choice questions: tap the answer word in the story. Watch me plays itself, one line at a time, marks stay lit. A miss in Try it gets that question's twin story. Check = the unseen story's questions topped up to 4 with new twin stories; set B/C = 4 new twins. Mixed review (no game level yet): 2 twins of today's case + 1 case question from each of the 3 lessons before it in his grade (first of a grade: its warm-up). Left out as busy: tip card, Case solved.
   - Rebuild after any Review Room change: `node docs/v2-all/program/rr2stage.js` (all) or `... T-0010`.
   - `mk.py` now points each Review Room row at its reading/t page; `audit.py` takes a t page's grade from review-room/lessons/index.json.
   - Plain words: "best way"/"fastest way" reworded in T-0008, T-0010, T-0012, T-0013, T-0014 (choice and claim lines; meaning kept; check-lesson.js 0 FAIL).
3. Robot `v2/tests/g2-math-pv.js`: LESSONS has the 51 t pages (minPaid 9, product 0); the set-B rule uses the real check size (a Review Room check has 4).
4. `node docs/v2-all/program/mistakes.js reading reading/t...`: **77 pages, 0 found.**

## 2026-12-23 (after the usage-limit stop)
- Branch reset to claude/v2-all (my earlier commits are in it). Other seats built/fixed the rest: RD-BUILD (L02, L05), RD-BUILD-78 (L07, L08), RD-NEWCHECK (checkStory: a new story for the check), WS1-CONNEC (r3-4, r4-8), RD-BUILD-5A (r5-1..3 keys).
- CORE replays all 772 lessons (play.json/audit.json/CORE.md); do not replay reading pages unless you change one.
- r3-7: M7c fixed (4185650e2); fresh re-review rd-core-r37-rev1.json.

## Exact next step (older, 12-22; mostly done by others)
- Full robot run of all 77 reading pages is running (STDAUDIT to scratchpad aud.json). When it ends: fix any page that does not reach Done; `python3 docs/v2-all/program/audit.py <aud.json>`; fix FAILs; then fresh reviews by grade (reviewer seats WS1-WS6, or a fresh reviewer agent: the rules allow a review agent), files in `docs/v2-gallery/reviews/`; then `node docs/v2-all/program/ledger.js` and `node docs/v2-all/program/core.js`.
- r pages: several checks still hold more choice questions than taps (e.g. r1-2, r3-6, r4-4, r4-7, r6-3, r6-6: 1-2 taps of 12 in the check). mistakes.js passes, but the substance should be fixed by hand: rewrite check choices as tap-the-sentence (or GR.tap word taps) where the answer is in the story.
- Game half for the t pages: none yet (CORE "connect game"); The Word Tower bank needs RDG levels for them (games/half.js MAP).

## Decisions
- RD-CORE does not edit gr-unit.js (GR-A's). Reading-only behaviour lives in reading/rd-unit.js and reading/rd-room.js.
- The Review Room data stays the source for t pages (reviewed content); only the player changed. Edit the JSON, then rerun rr2stage.js.
- T-0002 (Grade 1 phonics, draft, never reviewed) is not moved: it is Word Study, not comprehension. HOS QUESTION in row Q.

## Open problems
- 35 RDG.L0x rungs are "not written yet" (THREATENS MONDAY line in row Q, HOS QUESTION on letting a same-skill Review Room page stand for them).
- Reviewer seats for reading not yet named in core-batches.json for RD-CORE batches beyond WS1-WS6.

## Checks
- `node docs/v2-all/program/mistakes.js reading reading/t0001 ...` (S1/M7c/W1)
- Robot: `G2ONLY=reading/t0010 G2SHOTS=<dir> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`
- Rules: `STDAUDIT=<f> G2ONLY=... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js; python3 docs/v2-all/program/audit.py <f>`
- Review Room checker: `node review-room/build-kit/check-lesson.js review-room/lessons/T-0010.json`
