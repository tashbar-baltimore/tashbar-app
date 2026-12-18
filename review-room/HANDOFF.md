# HANDOFF: 2.0 comprehension Review Rooms (branch claude/focused-cerf-9arl4f)

Instructions: `review-room/build-kit/HANDOFF-PROMPT.md` (the HoS's handoff, binding), plan in `review-room/build-kit/README.md`.

## Done (2026-12-14)
- Copied the first Review Room (slug edb51871-…, version 1797210657-668b, 452 files) here; every file matched its sha256. pics/ come from art/pics (all present) plus the 4 t2c-* pictures in build-kit/lane-t2c/pics.
- HoS chose one Review Room per skill. Nine rooms created on account 02 (see build-kit/rooms.json for slugs, urls, versions). Home room holds the plan, ladders and T-0002; the eight skill rooms are shells until their lessons' picture pass is done; until then their lessons link to the first room.
- Player edit: room.json links (recorded in build-kit/player-edits.json). db + user declared on every room.
- Picture pass done on all 34 story lessons (6 workers, lanes build-kit/lane-w1..w6); duplicates merged, rule-doubtful pictures removed (child hand; 2 likely AI owls). After-shots retaken (all reach the end, 0 errors). picAfter now works on single-question screens.
- 109 new pictures sent to the art library: PRs #1459 (40), #1460 (40), #1461 (29) (art-only, go live by themselves).
- Seven skill rooms filled (rooms.json `live`), published by rooms.py + publish_files (patch), state recorded by rooms-mark.py.
- check-lesson.js no longer crashes on a list nextDay (T-0002 sound-it-out still fails story-case rules that do not fit it).
- Outside audit (Parts A–F) applied to T-0001 (v5), T-0003 (v2), T-0006 (v2): every ask rewritten (plausible wrong choices, hint teaches the move, all true proofs accepted, sentence taps, proofAll), twins after a shown answer, "build the because" screen, first-try score on the done screen, picAfter on answer pictures, Builder's notes tab, status "DRAFT, not reviewed". Fresh reviewer scored all 12 gates on each (scores in each lesson's `gates`, plus `fixedAfterScoring`). Played start to finish at 1366x768 and phone size with misses on purpose: 0 errors. prove-a republished (version 1797257216-8927, read "org", pass shared_live "org").
- T-0001 is now version 6, The Pink Cupcake (old Bear version kept in build-kit/T-0001-v5-bear.json); its 16 pictures arrived, checked, in the lesson and in art PR claude/g2-cupcake-pics. Was: next version written as `lessons/T-0001-next-pink-cupcake.json` (new Unit 1 mystery; checker passes; not in index). Its 16 pictures ordered (docs/art-orders/G2-CUPCAKE.md; correction for p10/p11 sent 2026-12-14).
- T-0003 page 6 uses `pics/g3-clock-c2-left` (crop of g3-clock-c2 without the feather); add it to the art library in the next art batch.

## Next step
0. Remaining reviewer mustFix: T-0001 story pages over 20 words / 8-word sentences (Bear book; ends when Pink Cupcake pictures arrive and it replaces the Bear book), T-0001 check/next-day need an other-words question; T-0006 rules page opens "He held up a second finger" (book text). Then the 2.0 stage sample (FX stage, STANDARD.md, reading world kit order, WORKING.json claim).
1. Builder b1 (T-0047–50, words): when lane-b1 is complete, review, merge-index.py, check-lesson, add to words `live`, rooms.py, publish.
2. Build T-0033–36 (struct) and T-0040–43 (compare) with BUILDER-BRIEF.md, then the rest of plan.json (new job ids after the highest; add "job" to plan rows).
3. Drive HQ LOG CHANGE note for the art PRs once merged (not done from this account yet).

## Open
- T-0027–29: empty card slots on the solved screen and blank tip icons (w4). T-0019 uses a printed Mishnah page (HoS call). Word-meaning choices cannot show pictures (player change). Many pictures.orders still open.
- The first room (owned by the HoS) cannot be edited from account 02; once all lessons have moved, the HoS can point it at the new home room.

## 2026-12-14 (evening): split with the 2.0 stage builder (account 03)
- The 03 App session (branch claude/charming-shannon-e36b4o) owns the new FX "game-feel" stage for these lessons: its T-0003 sample is approved by the HoS ("Definitely do all this"), and its next step is the same stage for the other story-case lessons, reading their JSON from this branch. This session does NOT build a second stage.
- For that builder: T-0001 is now version 6 (The Pink Cupcake, new pictures g2-cup-*), T-0003 and T-0006 are version 2 (outside audit: sentence-tap proofs, proofAll, twins, a "because" scene, picAfter, review page). Read the current lesson JSON here, not an older copy.
- This session's lane: lesson content. BUILDER-BRIEF.md now carries the outside-audit rules for every new lesson. Building T-0033 and T-0034 (one builder), then T-0035/36, then T-0040-43.

