# Great games: the scorecard every 2.0 game must pass (HoS 2026-12-17, binding: RULES 16)

**What the HoS asked, in his words:** "We need the games to all be on another level of exciting in addition to the real academic benefits we are planning. The graphics, movement and story, action and suspense: all the ingredients of a great game." And on 2026-12-15: "comparable to something that you would buy."

**The test in one line:** a boy watching over a friend's shoulder for 10 seconds wants a turn. A boy who plays it wants to keep going at recess, with nothing to gain but the game itself.

The research behind this is in `docs/games/GOOD-GAMES.md`; read its sections 1-2 once. The skill is always the action itself, never a quiz between bits of game (GOOD-GAMES section 1).

## The 11 ingredients (score each 1-5; a game is done only at 4 or more on every one)
1. **A story with a goal he cares about.** He has a job, someone needs him, and something is at stake: the families need their new homes, the train must reach the station before Shabbos. A 2-3 line opening that is shown, not read (a short animated scene with a voice line). Each chapter moves the story on, and the finale pays it off.
2. **Suspense.** Something builds while he plays:
   - a storm rolling in;
   - a fuse burning;
   - a rival catching up;
   - the last plank over the gap.

   At least one rising-tension stretch per chapter, and a big final level (the "boss": a huge bridge, the great gate, the runaway train) that feels different from the rest. Never a timer on a boy who is still learning a skill: tension comes in practice and review levels.
3. **Movement everywhere.** Nothing on screen is still:
   - people walk, look, react and cheer;
   - wind moves the trees;
   - water flows;
   - the camera glides and swoops in on big moments.

   60 frames a second at 1366 and on a phone (390 wide).
4. **Painted, striking graphics.**
   - A real world with depth, light and weather, the way a good animated film looks.
   - The same cast in every picture.
   - Every picture is a real picture (RULES 17): from our library first, then Pixabay, then an order from the HoS's image account (the main cast and story pictures). Code draws only movement, light and effects.
   - A game with a code-drawn person, building or prop scores at most 2 here.
   - Every piece shows at a glance what it is (rule 15).
5. **Feel: every tap answers at once** (HoS 2026-12-18: zoom when he knows it, a trick that changes every time, and a world that reacts: `ZOOM-AND-TRICKS.md`; a game without them scores at most 3 here and on 7) (GOOD-GAMES section 2).
   - A response in under 0.1 s.
   - On a landing, a short freeze (hit-stop), a small camera kick, sparks or dust, and layered sound.
   - A right answer feels great; a run of right answers feels better and better (streak sounds that climb, the world reacting).
6. **A miss costs, and is never more fun than a right answer** (rules 15 and 20, HoS 2026-12-18). He goes back 1-3 steps and answers them again (or loses his streak, or gets another question on the same skill); the miss lasts about a second, quieter than a right answer, with no fall-and-climb show; it stops what he enjoys for a moment (Midbar Dash: he bangs into the wrong door, stops, and starts again slowly; Snowline: he wipes out and pushes off slowly again); he sees what was wrong at once. Score 4 only if the wrong-on-purpose test passes: 10 wrong answers in a row are slower, duller and further from the goal than 10 right.
7. **Something new every few levels.**
   - A new move, place or twist every 3-5 levels.
   - A surprise (a hidden crystal, a secret path, a guest character).
   - Never the same screen 20 times in a row.
8. **Progress he can see and keep.**
   - A map of the road ahead.
   - Stars per level.
   - Things he unlocks and builds up (the city grows, the railway spreads, the case board fills).
   - His saved place.
   - The money jar (amounts only from the server).
9. **Sound and music.**
   - Music that fits the place and builds with the tension.
   - A clear sound for right, wrong, streak and finale.
   - A voice for every character line.
   - A mute button that is always there.
10. **The skill is the action and climbs with him.**
    - Every move a boy makes uses the lesson's skill (that is how he builds, fixes or moves).
    - The levels follow the skill ladder, open at the lesson's skill code (the blend), and mix in review.
    - The work gets harder only as he gets it right.

11. **It teaches (HoS 2026-12-20, `docs/TEACH-PRACTICE-DEEPEN.md`).** The level a lesson opens practices exactly that lesson's skill and numbers; every round needs the skill (no passing by fast taps or guesses); a wrong answer shows why in one plain line with the picture; the same mistake twice sends him back to the lesson's teaching for that mistake; the levels climb (harder numbers, stories, mixed with earlier skills, somewhere new); earlier skills come back in mixed rounds. A game under 4 here is not done, however good it looks.

