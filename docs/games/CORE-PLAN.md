# The core-skills plan: every lesson's second half is its game (2026-12-14)

**The school, 2026-12-14:** "I need them to be looked at as the second part of every lesson plan, of every lesson, of every skill, of every step of the skill ladder. And I need the games really to be incredible, really to be integratable into a lesson plan. So the kids work every day to do half of that lesson and then to finish off and do this game." And: "We need them to be amazing. The graphics, the function, the excitement, the ability for a kid to play it, and the ease of reviewing the skill."

The builders' prompt that carries this plan out: `docs/games/PROMPTS.md`, version 3.0. The lesson builders' rule: `docs/lesson-redesign/PROMPTS.md`, version 5.4, section "THE SECOND HALF IS THE GAME".

---

## 1. The one picture

```
ONE RUNG OF THE LADDER = ONE DAY'S LESSON = TWO HALVES, ONE LINE ON HIS LIST

FIRST HALF: THE LESSON TEACHES (about 8-10 minutes)       SECOND HALF: THE GAME PRACTISES (about 8-10 minutes)
REVIEW (Try it 1: the skill it builds on)                 YOU DO: a round of the rung's own game level
I DO (the learn cards: one worked example)        ==>     12-40 answers (the core's cap), harder as he gets it
WE DO (Try it 2, with help showing)                       every answer checked on the server, evidence on the rung
THE BIG MOMENT (only if the game is not that tool)        DONE: the hook pays off, his round, "Next time: ..."
SHOW ME (the 3 check questions: did he understand?)
```

- **One line on his list.** Today's list shows the rung once ("Times 7, 8 and 9"). Start opens the lesson; when SHOW ME ends, the game opens by itself on that rung, with no extra tap and no menu. The line is done when the round is done (12+ answers, 80% right). Below 80% the round ends warmly, the line stays on his list as "one more round" on easier items of the same rung; after 3 rounds on one rung in a day it goes on his teacher's gap map and he moves on.
- **The game is the "you do".** The lesson keeps its proven order (`docs/lesson-redesign/PROMPTS.md` section 4: review, I do, we do, you do, check); the game takes the place of the YOU DO practice. The BIG MOMENT (the Try it with the real tool) stays in the first half unless the game itself is that tool (its design page says so, for example The Builders' Yard's blocks). The YOU DO Try its stay in the lesson's data and play only when the game cannot: no game level for the rung yet, a Kindergarten or Grade 1 boy (his own games path), a slow device that cannot run the game, or a re-teach (below).
- **Re-teach, never a wall.** If he gets SHOW ME mostly wrong (fewer than 2 of 3), the lesson plays its YOU DO Try its first, then the game opens on an easier round of the same rung. If the round goes badly (under 70%), the game shows "How to do it" and keeps him on easier items; it never sends him back to the start.
- **Mastery is unchanged.** The game's evidence and the rung's own check decide it (master prompt Part 3, L1). The game keeps the skill strong afterwards: mastered levels come back in later rounds, and a finished game comes back for a short review round after 7 days without play (already live: `gcBucketLine_`, `GC.REVIEW_GAP`).
- **Every door, the same game.** The Game Pavilion, Independent Study and a teacher's list open the same game, never a copy.

## 2. Every rung gets a second half

The core ladders (`src/Placement.js`) have **319 rungs**: Math 167 (`MATH_K8`), Reading 85 (`READ_K8`), Language and Writing 67 (`LANG_K8`). Today about 60 of them have a game level, live or being built. The goal is a second half for every one.

- **Rungs a game does well** (sort GAME or BOTH in `docs/GAME-PLAN.md` section 3: facts, place value, number line, measurement, shapes and graphs, phonics, sight words, fluency, vocabulary and word parts, grammar, mechanics, usage): the rung's own game level drills the rung itself.
- **Rungs that need a real teacher** (sort LESSON: reading comprehension, literature, reading level, writing, explaining; HoS rule, `docs/games/TASTE.md` line 17): there is no fake game for the thinking itself. Their second half is a short round of the core game that drills **that lesson's building blocks**: its key words (The Word Tower), the spelling and punctuation of the sentences he just met (The Case Files), (no grammar `game2` until a row adds one). The lesson builder names the items in the lesson's data (`game2:` below). Handwriting (WRIT.HAND, 6 rungs) is the one exception: it has no game half and counts on the lesson alone; the game builder makes sure the game can take them.
- **Kindergarten and Grade 1** keep their own full-screen games path (`tests/lib/k1home.js`), which already works this way.

## 3. Which game is the second half of which rungs

Few games, each one amazing, each one covering a long stretch of the ladder in the ladder's order. A new rung joins an existing game as a new level or chapter before anyone starts a new game.