- T-0040-43 (compare, Grades 5-8) handed to another builder with build-kit/PROMPT-NEXT-BUILDER.md (lane-c1, own branch). This session merges and publishes its work; do not build those four here.
- T-0033-36 (How texts are built, Grades 5-8) built, reviewed by a fresh reviewer, fixed, published to the struct room (version 1797278260-0cd4). Their 11 new photos: art PR #1473. Next for this session: the next unbuilt strand of plan.json (T-0040-43 belong to the other builder).
- Build queue: build-kit/queue.json (131 unbuilt plan rows, job ids T-0051 to T-0181, written into plan.json). Each batch: two lessons by one builder with build-kit/BUILDER-TASK.md, a fresh reviewer, fixes, publish to the room. Started: T-0051/52 (words, lane-q1).
- check-lesson.js now FAILs on the outside-audit rules (audit-* checks; Grade 2 page 20 words and sentence 8; story limits G5 120 to G8 250). Only T-0034 and T-0035 pass all of them. queue.json "upgrade" lists the 44 built lessons to bring up to the rules; they go before new builds.

## State 15 Dec 2026 (upgrade to the audit rules)
- Done, reviewed by a fresh reviewer, fixed, live in their rooms: every built lesson of Grades 3-8 (T-0003-08, T-0010-15, T-0017-22, T-0024-29, T-0031-36, T-0038-39, T-0045-52) plus T-0001 (Grade 2). Status per lesson: build-kit/queue.json "upgrade".
- Method per batch: build-kit/UPGRADE-TASK.md (one builder, 4 lessons), then a fresh sonnet reviewer on the additions, then the lead applies every must-fix, runs check-lesson and shoot.js, and republishes the room (rooms.py, publish_files, rooms-mark.py).
- In progress: Grade 2 rewrites T-0009, T-0016, T-0023 (lane-u9). Next: T-0030, T-0037, T-0044 (same task, lane-u10). Then T-0040-43 from the other builder, then the build queue from T-0053.
- T-0002 (Grade 1 phonics sample) is in no room: skipped.
- Open: Grades 6-8 typed sentence waits on a player change; rebbe review of T-0003; HOS QUESTION on T-0006 (Ridge Trail opening).

## State 15 Dec 2026, STOP-THE-FAILS (docs/review-room/STOP-THE-FAILS.md on main)
Done: check-lesson.js has the new rules (status, empty-clicks, proof-check, audit-longest at 1/3).
build-kit/check-all.js writes status.json; build-kit/play-record.js records the laptop and phone plays;
the player, the Home room and merge-index.py show only the computed status. All 9 rooms were republished
with honest labels (0 ready, 48 drafts). A nightly scheduled task runs check-all.
Wrong choices were fixed in 29 lessons (FIX-TASK.md).
How: FIX-TASK.md (builder), REVIEW-TASK.md (fresh reviewer, writes gates + proofCheck).
Next, in order:
1. Words and Point of view lessons (T-0024..29 minus 28, T-0045..48): reviewed; their must-fixes are being
   applied, then a NEW fresh reviewer re-scores the new version.
2. Grade 2 lessons, plus T-0049 and T-0050: in fresh review.
3. Review every other lesson the same way.
4. When check-all shows 0 FAIL and reviewed yes, run `node build-kit/play-record.js T-...`, then check-all
   --fix-labels, then republish the rooms (rooms.py, publish_files, rooms-mark.py).
Waits on the user: sharing 7 rooms with the organization (prove-b, theme, chars, pov, struct, compare, words).

## State 15 Dec 2026, 20:30 UTC (latest)
- 47 of 48 lessons ready by the checks (check-all.js); 1 draft: T-0002 (Grade 1 phonics, Home room only, outside Grades 2-8).
- All 9 rooms republished and marked (rooms.json). Board line A8 and the card say 47 of 48.
- Next: shouldFix items from the gates (small, optional); move the player onto the 2.0 lesson engine (v2/app/stage/); the rebbe list (kodesh flags in gates/changes).
- Waits on the HoS: share prove-b, theme, chars, pov, struct, compare, words with the organization. Waits on a rebbe: kodesh flags.

## State 15 Dec 2026 evening (2.0 builder prompt v2, docs/v2-all/PROMPT.md)
- Claimed: claude/claim-v2-reading (job A8). Every step: save = sync master -> repo (build-kit/sync-to-repo.sh, never a bare tar),
  commit on claude/focused-cerf-9arl4f, merge into claude/v2-all, push. The board reads review-room/lessons/status.json.
