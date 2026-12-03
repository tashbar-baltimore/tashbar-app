# Game Plan: strong lessons, then games (HoS approved 2026-12-02; starts 2026-12-03)

**The HoS asked (2026-12-02, his words):** "identify which skills are going to be a game-based skill and which will remain learning ... if the sheets are only going to have the kid review 20 and the game will do 200, and it's the same quality or above, let's definitely invest more energy into making games for those things ... a lesson will begin and it'll be a very strong lesson ... then it'll segue into a game to review ... link the money into the game part ... identify where the games can be helpful in Kodesh."

**One line to check every piece against:** a strong lesson teaches the skill, then a game gives him 5 to 10 times more practice on that same skill, and the practice is just as good or better.

**The HoS decided (2026-12-02, his words):** "go with all your suggestions. Start with your math facts. Independently, we're going to be working on the Kriya ... I'm just saying 3D because I think that it's more interesting for the kids. I think that the game should have some sort of plot ... We shouldn't be replacing what we have in the regular curriculum ... when we talk about independent study, when we talk about what a kid needs to do every day, and this is going to be part of the plan."

Status: **APPROVED by the HoS 2026-12-02.** His answers are in section 8. **The Games Sprint** (all builders, one to two weeks) runs from `docs/games/PROMPTS.md`, with the board `docs/games/BOARD.md` and the shared core `docs/games/CORE-API.md`.

## 0a. Different games that grow (HoS 2026-12-02)
"I would definitely not want to have the same exact game for every single thing ... different games ... the game builds on itself. There's different levels, different stories, different goals ... a meaningful game ... that they want to come back to." So every engine in section 4 is its own game (its own mechanic, story, goals and region of the kingdom), every chapter adds something new to do, and the Kingdom map (board row G-META) shows everything he has built across all games. Rules: `docs/games/PROMPTS.md` section 3b.

## 0. What changes and what stays
- **GAMES ARE CURRICULUM, NOT A TREAT (school, 2026-12-02: "this should be the learning. This should be the independent study ... this games should be curriculum. And this goes for all games ... I don't know why we're making it like a treat"; chosen: "the game is his Math").** A game that teaches a skill is his schoolwork for that skill. On today's list (`src/DailyPlan.js`), when his next step in Reading, Writing or Math is a skill a live game teaches (a key of the game's `masters`), that line IS the game: the home shows the game by name with the one gold Start, Start opens the game, and one full round (12+ answers) covers the line, like a mastered lesson, toward the daily bonus. Still the same number of things a day. Every new game joins by listing its skills in `masters` (`docs/games/CORE-API.md`). Never word or place a curriculum game as a reward ("unlock", "treat", "after your work").
- **NOTHING IS A REWARD (school, 2026-12-02: "there are no arcade games anywhere. evrything is educational").** No place or game is locked behind his list: the Chavrusa Arena and the Game Pavilion are open all day, and his day has no "Games" prize stone. Never add a lock, a "free time" prize or an "opens when your work is done" to any learning game.
- **Nothing in the regular curriculum is removed.** Every lesson, unit and bank stays in the app. Teachers can still assign it in Teacher Time, in a classroom, or as review. The Round 2 lesson board keeps going.
- **What switches is his daily work.** In **Independent Study** (the bucket list, `docs/CLASSES-BUCKET.md`) and in what a boy must do each day, a GAME skill is done as **its strong lesson once, then its game every day until he masters it**. A BOTH skill gets its lesson, then its game as the practice part.
- **A bucket line can be a game.** Today a line is a subject at his level, one exact lesson, or a worksheet. Add a fourth kind: "practice game: <skill>". When a teacher puts a GAME unit in a bucket, the game comes with it by itself.

---

## 1. The sorting rule: game or lesson?

A skill becomes a **GAME skill** when all three are true:
1. **He gets it by doing it many times:** facts, sounds, words, sorting, spotting, placing.
2. **Each answer is right or wrong right away**, so the game can check it on the spot.
3. **A game gives at least 5 times the practice** of the lesson's Try it screens, with the same quality or better (every answer is the real skill, not decoration).

