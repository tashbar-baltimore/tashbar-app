# CORE-28 HANDOFF (finish the 2.0 core by Monday Dec. 28)

**Seat:** CORE-28, session_019CjfB51nMQ9GTyqTmRBYhw, from 2026-12-22 02:10 UTC. Branch `claude/exciting-clarke-2j6n4a` (started from claude/v2-all 1aa50f4a8; the child seats merge it into claude/v2-all with their own work). Board line: STATUS.md section K.

## The ask (in the requester's words, 2026-12-22)
"Finish the full Tashbar 2.0 core by Monday, Dec. 28 ... regenerate the tracker from the shared build. For every required unit mark what's left: build, connect the game, fix, or verify. Keep valid passes on unchanged builds. Give each unfinished batch one owner, one independent reviewer, and a due date ... Start with the missing grammar and reading batches in parallel with the Add to 20 → Sky Bridges fix. Keep the live assignment and progress check with its current owners." Ready for final review Dec 26; Dec 27-28 fixes, replays, end-to-end test with fictional accounts on the three Chromebooks; nothing published without Meir's approval.

## Done
- **The tracker** (`program/ledger.js` → `LEDGER.md` section CORE-28): one word left per core lesson (BUILD, FIX, CONNECT GAME, VERIFY, VERIFIED); a robot pass is valid only while none of the files the lesson's page loads changed since the pass commit (`passState`); batches with remaining lesson IDs; owners/reviewers/due from `program/batches.json`; the non-core rungs (Writing, Science, History, Financial literacy) listed with a HOS QUESTION, not dropped.
- **Seats started** (child sessions, each owns its row in STATUS K and batches.json): GR-BUILD session_019CjfB3zsWm4uSjFBSCM6Mq (Grammar 5 build), GR-FIX session_019CjfB6LkQVzEZfxBe8PKG8 (Grammar 2,3,4,6), RD-BUILD session_019CjfB7TnqrweK5ngBHPyJm (reading missing rungs), RD-FIX session_019CjfB43Q4WgRzbr44nvxFv (reading fixes, Review Rooms onto the stage). GR seats review each other, RD seats review each other (fresh reviewer agents).
- **SKY-20** (Add to 20 → The Sky Bridges): new levels AT (exactly g1-math/add1's facts; hint "Put a. Put b more. Count them all" / "Fill the first 10") and AF (exactly g2-math/fact1's: make a ten with 8 and 9, doubles 6-9, next-door doubles, count on); half.js add1 → AT, fact1 → A3,AF; the hint for 8 and 9 no longer says "add 10, take 1 away" on these levels; game.js: the "new fact 7 later" after a miss is now a fact not yet in the road (it could repeat one). Tests: sky-bridges.js plays AT (1366, whole road, 2 misses) and A3,AF (390).
- **Replay tonight:** all 660 lessons on build 1aa50f4a8, 4 shards (`scratchpad/play/run-all.sh`, worktree at that commit), with STDAUDIT for the rules count.

- **SKY-20 fresh review** (`docs/v2-gallery/reviews/core28-sky20-fresh.json`, agent that did not build it): 0 wrong of 26 AT + 32 AF facts; add1+AT 4/2/5/4, fact1+A3,AF 2/3/5/2. Must-fixes DONE: fact1.js's own `game.lv` (which wins over half.js) was still 'C1,A2,A4,A3,A1,A5,A6' → now 'AF' (one line in L-23's lesson); A3 dropped (his first road would have been 20 bridges of a Grade 1 'Make 10' level); the 5 + 3 card showed a doubles example → every AT/AF card now shows an example of its own kind (checked for all 58 facts). Nice-to-haves done: fact1's words for doubles, next-door doubles and count on; add1's words for the 10; choices kept 0-20. New check in sky-bridges.js: a lesson's own lv and half.js must agree. Not done (kept the lesson's exact range): extra AT facts (9 + 2.., sums of 10); counting-back review cards on the AT road (spaced review of passed levels, by design). Next: a second fresh review of the fixed version.

## Next (exact)
1. When the replay ends: `node docs/v2-all/program/ledger.js --play 1aa50f4a8 out.00.txt out.01.txt out.02.txt out.03.txt`; merge the 4 aud.*.json into one file and `python3 docs/v2-all/program/audit.py <merged>`; `python3 docs/v2-all/program/mk.py`; `node docs/v2-all/program/ledger.js`; commit, push.
2. SKY-20: fresh review file `docs/v2-gallery/reviews/core28-sky20-fresh.json`; fix its must-fixes; replay g1-math/add1 and g2-math/fact1 (half.js changed, so their passes are stale by design).
3. Daily at 21:47 UTC (scheduled task "CORE-28 daily report"): regenerate, report verified passes, remaining IDs, blockers.

## Decided, and why
- "Required" = the four core subjects named in CLAUDE.md decision 4. The rest are listed, not silently dropped (HOS QUESTION in LEDGER).
- One owner per subject-grade batch = the seat that holds most of it on STATUS F/H; sub-seats already claimed keep their parts.
- Grammar and reading seats were quiet since 2026-12-18 (two-hour rule), so new seats took them.
- The live assignment (LIVE-GIVE) and progress check (LIVE-PROGRESS) stay with their owners; CORE-28 does not touch them.

## Open problems / risks to Monday
- Volume: GRAMMAR 253 FIX + 38 BUILD; READING 28 BUILD + 74 FIX; WORD K/3/7/8 never counted by the rules check (the replay counts them tonight).
- The end-to-end test on the three Chromebooks with fictional accounts needs a person holding the Chromebooks on Dec 27-28 (LIVE-STAFF's run covers staff on one test Chromebook).

## How to check
`node docs/v2-all/program/ledger.js` · `NOBROWSER=1 node v2/tests/sky-bridges.js` (bank) · `node v2/tests/sky-bridges.js` (plays) · `node v2/tests/half.js` · `node v2/tests/game-mistakes.js`.

## 2026-12-22 21:50 UTC (daily check-in)
- The four CORE-28 child seats (GR-BUILD, GR-FIX, RD-BUILD, RD-FIX) stopped at 02:54 UTC: the account hit its 5-hour usage limit. Their rows were taken over on the MONDAY board (seat MON); not restarted.
- The MONDAY board (`LEDGER.md` section MONDAY, `MONDAY.md`, `program/monday.json`) is the one tracker; it reads `batches.json`. CORE-28 runs no second tracker. This branch merged claude/v2-all with its docs kept as they are there.
- SKY-20 is a candidate on this branch for the Sky Bridges owner (G-SKY): add1 → AT, fact1 → AF, instead of the board's 'A6,A5' and 'A1,A2,A4,A3,A5,A6' (two fresh reviews favour AT/AF). New check found g4-math area5, cmp5, fact5 still opening AR, TA, FP after G-SKY-MATCH moved them to AA, T5, F5: lesson lines fixed here. sky-bridges.js on the merged build 8955c1a7c: 18 ok, 0 fails (AT whole road at 1366, AF at 390).
- Next: the owner merges this branch into claude/v2-all (or says no); lesson replays of add1, fact1, area5, cmp5, fact5 on 8955c1a7c.