- Loop per lesson: MUSTFIX-TASK.md (builder) -> REVIEW-TASK.md (NEW fresh reviewer, same bar, mustFix = blockers only)
  -> `node build-kit/play-record.js T-...` -> `node build-kit/check-all.js --fix-labels` -> republish rooms.
  An open mustFix keeps a lesson "not reviewed" (checker rule).
- Player (index.html), HoS reading notes done: no empty picture box (opening picture first, real one after, "Here's what happened!"),
  question in its own card, big pointing instruction bubble, Watch me "MY turn / your turn", right answers spread evenly.
  Still to do: a friendly guide line on every screen, child-friendly help words ("Stuck? Try this"), thin progress only (no banners),
  then move onto the lesson engine (v2/app/stage/README.md).
- Next lessons: builder on T-0045..48, T-0052, T-0021 (truly original plot); then second-review must-fixes for T-0003, 06, 07, 10, 11,
  12, 29, 51; then first-review must-fixes for T-0004, 05, 13, 14, 15, 17, 18, 19, 20, 22, 31-36, 39.

## State 18 Dec 2026 (J3, session_01WBvMWymsziSWuQW6gMYBVh, branch claude/happy-keller-38a0vn; master folder is the repo's review-room/ now, served with `ln -s ../art/pics review-room/pics` + `python3 -m http.server 8768`, RR=<repo>/review-room for shoot.js)
- check-all 12-18: 47 of 52 pass; FAILs: T-0040..43 (twins, app words, longest choice, proof check) and T-0002 (Grade 1, outside 2-8).
- Done: player has all 8 HoS reading notes (guide on every screen, "Stuck? Try this" help, labels -> guide lines).
- In progress: builder fix of T-0040..43 checker FAILs; then a fresh reviewer (REVIEW-TASK.md) writes gates + proofCheck; then play-record.js; then check-all --fix-labels.
- Rooms are artifacts owned by account 02: republishing from another account may be refused; the repo copy is the source.
- 18 Dec: fresh review of T-0040..43 v2 found "odd one out by shape" + proof keys that do not prove (MISTAKES 111-112); must-fix builder running (to v3).
- check-lesson.js FAILs "odd-shape" (MISTAKES 111; scan build-kit/oddshape.py): 61 questions in 20 lessons; check-all now 34 ready, 18 draft. NEXT: fix in batches of 4, worst first (T-0049, T-0015, T-0033, T-0048, then T-0024, T-0025, T-0037, T-0039, ...), MUSTFIX-TASK + oddshape list, fresh review, play-record, check-all --fix-labels.
- 18 Dec later: T-0041, T-0043 v3 reviewed clean + played. Checker now: odd-shape also FAILs a lone colon/semicolon (MISTAKES 114); next-day single `ask` questions are now checked (were skipped). check-all: 23 ready, 29 draft; odd-shape in 28 lessons.
- Batch 1 fixing (T-0049, 33, 15, 25, 48 odd-shape + T-0040/42 must-fixes). Each fixed lesson lists gates.changedQs. DECISION (save credits): a fixed lesson gets a DELTA fresh review: a fresh reviewer reads only changedQs (plus their texts), checks them against REVIEW-TASK's bar and MISTAKES, adds/updates their proofCheck entries, and sets scoredVersion to the new version if there is no new blocker (scores kept unless a changed question lowers one). Then play-record.js, check-all --fix-labels.
- Batch 2 (next): T-0024, T-0037, T-0039, T-0003, T-0006, T-0050; batch 3: T-0004, 05, 08, 09, 18, 45; batch 4: T-0011, 14, 19, 20, 26, 28, 34, 35, 41.
- Batch 1 DONE (reviewed + played): T-0040, 42, 43, 49, 33, 15, 25, 48. Batch 2 started.
- Batches 2+3: 9 reviewed + played; T-0037 v6, T-0004 v8, T-0005 v7 fixed (delta review pending). Batch 4 (T-0011, 14, 19, 20, 26, 28, 34, 35, 41) in fixing. NEXT: one delta review for those 12, play-record, check-all --fix-labels, then J3 ready line.

### J3 finish (18 Dec 2026)
- Review pages (private to the J3 account; the HoS opens them from it or asks for a share): part 1 https://claude.ai/artifact/QcqcWAQF8gK4uX9H3QYgfT (T-0001..T-0026), part 2 https://claude.ai/artifact/2yiQyJdFkHHVnLdtLgppQZ (T-0027..T-0052). Split because an artifact holds at most 512 files. Files per half: build-kit/published/ (room-A/B.json = room.json, index-A/B.json = lessons/index.json); pictures are only the ones each half's lessons use.
- To republish: rebuild the halves from lessons/index.json (jobs sorted, first 26 = A), publish_files with base_version from get_artifact.
- Next step for A8: move the lessons onto the 2.0 engine; key-word game half; the rebbe flags in the card.