A skill stays a **LESSON skill** when it needs any of these:
- an explanation first, or a reason
- a passage he reads and thinks about
- writing
- a rebbe

Most units are **BOTH**. The lesson teaches the idea, and the game drills the part that needs repetition.

**The game test (busy-work guard):** in a fact or word game, a boy answers at least **12 times a minute**. In a build, map or science game, he answers at least **4 times a minute**. If flying, collecting or waiting takes more time than answering, the game is busy work. Fix it or cut it.

---

## 2. Every lesson + game, in one flow

```
THE LESSON (as now, Master Prompt 5)                       THE GAME (new)
review -> I do -> we do -> you do -> check   ==>   "Practice game" on the same skill, 5-8 minutes
"I can ..." / builds on ...                         grows harder as he gets it right; slows down when he misses
```

- The lesson stays exactly as Master Prompt 5 says. It is still the place for real teaching. The lesson builders keep going on the board as they are.
- When the lesson ends, **one gold button** takes him straight into the game for that lesson's skill. It follows the one-door rule: the game also lives in the Game Pavilion, but it is the same game, not a second copy.
- The game takes its questions from that skill's bank, so it never teaches anything new. It only drills what the lesson taught.
- **The game keeps a record for his teacher:** how many he answered, how many were right, and how fast. For GAME skills, the game also counts toward mastery (section 8).
- **Money:** the server pays per right answer, plus streak and "beat your best" bonuses. It never takes money away for a wrong answer, and hints stay free (existing money rules, `src/Money.js`). The server sets every amount. The rate and the daily cap are in section 8 (today's $1.00 per answer would pay $200 for 200 answers, so games get their own rate).

---

## 3. The sort, unit by unit (codes as on `docs/lesson-redesign/BOARD.md`)

How much of his practice time each unit should spend in games:
- **GAME** = 70% or more
- **BOTH** = about half
- **LESSON** = 20% or less, used only for review

### Math
| Unit | Sort | The game does | The lesson keeps |
|---|---|---|---|
| MATH.OPS (add, subtract, times, divide) | **GAME** | Fact Sprint: 150-250 facts in 8 min; times tables; number bonds; mental math | what the operation means, strategies, word problems |
| MATH.PV (place value) | **GAME** | Build It (3D): build numbers from blocks, trade 10 ones for a ten, round on a number line | why a place is worth 10 times more |
| MATH.NUM (number sense, integers) | **GAME** | Number-line Flyer: place, compare, order, negatives | rules for negatives (Grade 6-8) |
| MATH.MEAS (time, money, length) | **GAME** | clocks, coins and change, measure with a ruler, convert units | elapsed-time and multi-step problems |
| MATH.FRAC | **BOTH** | Build It (3D): cut and stack fractions, find equal fractions, compare, place on a number line | what a fraction is, adding and multiplying fractions |
| MATH.GEO | **BOTH** | 3D Shape Lab: name, build, unfold, area and volume, angles | proofs and reasons (Grades 6-8) |
| MATH.STAT | **BOTH** | read the graph fast: tap the bar, find the most and least | making and explaining a graph |
| MATH.ALG / MATH.FUNC | **LESSON** | a small balance-scale game for solving one-step equations | expressions, patterns, functions, explaining |

### Reading and language
| Unit | Sort | The game does | The lesson keeps |
|---|---|---|---|
| READ.PA (hearing sounds) | **GAME** | Sound Runner: hear it, tap the sound; blend, split, rhyme | (K-1 games already work this way) |
| READ.PHON (phonics) | **GAME** | Sound Runner: read the word fast, sort by sound pattern, prefixes and suffixes | each new sound rule, taught once |
| READ.FLU (fluency) | **BOTH** | sight words and phrases in a quick flash; read-along speed race against his own best | reading a whole passage aloud with expression |
| READ.VOC (vocabulary) | **GAME** | Word Match: word to meaning or picture; roots; synonyms and antonyms | using a word in his own sentence; context clues |
| LANG.MECH (capitals, punctuation) | **GAME** | Fix-It Detective: find and fix the mistake, 60+ sentences | the rule, taught once |
| LANG.USE (usage) | **GAME** | Fix-It Detective / Sort It: their/there, verb tense, pronouns | the rule, taught once |
| LANG.GRAM (grammar) | **BOTH** | Sort It: noun, verb or describing word, sentence parts | how grammar changes meaning |
| LANG.SENT (sentences) | **BOTH** | Fix-It: fragment or full sentence; join two sentences | building good sentences of his own |
| READ.COMP, READ.LIT, READ.LV (understanding what he reads) | **LESSON** | at most a quick review game of story words and characters | real reading and thinking. **Energy goes here.** |
| WRIT.* (all writing) | **LESSON** | none (except a spelling sprint) | writing. **Energy goes here.** |

### Social studies and science
| Unit | Sort | The game does | The lesson keeps |
|---|---|---|---|
| SS.GEO | **GAME** | Map and Globe Flyer (3D): continents, states, directions, compass, Eretz Yisroel | why places matter |
| SS.HIST, SS.JHIST | **BOTH** | Timeline Flyer: put events in order, match person to event | cause and effect, why it happened |
| SS.CIV, SS.ECON | **LESSON** | a small sort game for key words | ideas and reasons |
| SCI.* (sky, land, plants, matter) | **BOTH** | Science Sandbox (3D): orbit the sun, build a landform, grow a plant, heat and cool matter, "what happens if" | the explanation and the vocabulary |

### Kodesh (section 5)
| Unit | Sort | The game does | The lesson or rebbe keeps |
|---|---|---|---|
| LK.KRI (kriyah: letters, nekudos, reading) | **GAME** | Kriyah Trail: letter and nekuda sounds, blend, read words fast, reading-speed race against his own best | each new letter or nekuda, taught once |
| LK.CHU (Chumash) | **BOTH** | Word Match: shorashim, milim, prefixes and suffixes; Sort It: trop; build the pasuk in order | meaning, Rashi, the lesson of the pasuk: **rebbe and lesson** |
| LK.TEF (tefillah) | **BOTH** | order of the tefillos; which tefillah when; word meanings | kavanah: lesson and rebbe |
| LK.HAL (halacha, brachos) | **BOTH** | Bracha Sort: which bracha on which food (great game); what comes first | the reasons, and halacha l'maaseh questions to a rebbe |
| Taryag Quest | **GAME** | mitzvah to number and hand-map, review sprint | the meaning of each mitzvah |
| LK.NAV (Navi) | **BOTH** | Timeline and map of Navi: people, places, order of events | the story and its lessons |
| Mishnah / Gemara words (Middle School) | **BOTH** | Aramaic and key-word sprint; "find the shakla v'taryah step" sort | sevara and the back-and-forth: **rebbe and chavrusa** |
| LK.MID (middos) | **LESSON** | none | real-life stories, talking it through |

**About two thirds of practice time** across the school sorts as GAME or the game half of BOTH. Reading comprehension, writing, explaining and Kodesh meaning stay as lessons, and the lesson builders' energy goes there.

---

## 4. The 8 game engines (build a few engines, not hundreds of games)

Each engine is built once and gets its skills from the banks, so one engine covers many units.

| # | Engine | Look | Answers in 8 min | Covers |
|---|---|---|---|---|
| E1 | **Fact Sprint** | 2D, fast | 150-250 | math facts, sight words, vocab, Hebrew words, mitzvah numbers |
| E2 | **Sound Runner / Kriyah Trail** | 2D | 120-200 | READ.PA, READ.PHON, READ.FLU words, LK.KRI |
| E3 | **Sort It** | 2D | 100-150 | grammar, usage, brachos, trop, prefixes, sound patterns |
| E4 | **Fix-It Detective** | 2D (grows from Mistake Detective) | 60-100 | LANG.MECH, LANG.USE, LANG.SENT, math mistakes |
| E5 | **Build It** | **3D** | 40-80 | place value, fractions, area and volume, shapes |
| E6 | **Map and Timeline Flyer** | **3D** | 40-80 | SS.GEO, SS.HIST, SS.JHIST, LK.NAV, number line |
| E7 | **Science Sandbox** | **3D** | 30-60 | SCI.* |
| E8 | **Chavrusa Duel** | 2D (the Arena we have, `src/Arena.js`) | 10 per duel | any bank, two boys |

**The game core (one shared brain under every engine).** Every engine (E1-E8) uses the same core. A new game is a new world and story on top of it, not a new system.
1. **Start at his gap:** a 2-minute "find my bridge" check on his first play puts him where his gap is, not at the beginning. A Grade 6 boy who is missing x7 starts at x7.
2. **Mostly what he is learning now:** about 70% new, 20% just learned, and 10% review of what he mastered before. Every item he misses comes back 3 and then 8 questions later.
3. **Speed against himself:** his own best, never a race against other boys, and no ticking clock for a boy who is still getting answers wrong. Speed counts only once he is accurate.
4. **Pay only for real learning:** answers well below his level pay nothing after the first round. Answers given too fast to be real (under 0.4 seconds) pay nothing. The $25 daily cap applies.
5. **A gap map for the teacher:** on the staff side, each boy's bridges (mastered, working, stuck) and the class's three most-missed facts, so Teacher Time can teach what the games found.
6. **About 8 minutes per game in a sitting,** then back to his list. Short, daily practice beats one long session.

**Already built that we reuse:**
- K-1 math games (`src/KMathGamesUI.html`): the model for E1 and E5
- the Arena: E8
- the Chumash Lab games (`src/ChumashLab.html`): E1 and E3 for Chumash
- Taryag Quest
- the question banks (Pathfinder, One Bite)

**3D and a story in every game (HoS 2026-12-02).** Every engine is a 3D world with a plot, set in the boys' world (`docs/WORLD.md`, the Mountain Kingdom).
- **The answering stays big, clear and flat on top of the 3D,** so a boy still answers at the speed floor in section 1. The 3D is the world he moves through, not something in the way.
- **Every 3D game has a flat version** for a slow Chromebook and for "reduce motion."

**The story rules:**
1. **The story moves only when he answers.** Each right answer is the action: it lays a stone, lights a lamp, moves the ship. No answer, no story.
2. **The opening is 10 seconds or less, and he can skip it.** No scene longer than 3 seconds between answers.
3. **Each level is a chapter. Mastering a skill is the big ending** (the Summit, `docs/WORLD.md`).
4. **The same cast and the same world** in every game (cast notes: `docs/CORE-GROWTH-LANES.md`). Bright, calm and strong, never dark.
5. **A wrong answer never hurts the story.** The stone wobbles, the fact appears with a picture for 2 seconds (an array or a number line), and that fact comes back soon.

**E1's story: The Sky Bridges (math facts).**
- The trail up the mountain crosses deep valleys, and the bridges are gone. Each fact family is one bridge (+1s, doubles, make 10, x2, x5 ...).
- Every right answer lays a glowing stone, and he walks forward over the valley in real 3D.
- 10 right in a row: an eagle carries him ahead (the streak bonus).
- Beating his best: the bridge glows gold, and his best is marked on it.
- A finished bridge (the fact family mastered) opens the next part of the trail. The trail is his map of all the facts.
- This uses "the Trail up the mountain," which `docs/WORLD.md` still lists as unused.

---

## 5. Kodesh games: where they help and the rules

**Games help most with:**
- kriyah speed and accuracy (the biggest gap and the biggest win)
- shorashim and milim
- prefixes and suffixes
- trop
- which bracha
- the order of tefillos
- Navi people and places
- mitzvah numbers
- Aramaic words

**Kodesh stays with the lesson and the rebbe:** the meaning of a pasuk, Rashi, sevara, halacha l'maaseh, and middos.

**Respect rules for every Kodesh game:**
- Never write the Divine Name. Use ה׳, and אלקים for Elokim. Leave out any pasuk that has a Divine Name, as the Chumash Lab already does.
- Hebrew letters and pesukim are never shot, smashed, stepped on, thrown or dropped "in the garbage." Wrong answers fade softly.
- Nothing silly is done to holy words. The game moves the boy, not the words.
- **The HoS (or a Khaver he sends) reviews every Kodesh game** (HoS 2026-12-02). Put "REVIEW: Kodesh game" in the pull request, with a look link and the full list of its words and pesukim.
- **Kodesh games pay money at the same game rates** (HoS 2026-12-02).

---

## 6. Starting tomorrow: the order of work

Builders run as now: one topic per branch and per pull request, with GitHub's tests as the gate. Each step goes live only after it is seen as a boy at Chromebook and phone size.

**Kriyah and Kodesh reading are a separate lane (HoS 2026-12-02).** The HoS's own team builds the kriyah games independently. This plan's builders do not build E2 for LK.KRI. Any game they make should follow sections 4 and 5 so the games all feel like one world.

| When | Build | Hook up to | Why first |
|---|---|---|---|
| **Day 1 (started 2026-12-02: "Tomorrow is now")** | **E1 The Sky Bridges** (math facts, 3D, with its story), the server's game pay and mastery (section 8), and the "Practice game" button at the end of a lesson | MATH.OPS Grades 2-4 | most boys with gaps; biggest jump from 20 answers to 200 |
| Day 2 | E1 as a bucket line in Independent Study and in his daily work (section 0); the teacher sees answers, accuracy and speed | MATH.OPS Grades 2-8 (fact gaps in the older grades too) | puts it into what he does every day |
| Day 3 | E3 Sort It + E1 for words | READ.VOC, LANG.GRAM, brachos (LK.HAL) | one engine, many units |
| Day 4 | E4 Fix-It Detective | LANG.MECH, LANG.USE | quick to build |
| Day 5 | **First measurement** (section 7) | | keep what works, fix what doesn't |
| Week 2 | E5 Build It (3D), E6 Map and Timeline Flyer (3D) | MATH.PV, MATH.FRAC, MATH.MEAS, SS.GEO, SS.HIST, LK.NAV | spatial skills |
| Week 2 | E2 Sound Runner for English phonics (READ.PA, READ.PHON), working with the kriyah lane so the two feel alike; E8 Duel uses every new bank | READ.*, all | |
| Week 3 | E7 Science Sandbox (3D); Chumash and tefillah games | SCI.*, LK.CHU, LK.TEF | after the HoS has seen the first Kodesh game |

The Round 2 lesson board keeps going in parallel. For GAME units, the lesson builder makes **one strong lesson per skill**, ending in the game, instead of several lessons of practice screens.

---

## 7. How we know it works

For each engine, after one week we compare with the same skill in lessons only:
- **Answers per minute:** must be 5 times or more for E1-E4, 2 times or more for E5-E7.
- **Accuracy and speed:** these must go up over the week.
- **Check-question scores** on that skill: equal or better than before.
- **Does he go back by himself in free play?** This tells us whether it is fun.

If a game fails, it is fixed or taken out. The lesson stays.

**Guardrails for builders (a test will check each one):**
- Every game answer comes from that skill's bank.
- The answers-per-minute floor is met.
- Pictures follow the picture rules.
- Every button comes from the button system.
- The game opens only from its one door.
- The server sets all money.
- The game passes the Chromebook speed check.

---

## 8. The HoS's decisions (2026-12-02: "go with all your suggestions")

1. **Game money:** 10¢ per right answer, $1 for every streak of 10 right, $3 for beating his best, at most **$25 a day** from games.
   - Set only on the server, in `src/Money.js` RULES. Each answer pays once. Nothing is taken away for a wrong answer, and hints are free.
2. **Mastery:** for GAME skills only, a game counts as passing the skill when he is **90% right at the target speed on two different days**. For BOTH and LESSON skills, the lesson check decides.
3. **First pilot:** **math facts**, Grades 2-4 first.
4. **Kodesh games:** the HoS (or a Khaver he sends) reviews them, and they **pay money at the same game rates**. The kriyah lane is the HoS's team (section 6).
5. **3D and a story** in every game (section 4).
6. **Nothing in the curriculum is removed.** The switch is in Independent Study and his daily work (section 0).
