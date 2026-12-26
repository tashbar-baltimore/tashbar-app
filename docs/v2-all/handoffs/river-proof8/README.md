# River proof 8 (G-WATER-DEPTH): exact `8dc48fd68` on `claude/festive-wright-71rmhk-river9`

Built on proof 7 `99fda7af7`, which stays frozen for REV-RIVER-FLAG-7. Three files: `v2/app/games/river/game.js`, `world.js`, `river.css`. No new art, sound or music: the library's planks, gravel, rope and crate textures, the canvas number lines (the math picture), and sounds already in the library (`sfx-tick`, `sfx-splash-1`, `game-sfx-sparkle`, the soft miss).

```
GAME / skill IDs / grade & intended learner: River Run (G-WATER); the bank's fraction and decimal levels W0-W16 (number line, equal forms, + - x / of fractions, decimals); Grades 3-6 by level.
Owner + exact private SHA + previous playable baseline + link tested: Enterprise session_01JPKZXDSYPw7HZBdZUg2t7c; 8dc48fd68; baseline proof 7 99fda7af7; local build of the exact tree (V2_OUT build, srv.js), /games/river/index.html?lv=W5|W6|W9&from=lesson.
Actual lesson button -> game -> receipt -> assigned work return: unchanged from proof 7 (from=lesson path, payoff screen, receipt); the harbour runs between the dock and the payoff, then the same payoff.
What happened in first 30 sec / 5 min / full mission: 30 s: the map, Watch me, Together rope (unchanged). 5 min: ropes, cargo checks, a fork, the flood stage with THE LOCK on its second rope or later, the gorge. Full mission: the dock, then THE HARBOUR (2-3 crates on the wall), then the payoff.
Three genuinely different interactions (place | tool | goal):
  1 river run (unchanged): steer to the place on the rope, catch only the equal crate.
  2 THE LOCK (new, stage 2): a tool. The lock gauge is marked in the rope's steps (only whole numbers written). He pours water one mark at a time (Pour / Let out, or up/down, numpad 8/2) to the answer's level, then opens the gate (Space / numpad 5). The water and float rise as he pours; the boat rises with it and goes on at the higher river. First lock ever is Together (steps on the card, does not count); after that it counts like a rope.
  3 THE HARBOUR (new, at the dock): a place. The run's right answers come back as 2-3 crates. A crate hangs from the crane over the harbour wall's number line (only whole numbers written). He taps the wall or moves it mark by mark (on-screen buttons, left/right, numpad 4/6) and puts it down. Equal forms meet: 2/12 goes on the 1/6 mark, 5/10 on the 4/8 mark.
Skill does what in world? novice taught model; guided retry; fresh equivalent: the lock's level IS the answer (n marks of 1/d); the first lock is Together ("Each mark is 1/4. Pour 6 marks."). A miss: "Not yet. The lock is at 7/4." + the bank's why/rule, the water goes to the right level, the normal miss box and How to do it. Harbour miss: "Not there. That spot is 0.4. Each mark is 0.1. 0.3 is 3 marks." (said in full), the crate slides to its place, and the next crate's card shows "Each mark is 1/L". Fresh equivalent: the next run's lock and crates come from that run's own answers.
Catalog feature IDs chosen + expected benefit; what was rejected as noise: 001, 002, 019, 020, 026, 027, 036, 051, 058, 061, 063 (claim note 8d2d3a28e). Rejected: timers at the lock or wall, money for the harbour (crates are cargo, money stays server-only), a second rival race at the wall (the rival leaves at the wall).
Real fast fluent / struggling run (unaided right, first-try, facts per minute, idle gaps): see the table below.
Wrong, helped, timeout, skip, pause/resume, idle 30 s -> zero false mastery/place: see the table below.
Answer spread, distractors, first/last labels; true meaning positions not shuffled: the gauge and the wall are real number lines with every step; only whole numbers are written; the answer is never written on them; the hook starts at 0.
Keyboard/numpad, touch, 150% scale, sound off/calm, no occlusion: see the table. Sound off and calm mode: not run in this proof.
Start / changed action / end reward screenshots: listed below (local scratch, not stored in the project).
Actual Chromebook: PENDING (headless Chromium only).
Review exact SHA, independent reviewer, five+ mins/full mission: seat REV-RIVER-FLAG-8 free; I do not review my own work.
Remaining MUST/SHOULD, next meaningful layer / owner: see "Open" below.
Candidate/board/live evidence separately; no deployment by owner: private branch only. Nothing is published.
```

