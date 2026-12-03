# The Taste List: every piece of HoS feedback on games

Master prompt 2.0, Part 5. When the HoS sends anything back on a game:
1. fix it in that game;
2. add a line here, in his words, with the rule it makes;
3. add a check to `tests/lib/gamecheck.js` that would have caught it, wherever a script can.

Builders and reviewers go through the whole list at gates 1, 2 and 5. Newest last. "Check" says what catches it: a script, or the gate-5 reviewer when no script can.

| # | Date | The HoS's words | The rule | Check |
|---|---|---|---|---|
| 1 | 2026-12-02 | "real games that really matter, that kids really want to play ... Shouldn't be silly stuff, foolish stuff." | A real game a boy chooses in his free time; nothing silly or foolish. | reviewer (gate 5) |
| 2 | 2026-12-02 | "if the sheets are only going to have the kid review 20 and the game will do 200 ... let's definitely invest more energy into making games" | Many more real repetitions than a sheet. | script: answers per minute (B1) |
| 3 | 2026-12-02 | "I would definitely not want to have the same exact game for every single thing ... the game builds on itself. There's different levels, different stories, different goals" | Every game is its own game and grows chapter by chapter. | reviewer; design page |
| 4 | 2026-12-02 | "Not just all walking on the bridge, walking on the mountain, walking on the desert ... some can be the car, some can be a boat, some can be skiing" | A different kind of play, place and story shape in every game. | reviewer; design page |
| 5 | 2026-12-02 | "the game should have some sort of plot" | A real plot that moves only when he answers. | reviewer |
| 6 | 2026-12-02 | "3D ... it's more interesting for the kids" | A real 3D world, with a flat version for slow Chromebooks. | script: frames a second, flat version (B7) |
| 7 | 2026-12-02 | "this should be the learning. This should be the independent study ... I don't know why we're making it like a treat." | A game is curriculum, never a treat or a prize. | reviewer; doors tests |
| 8 | 2026-12-02 | "there are no arcade games anywhere. everything is educational" | No game without a skill. | design page (rungs) |
| 9 | 2026-12-03 | "the game should be the drills, the game should be the repetition ... let's not delete any lessons" | The game replaces the old practice; old practice goes to the staff shelf; no lesson deleted. | tests: no boy is offered moved practice |
| 10 | 2026-12-03 | "put into the skill levels, the skill ladder ... in its proper place based on the skill that it's teaching" | Each level sits on its rung, after the teaching lesson. | script: ladder (B11); staff ladder page |
| 11 | 2026-12-03 | "built in a very educationally clear sequential order ... mirror our skill ladder" | Levels follow the ladder's order, none skipped, no later rung used early. | script: ladder order (B11) |
| 12 | 2026-12-03 | "absolutely stunning ... flawless ... There can't be choppy edges ... jaw-dropping" | Breathtaking, flawless graphics; any flaw fails the gate. | reviewer: art director must score 5 (B12) |
| 13 | 2026-12-03 | "We don't just put in dumb stuff. Things have to have meaning." | Everything on screen belongs to the story or the skill. | reviewer: art director |
| 14 | 2026-12-03 | "The game shouldn't be tacky. The game shouldn't be silly and cheap. The game should be soaring." | Never tacky, cheap or babyish. | reviewer: art director |
| 15 | 2026-12-03 | "learning to do 40 questions before getting burnt out, the game should be allowing him to do 400 ... he looks forward to" | 400, not 40; he wants to come back tomorrow. | reviewer; answers per minute |
| 16 | 2026-12-03 | "the game should be an educational game that gets to the same conclusion as would any other exercise or lesson" | Mastering a level means he would pass the rung's check questions. | design page; reviewer |
| 17 | 2026-12-03 | "only be used for things that are helped by making a game out of it, and not the things that need a genuine teacher ... like reading comprehension and reading" | No game for reading comprehension, reading books, writing, explaining, meaning, middos or kriyah. | design page (GAME-PLAN section 3 sort) |
| 18 | 2026-12-03 | "we should continue to test it out like we did till now with the Midbar race" | Tested here as made-up boys; the first version waits for the HoS's yes; no test kids on the live site. | label `hold` on a game's first pull request |
| 19 | 2026-12-03 | "we definitely want to do Kriya. We just don't want to get bogged down with Kriya ... it's a different work. We're going to have to do recording ... The Kriya stuff are very, very important." | Kriyah games are made, on their own track (row G-K3) with real recordings; they never hold up the other games. | board row G-K3 |
| 20 | 2026-12-03 | "some of the sounds are delayed ... The sound is behind the runner" | The question's sound starts at least 3 s before he must answer, at every speed, timed from distance and speed, never from a queue. | script: voice lead (B5), tools/game-check |
| 21 | 2026-12-03 | "sometimes the voice is like a little bit double" | Never two voices at once; a line never plays over itself. | script: voice overlaps, tools/game-check |
| 22 | 2026-12-03 | "The graphics are still schlechty ... I need the graphics to be flawless every time. I don't need to ask you 1,000 times" | No plain shape drawn in code is ever seen; painted pictures only from the angle they were made for. | script: plain shapes on screen, tools/game-check; art director (B12) |
| 23 | 2026-12-03 | "it's still very repetitive" | A run is different scenes chained by the director; something new every 15 s. | script: variety (B1, Part 1 item 9) |
| 24 | 2026-12-03 | Look chosen from two 30-second samples: "Yeah, definitely A." | Every game is a real 3D world with painted surfaces (docs/games/ART-BIBLE.md, Look A). | art director (B12) |