| Game (row) | Rungs it owns (prefix: rungs) | Where it stands | What it still needs |
|---|---|---|---|
| **The Sky Bridges** (G-CORE, G-E1G) | MATH.OPS facts and mental math (not multi-digit with trading) | LIVE, 6 rungs | every other OPS fact and mental-math rung as new chapters; the lesson handoff |
| **The Builders' Yard** (G-E5) | MATH.PV (14), multi-digit add and subtract with trading (MATH.OPS multi-digit), MATH.FRAC (17), area and volume | gate 1 | the sample scene and its art; then chapter 1 (place value), chapter 2 (trading = carrying and borrowing) |
| **The Harbour Pilot** (G-E1X) | MATH.NUM (24): number line, decimals, negatives, x10/100/1000, fraction-decimal-percent | gate 1-2, pushing | the pictures it waits on; the sample; chapter 1 |
| **Measurement game** (new row C-MEAS) | MATH.MEAS (18): time and clocks, money and change, length, units, elapsed time | not started | gate 1 |
| **Shapes and graphs game** (new row C-GEO) | MATH.GEO (20) except area and volume, MATH.STAT (12) | not started | gate 1 |
| **Balance game** (new row C-ALG, later) | MATH.ALG (18), MATH.FUNC (2): one-step and two-step equations | not started | after C-MEAS and C-GEO |
| **Snowline** (G-E2) | READ.PA (7), READ.PHON (18) | gate 1 | the sample scene (art came back); chapter 1 |
| **The Word Tower** (G-E1W) | READ.VOC (12), sight words, word parts; the key words of every READ.COMP, READ.LIT and READ.LV lesson (41) | LIVE, 10 rungs | the remaining VOC rungs; the `game2:` key-word round for comprehension lessons; the handoff |
| **Fluency game** (new row C-FLU) | READ.FLU (7): sight phrases, reading speed against his own best | not started | gate 1 |
| **The Switch Yard** (G-E3) | LANG.GRAM (17) | gate 1 | the picture order that never came back; the sample |
| **The Case Files** (G-E4) | LANG.MECH (12), LANG.USE (4), LANG.SENT (1); the sentences of every WRIT lesson (33) | gate 1 | the picture order that never came back; the sample |

**Paused for now** (their work stays on their branches, nothing is deleted, they go on when the core is done): The Star Chart (G-K2), The Map Tower (G-E6), The Sky Garden (G-E7), The Kiddush Kitchen (G-K1), and new Kodesh, science and social studies games. Kriyah (G-K3, Midbar Dash) stays on its own track with its recordings, as the HoS ruled, and takes no builder away from the core.

## 4. What "incredible" means here (the five things the school named)

Each of these is a bar in the prompt (Part 2c), measured by a script where a script can, and by the gate-5 reviewers where it cannot.

1. **The graphics:** a real 3D world in the kit's Look A, flawless at Chromebook and phone size; the art director review scores it 5 (B12).
2. **The function:** every answer right (checked on the server), the rung's own skill is the move, no dead ends, no lost progress, 30+ frames a second on a slowed Chromebook.
3. **The excitement:** something new every 15 seconds, rising stakes, a boss per chapter, a story that moves only when he answers, and he wants 400, not 40.
4. **A kid can play it:** a Grade 2 boy who reads below grade level starts playing within 20 seconds with no instructions to read: the first round shows him how by doing; big targets; everything spoken.
5. **The ease of reviewing the skill:** the round is the review. For the boy: missed items come back 3 and 8 items later, old levels return, a finished game comes back after 7 days. For his teacher: one screen per boy per rung (right, speed, the items he misses) on the gap map (`G-GAPMAP`), with no money on it. For the school's reviewers: the Games Review Hall shows every game, its rungs and how to play it.

## 5. The order of work

| Step | What | Who | Done when |
|---|---|---|---|
| 1 | **The handoff** (row C-FLOW): the lesson player runs the first half, then opens the rung's game level by itself; one line on today's list; re-teach; tests. Turned on for every rung that has a live game level (The Sky Bridges, The Word Tower first). | this session, now | its pull request is live and a made-up boy can do a full day's lesson + game for a Sky Bridges rung and a Word Tower rung |
| 2 | **Finish the five core games** already started, in this order (most boys on those rungs first): Snowline, The Builders' Yard, The Case Files, The Switch Yard, The Harbour Pilot | builders, by takeover (Part 6b) | each passes gate 6 and its rungs' handoff turns on by itself |
| 3 | **Grow the two live games** to every rung they own (The Sky Bridges: all OPS facts and mental math; The Word Tower: all VOC rungs and the comprehension key-word rounds) | builders | every rung in their rows has a level |
| 4 | **New core games**: C-MEAS, C-FLU, C-GEO, then C-ALG | builders | gate 6 |
| 5 | **The second half for LESSON rungs**: the `game2:` key-word and sentence rounds for READ.COMP, READ.LIT, READ.LV and WRIT lessons | lesson builders write `game2:`; game builders make the game take it | every LESSON rung has a second half |
| 6 | **Old practice to the staff shelf**, rung by rung, once its game is live (master prompt Part 1, item 2) | each game's own gate-6 pull request | tests prove no boy is offered it |

A step that waits (pictures, a review, a test run) never stops the work: the next safe piece is done meanwhile (master prompt Part 6, WORK CONTINUES).

## 6. What went wrong last time, and the fix in the prompt

| What happened (2026-12-03 to 2026-12-13) | The fix in version 3.0 |
|---|---|
| Builders went quiet for days; rows sat at gate 1 | Time boxes per gate; the coordinator re-lists every quiet row; any new session takes over the oldest quiet core row first |
| Picture orders never came back, so samples could not pass | ART NEVER BLOCKS: after 24 hours with no reply, build from the art library and the kit's models, re-send the order once, and swap the art in when it arrives |
| Ten games at once, none finished | Core only, in a fixed order; finish before you start |
| A game sat beside the lesson as a quiet button | The game IS the lesson's second half (step 1) |
| Reviews died when an account ran out | A review that does not finish is re-run by the next session; its brief is on the work branch |

## 7. How we know it works

After a week on each rung's lesson + game, compared with the same rung as a lesson alone (`docs/GAME-PLAN.md` section 7):
- answers per minute 5 times or more (facts, words, sounds) or 2 times or more (build, measure, shapes);
- the rung's check-question scores equal or better;
- boys open the game again by themselves in free time;
- the teacher can see, on one screen, which rung each boy is stuck on and which items.