## How it is used
- **Every game builder** scores its own game on all 10 before asking for review, writes the scores and the 3 weakest points in its HANDOFF, and works on the weakest one first.
- **Seat GDIR (game director)** plays every game as a boy, at 1366 and 390, and writes `docs/v2-all/reviews/<game>-great.md`:
  - the 10 scores;
  - for each score below 4, the one change that would lift it most;
  - a short video-style description of the best and the dullest 20 seconds.

  The game's builder takes those changes before anything new.
- **Reviewers** of a game step check the scorecard as well as the rules; a score below 4 is "Needs work".
- **Never at the cost of the learning:** effects never hide the numbers, letters or words he must read; they scale down when the screen is busy; motion can be turned down for any boy who needs it. Rules 11-15 still come first.

## The scoreboard (seat GDIR; newest first per game; the files have the why and the one change per weak score)
| Game | 1 story | 2 suspense | 3 movement | 4 graphics | 5 feel | 6 mistakes | 7 new | 8 progress | 9 sound | 10 skill | Done? | File |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Snowline as Word Study's game (2026-12-21, seat WS7, fresh review 6 at 88e677eae; 11 teaches 4; correctness 4, look 4, words 4, feel 4; 149 levels, one per lesson; send-back, comeback; no MUST; sound held from earlier reviews, runs muted) | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | yes | `reviews/snowline-ws7-rev6.md` |
| The Valley Flight (2026-12-20, C-GEO rev1 at 947121292; 11 teaches 4; pair grid5 4, shp5 4; words 3, fixed after: fold line, flare ask, shape boards; tricks now move the plane, storm boss starts in rain) | 3 | 3 | 3 | 2 | 3 | 4 | 3 | 3 | 4 | 4 | no (graphics and story wait on art order GAME-FLIGHT-1; re-score after) | `docs/v2-gallery/reviews/c-geo-rev1.json` |
| The Cedar Peak Cup, chapter 1 (2026-12-21, seat G-SKI, fresh agent rev1; ingredient 11 "It teaches": 3; pairs P1 4, P2 4, P3 3, P4 3; no wrong answers; its must-fix 1-5 fixed after: P4 no-trade gate, true miss lines, plain story words, the climb) | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | no (graphics: stand-ins until SKI1; 11 and P3/P4 re-score due) | `docs/v2-gallery/reviews/ski-g1-rev1.json` |
| Market Street RE-SCORE (2026-12-20, seat M5 REV4, UPGRADE F1/F2; ingredient 11 a-f 4,4,4,3,3,4; words 1, fixed after) | 4 | 4 | 3 | 2 | 4 | 4 | 4 | 4 | 4 | 4 | no (graphics: clock, signs, ruler drawn in code; d, e) | `docs/v2-gallery/reviews/m5-rev4.json` |
| The Bakery RE-SCORE (2026-12-20, seat M5 REV4, UPGRADE F1/F2; ingredient 11 a-f 4,3,3,3,4,4; words 1, fixed after) | 4 | 4 | 3 | 2 | 4 | 4 | 4 | 4 | 4 | 4 | no (graphics: GAME7-BAKERY pictures; b, c, d) | `docs/v2-gallery/reviews/m5-rev4.json` |
| The Word Tower RE-SCORE (2026-12-18 14:39, GAME6-1-FIX4: zoom, tricks, story, REV3) | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | yes | `docs/v2-gallery/reviews/game6-1-fix4-rev3.json` |
| The Bakery RE-SCORE (2026-12-18 13:45, GAME7-1-FIX, REV3) | 4 | 4 | 4 | 2 | 4 | 4 | 3 | 4 | 4 | 4 | no | `docs/v2-gallery/reviews/game7-1-fix-rev3.json` |
| The Builders' Yard RE-SCORE (2026-12-20, seat M3: the 10 from fresh review 2 at 83f01f48b, lowest chapter per point, before its fixes; ingredient 11 a-f 4,4,4,4,4,4 at 2da07948c, review 3) | 3 | 3 | 3 | 2 | 4 | 3 | 3 | 4 | 4 | 2 | no (graphics wait on art order GAME-E5-4; the Q2 skill 2 and the board misses are fixed since, re-score due) | `docs/v2-gallery/reviews/yard-m3-all-2.json`, `yard-m3-teach-3.json` |
| The Builders' Yard RE-SCORE (2026-12-17 13:55, YARD-ART by REV4: story and graphics re-scored, the rest kept from 03:34) | 3 | 3 | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | no | `docs/v2-gallery/reviews/yard-art-rev4.json` |
| The Builders' Yard RE-SCORE (2026-12-17 03:34, 3f38c14d) | 2 | 3 | 4 | 2 | 4 | 4 | 4 | 4 | 4 | 4 | no | `reviews/builders-yard-great.md` |
| The Builders' Yard RE-SCORE (2026-12-17 23:12, 9fe1fdf1c, YARD-GDIR-5-FIX, REV3) | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | no | `reviews/yard-gdir-5-fix-rev3.json` |
| The Builders' Yard RE-SCORE (2026-12-17 17:45, 22d423bde, YARD-GDIR-5, REV3) | 4 | 3 | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | no | `reviews/builders-yard-great.md` |
| The Builders' Yard (2026-12-17, 27950503) | 2 | 2 | 3 | 2 | 3 | 4 | 3 | 4 | 2 | 4 | no | `reviews/builders-yard-great.md` |
| The Sky Bridges RE-SCORE (2026-12-20 14:40, SKY-M4 rev3 + rev4, fresh agents: rev3 all 11 + pairs; rev4 re-scored 11 and the EQ/OE pairs after the fixes) + ingredient 11 "It teaches": 4; pairs EQ 4, OE 4, PT 4, EL 4, AZ 4, PU 4, PY 4 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | no (story 3 waits on GAMES-SKY-7 payoff pictures, emailed 2026-12-20) | `docs/v2-gallery/reviews/sky-m4-rev3.json`, `sky-m4-rev4.json` |
| The Sky Bridges RE-SCORE (2026-12-20, SKY-M4 rev5, fresh agent, after the 11 GAMES-SKY-7 chapter paintings went in; story, graphics, progress re-tested, the rest carried from rev4) + ingredient 11 "It teaches": 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | yes (rev5 notes fixed after: phone crop of the paintings, end-card line) | `docs/v2-gallery/reviews/sky-m4-rev5.json` |
| The Sky Bridges RE-SCORE (2026-12-20 11:00, SKY-M4 rev2, fresh agent; then fixed: every chapter its own place, Star Bridge night) + ingredient 11 "It teaches": 4 (M4 self-score 12:30: typed beams on 15 of 20 turns, a miss shows the planks short or long and the fact, the same kind of mistake twice brings the steps back and offers Back to the lesson, 4 of 20 beams review passed levels; fresh review of 11 and of story/new next) | 3 | 4 | 4 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | no (story waits on GAMES-SKY-7 pictures, emailed; new re-score after the places) | `docs/v2-gallery/reviews/sky-m4-rev2.json` |
| The Sky Bridges RE-SCORE (2026-12-18 04:50, SKY-GDIR-5: painted shul GAMES-SKY-6, REV3) | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | yes | `reviews/sky-gdir-5-rev3.json` |
| The Sky Bridges RE-SCORE (2026-12-17 19:40, SKY-GDIR-4: kit GAMES-SKY-5, REV3) | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | no (graphics: the 3D brick shul beside painted cottages; white haze below) | `reviews/sky-bridges-great.md` |
| The Sky Bridges RE-SCORE (2026-12-17 17:00, 6d8ecb6dc, SKY-GDIR-3: GKIT opening and payoff, quicker walk) | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | no (graphics waits on GAMES-SKY-5) | `reviews/sky-bridges-great.md` |
| The Sky Bridges RE-SCORE (2026-12-17 14:55, 1d83326b, story opening and finale in) | 4 | 4 | 4 | 3 | 3 | 4 | 4 | 4 | 4 | 4 | no | `reviews/sky-bridges-great.md` |
| The Sky Bridges RE-SCORE (2026-12-17 03:42, 92517f1b, rule 15 in) | 3 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 4 | 4 | no | `reviews/sky-bridges-great.md` |
| The Sky Bridges (2026-12-17, 4724c86d, before 2G2's rule-15 upgrade) | 3 | 3 | 3 | 3 | 3 | 2 | 4 | 4 | 4 | 4 | no | `reviews/sky-bridges-great.md` |
| The Switch Yard, grammar lesson levels Grades 3-6 (2026-12-20, takeover session, 8 fresh reviews; rev8 at f4a3da341) + ingredient 11 a-f 4,4,4,4,4,4; feel 4; words 4 (only ingredient 11 re-scored) | – | – | – | – | – | – | – | – | – | – | no (ingredient 11 only) | `docs/v2-gallery/reviews/takeover-3g-rev1.json` … `takeover-3g-rev8.json` |
| The Switch Yard RE-SCORE 3 (2026-12-18 02:25, d8b64a8f0, SW-GDIR-5, REV 2L) | 3 | 3 | 4 | 3 | 3 | 4 | 4 | 4 | 4 | 4 | no | `reviews/switch-yard-sw-gdir-5-2l.json` |
| The Switch Yard RE-SCORE 2 (2026-12-17 14:40, e1ba83b9, SW-GDIR-4, REV3) | 3 | 3 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 3 | no | `reviews/switch-yard-great.md` |
| The Switch Yard RE-SCORE (2026-12-17 04:55, 905c6224) | 3 | 2 | 3 | 3 | 3 | 2 | 3 | 4 | 4 | 3 | no | `reviews/switch-yard-great.md` |
| The Switch Yard (2026-12-17, d83cb80b) | 2 | 2 | 2 | 2 | 3 | 2 | 3 | 4 | 2 | 3 | no | `reviews/switch-yard-great.md` |
| The Case Files, grammar lesson levels (2026-12-20, takeover session, 8 fresh reviews; rev8 at f4a3da341) + ingredient 11 a-f 4,4,4,4,4,4; feel 4; words 4 (only ingredient 11 re-scored) | – | – | – | – | – | – | – | – | – | – | no (ingredient 11 only) | `docs/v2-gallery/reviews/takeover-3g-rev1.json` … `takeover-3g-rev8.json` |
| The Case Files RE-SCORE (2026-12-20, REV3 fresh review at a92ca61d6) + ingredient 11 a-f 4,4,4,3,4,4; words 3 (then fixed: spelling steps on the send-back card, W2 two-right notes, the cast big beside the desk) | 4 | 4 | 3 | 2 | 4 | 4 | 4 | 4 | 4 | 4 | no (graphics waits on GAME-E4-4, emailed 2026-12-20; REV4 after it) | `docs/v2-all/reviews/case-files-rev3.md` |
| The Case Files RE-SCORE (2026-12-20, REV2 fresh review at 6a784557f, UPGRADE F1) + ingredient 11 a-f 4,4,4,3,3,4; words 3 (then fixed: teaching for the rule he missed, Play on climbs the lesson ladder, long lines cut, M1 two-right decoys, one gold button; painted stall and press in) | 3 | 3 | 3 | 2 | 4 | 4 | 3 | 4 | 4 | 4 | no (graphics waits on GAME-E4-4, emailed 2026-12-20) | `docs/v2-all/reviews/case-files-rev2.md` |
| The Case Files RE-SCORE (2026-12-17 16:05, 5ec74831d, library sound in) | 3 | 3 | 3 | 3 | 4 | 3 | 4 | 4 | 4 | 4 | no | `reviews/case-files-great.md` |
| The Case Files (2026-12-17, 0b3d78a9) | 3 | 3 | 3 | 3 | 4 | 2 | 4 | 4 | 2 | 4 | no | `reviews/case-files-great.md` |
| Snowline RE-SCORE (2026-12-18 05:28, SNOW-GDIR-2: tricks, movement, sound, story, REV3) | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | yes | `reviews/snow-gdir-2-rev3.json` |
| Snowline RE-SCORE (2026-12-17 15:45, 1042eb5d5, GDIR change 1 in) | 3 | 3 | 3 | 4 | 3 | 3 | 4 | 4 | 2 | 3 | no | `reviews/snowline-great.md` |
| Snowline (2026-12-17, d8eec0fd; feel not measured) | 3 | 3 | 3 | 4 | 3 | 3 | 4 | 4 | 2 | 3 | no | `reviews/snowline-great.md` |
| Midbar Dash RE-SCORE (2026-12-17 16:25, d4d649f8f, Order 9 boys in) | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | 3 | 4 | no | `reviews/midbar-dash-great.md` |
| Midbar Dash (2026-12-17, 57dc7fd1; feel not measured; rule 13 fixed 04:42) | 4 | 3 | 4 | 4 | 3 | 2 | 4 | 4 | 3 | 4 | no | `reviews/midbar-dash-great.md` |
| Quiz Showdown (2026-12-17, 6b97a59c; teacher-run show) | 3 | 4 | 3 | 4 | 4 | 3 | 4 | 3 | 4 | 3 | no | `reviews/quiz-show-great.md` |
| Kindergarten Kriyah, first stop only (2026-12-17, a7b29809; feel not measured; app words on screen; rule 13 font) | 4 | 3 | 3 | 4 | - | 4 | 4 | 4 | 3 | 4 | no | `reviews/k-kriyah-great.md` |