## Evidence (exact 8dc48fd68 tree; earlier runs on its wip commits are marked)

Harness: `river9f.js W H LV` with `srv.js` (serves a `V2_OUT` build; `SPEECHLOG=1` records every line said, ended or cut). New switches: `PRELOCK=1` (the Together lock already done, so the lock counts), `LOCKMISS=1` (one mark too many), `HBMISS=1` (first crate one mark off), `IDLEP=1` (30 s idle, then pause + keys, at the lock and at the wall), `NP=1` (numpad). `hball.js` = every level, 200 random runs of 12 answers, 1366 and 390: the harbour plan is checked (crate mark = value x L exactly, crate = one of his answers, at most 12 marks a whole and 24 in all, crates 2+ marks apart). `lfall.js` = the lock ropes per level.

| Check | Result |
|---|---|
| Pace to the dock, fluent, same harness | proof 7: W5 1366 12.16 decisions a minute, W6 390 11.05 (whole run). Proof 8: W5 1366 11.37 and 11.14, W6 390 10.55 and 11.13, W6 1366 11.35 (with both misses), 150% 911x512 numpad 10.87. About 6% slower at 1366: the lock is one longer step (pour 2-12 marks) in place of one quick rope. |
| Lock, counted miss (PRELOCK LOCKMISS, W5 1366 wip; W6 1366 final) | "Not yet. The lock is at 3/8." Miss box: "The lock is at 3/8. 1/4 is 2/8. Count 2 from 0. / How to do it / Next rope". asked 7 right 6; payoff "11 of 12 ropes right on the first try". The water goes to the right level, then the gate opens. |
| Lock, Together (first ever, 390 touch) | card "Together: the lock" with "Each mark is 1/5. Pour 2 marks. Count them on the gauge."; does not count (helped). A Together miss (wip run) also does not count. |
| Lock idle 30 s + pause (IDLEP, 911x512 numpad) | before and after 30 s: n 0, asked 4, still waiting, no credit, nothing moves. Paused: numpad 8 does nothing (n 0); Escape resumes; then poured by numpad and right. |
| Harbour idle 30 s + pause | hook at 0, nothing put, no banner, no credit; paused: right + Space do nothing. |
| Harbour miss (HBMISS) | "Not there. That spot is 3/12." said: "... Each mark is 1 twelfth. 2 twelfths is 2 marks."; the crate slides to its mark; the next card adds "Each mark is 1/12"; "2 of 3 right the first time"; record kept (P.hb best, wall total on the map). |
| Harbour touch (390) | a tap on the wall puts the hook on the tapped mark (17, 3, 8 asked = 17, 3, 8 got); ◀ ▶ also work. |
| Decimals (W9 390) | lock: "Fill the lock to 0.4 x 3" (the wip run said 12/10; fixed to 1.2); harbour "Put 0.7 on the wall. Each mark is 0.1." |
| Bank (hball, lfall) | 0 bad plans at 1366 and 390. Harbour on W0-W12 and W15 (W16 rarely); none on W13, W14 (no fraction or decimal answers that fit). Lock ropes: W0 13, W1 39, W2 44, W3 31, W4 23, W5 53, W6 24, W7 4, W8 5, W9 15, W10 16, W11 30, W12 14; none on W13-W16, which play as before. |
| Speech (SPEECHLOG) | the lock line waits for quiet and comes on stage 2's second rope or later with no extra rope waiting (wip runs had it cut by "Stage 2" and by "Twin rope"; fixed). Harbour lines are said in full; the only cuts are "Put X on the wall" or a miss line when he acts before it ends (his own tap). |
| 150% (911x512) | the short-screen pad fits on one row; the lock tip line hides (it is said); gauge 0-2 and the wall fully seen. |
| Errors | `errs []` in every run. |

Screenshots (local scratch, not stored): lock in / full / miss / after at 1366, 390, 911; harbour in / aim / drop / done at 1366, 390, 911.

## Open
- Actual Chromebook: pending (no device here). The wall and gauge are 2-6 extra meshes and two canvas textures, made once a run.
- Sound off and calm mode at the lock and wall: not run.
- The miss box button says "Next rope" after a lock miss (shared box); a reviewer may want "Go on".
- No lock on W13-W16 (their answers do not fit a 4-24 mark gauge); no harbour on W13, W14.
- Replay: the harbour best and the wall total are kept; nothing new is unlocked by them yet (next layer: a crate kind or a dock part shown at a total).
