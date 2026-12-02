# Game Plan: strong lessons, then games (draft for the HoS, 2026-12-02; starts 2026-12-03)

**The HoS asked (2026-12-02, his words):** "identify which skills are going to be a game-based skill and which will remain learning ... if the sheets are only going to have the kid review 20 and the game will do 200, and it's the same quality or above, let's definitely invest more energy into making games for those things ... a lesson will begin and it'll be a very strong lesson ... then it'll segue into a game to review ... link the money into the game part ... identify where the games can be helpful in Kodesh."

**One line to check every piece against:** a strong lesson teaches the skill, then a game gives him 5 to 10 times more practice on that same skill, and the practice is just as good or better.

Status: DRAFT. Nothing here is live until the HoS answers the decisions in section 8.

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
- **The game keeps a record for his teacher:** how many he answered, how many were right, and how fast. Whether the game also counts toward mastery is decision 2 in section 8.
- **Money:** the server pays per right answer, plus streak and "beat your best" bonuses. It never takes money away for a wrong answer, and hints stay free (existing money rules, `src/Money.js`). The server sets every amount. The rate and the daily cap are decision 1 in section 8, because 200 answers at today's $1.00 each would pay twice a whole day's $100.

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

**Already built that we reuse:**
- K-1 math games (`src/KMathGamesUI.html`): the model for E1 and E5
- the Arena: E8
- the Chumash Lab games (`src/ChumashLab.html`): E1 and E3 for Chumash
- Taryag Quest
- the question banks (Pathfinder, One Bite)

**3D only where the skill is about space:** E5, E6 and E7. Fact and word games stay 2D: they get more answers per minute and run smoothly on every Chromebook. Every 3D engine has a flat version for a slow Chromebook.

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
- A rebbe reviews each Kodesh game after it goes live, as with every Kodesh lesson.

---

## 6. Starting tomorrow: the order of work

Builders run as now: one topic per branch and per pull request, with GitHub's tests as the gate. Each step goes live only after it is seen as a boy at Chromebook and phone size.

| When | Build | Hook up to | Why first |
|---|---|---|---|
| **Day 1 (Dec 3)** | E1 Fact Sprint + the "Practice game" button at the end of a lesson + the server's game pay (once the HoS sets the rate) | MATH.OPS Grades 2-4 | most boys with gaps; biggest jump from 20 answers to 200 |
| Day 2 | E2 Sound Runner / Kriyah Trail | READ.PHON Grades 2-3, then LK.KRI | reading is the base of everything |
| Day 3 | E3 Sort It + E1 for words | READ.VOC, LANG.GRAM, brachos (LK.HAL) | one engine, many units |
| Day 4 | E4 Fix-It Detective | LANG.MECH, LANG.USE | quick to build |
| Day 5 | **First measurement** (section 7) | | keep what works, fix what doesn't |
| Week 2 | E5 Build It (3D), E6 Map and Timeline Flyer (3D) | MATH.PV, MATH.FRAC, SS.GEO, SS.HIST, LK.NAV | the 3D showpieces |
| Week 2 | E8 Duel uses every new bank | all | boys challenge each other |
| Week 3 | E7 Science Sandbox (3D); Chumash and tefillah games | SCI.*, LK.CHU, LK.TEF | after a rebbe has seen the first Kodesh game |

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

## 8. Decisions only the HoS can make

1. **Game money:** how much per right answer and per streak, and the daily cap from games.
   - Suggestion: 10¢ per right answer, $1 per streak of 10, $3 for beating his best, capped at $25 a day from games.
2. **Mastery:** does a game count toward passing a skill?
   - Suggestion: yes, for GAME skills only, when he is 90% right at a target speed two days in a row. For BOTH and LESSON skills, the lesson check decides.
3. **First pilot:** math facts Grades 2-4 (suggested), or kriyah first?
4. **Kodesh games:** which rebbe reviews them, and may Kodesh games pay money?
   - The Chumash Lab pays nothing today.
