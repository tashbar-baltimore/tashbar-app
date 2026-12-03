# G-E1W: The Word Tower (design; master prompt 2.0, gate 1, second pass 2026-12-03)

The skill IS the mechanic: every lock in the Tower opens only with the right word, and each room asks for the word in a new way (a new thing to DO), one room per rung of the ladder.

## 2.0: what a game truly helps here (Part 1, items 1 and 4; `docs/GAME-PLAN.md` section 3)
- **Kept, because section 3 sorts them GAME:** READ.PHON (phonics and word parts) and READ.VOC (word to meaning, sorting words, roots, synonyms and antonyms, expressions and comparisons). READ.FLU (snap words) is BOTH: the game gives the quick recognition, the lesson gives the passages.
- **Dropped in this pass: the context-clue doors V1, V2 (READ.VOC.L04.01 Clue Hunter) and V3 (READ.VOC.L08.02 Context Master).** Section 3, row READ.VOC, keeps "context clues" in the LESSON, and their check questions use whole passages and reference tools; one sentence on a lock does not reach that finish line. Their 72 locks leave the game; a boy saved on V1-V3 moves to the next door on his ladder (the server maps an old door id to the nearest kept one). HOS QUESTION in the pull request: "Context clues stay a lesson (GAME-PLAN section 3). Keep them out of the Word Tower, or make them a door?"

## 2.0: the rungs in the ladder's order (`src/Placement.js`), one room each
| # | Rung (skill id) | Lesson | Doors | Room | Masters? |
|---|---|---|---|---|---|
| 1 | READ.PHON.L02.04 | Ending Smart | L1 Endings -s, -ed, -ing | 1 The Gate Hall | yes |
| 2 | READ.FLU.L02.01 | Snap Words 2 | T1, T2 Snap words | 2 The Snap Stair | no (BOTH: evidence) |
| 3 | READ.VOC.L02.01 | Word Sort | W1 Sort it, W2 Which does not belong | 3 The Sorting Hall | yes |
| 4 | READ.PHON.L03.03 | Tricky Spellings | L2 Silent letters, soft c and g | 4 The Scribe's Room | yes |
| 5 | READ.VOC.L03.01 | Prefix Start | P1 un- and re- | 5 The Workshop | yes |
| 6 | READ.PHON.L04.01 | Word Parts | P2 prefixes, P3 suffixes | 5 The Workshop | yes |
| 7 | READ.VOC.L04.03 | Literal or Not | N1 Real or a saying, N2 What the saying means | 6 The Saying Room | yes |
| 8 | READ.VOC.L05.01 | Same and Opposite | S1, S2, S3 | 7 The Hall of Mirrors | yes |
| 9 | READ.VOC.L06.01 | Root Power | R1, R2, R3 | 8 The Clock Room | yes |
| 10 | READ.VOC.L06.02 | Figure It Out | F1 Like or is, F2 What it tells you | 9 The Lantern Room | yes |

Each door uses only its own rung and the rungs before it (no later rung, not even as a wrong key). The chapter test mixes only its room's doors. `tests/lib/gametower.js` checks the order against `src/Placement.js`.

**Rungs in between with no door here, and why:**
- **Passages and text, LESSON or BOTH-on-the-lesson-side in section 3:** every READ.COMP and READ.LIT rung; READ.FLU.L02.02, L03.01, L04.01, L04.02, L05.01 (reading whole passages aloud, at a rate, over days).
- **Context clues and the dictionary, LESSON:** READ.VOC.L04.01 Clue Hunter, READ.VOC.L04.02 Dictionary Detective (a real dictionary or glossary), READ.VOC.L08.02 Context Master (see above).
- **Vowel sounds:** READ.LV.L03.01, READ.LV.L03.02 are READ.LV, which section 3 sorts LESSON; no game takes them. READ.PHON.L03.02 Bossy R and READ.PHON.L03.01 Syllable Splitter are sound patterns: they belong to board row G-E2 (Snowline, plan #2, "sounds, blends, reading words fast"), whose kind of play is hearing a sound and carving through its letters. Snowline is still OPEN; its starter in `docs/games/STATUS.md` names READ.PHON. The Word Tower stays a meaning-and-spelling game.

## 2.0: each room's new thing to DO (Part 1, item 9)
| Room | The move (what his hands and head do) | Lock kind (op) |
|---|---|---|
| 1 The Gate Hall | **Snap on the ending.** The key's blade is a word (jump); the sentence's time or number word is lit (Yesterday, Now, two). He picks the tip: -s, -ed or -ing, and it snaps onto the blade. Only words that need no spelling change (no hop, hope, happy). | `end` |
| 2 The Snap Stair | **Catch it in a flash.** The snap word glows in the keyhole for 1.2 seconds, then goes dark; the ring holds it and two look-alikes (was, saw, as). Every fourth lock is a spelling lock: the word is spoken and he picks the one key spelled right (said, sed, siad). | `flash`, `spell` |
| 3 The Sorting Hall | **Send it down the right chute.** A word drops from above; the keys are the three chute signs (Foods, Animals, Clothes). Every third lock shows three words and he names their group. W2: four words on the ring, he pulls off the one that does not belong. | `sort`, `name`, `odd` |
| 4 The Scribe's Room | **Cut the missing tile.** Reb Shimon says the word and its meaning shows under the lock (knot: a tie in a rope); the key shows _ot; the keys are tiles (kn, n, gn). | `tile` |
| 5 The Workshop | **Join the split key** (as now: the meaning and one half, he picks the other half), and every third lock turned around: the whole word is on the lock (unkind), he picks its meaning (not kind). | `part`, `pmean` |
| 6 The Saying Room | **Pull the lever: real or a saying?** Two big levers only. If it is a saying, the second lock asks what it really means (N2). | `lit`, `say` |
| 7 The Hall of Mirrors | **Read the sign: twin or mirror**, as now; S3 adds pair locks: the keys are pairs (hot / cold, big / large) and he picks the pair of opposites, or of twins. | `twin`, `pair` |
| 8 The Clock Room | **Set the gear:** the root's meaning, or the word that holds a root (as now). | `root`, `rootw` |
| 9 The Lantern Room | **Light the lantern's two lenses:** a comparison is on the lock; he picks the two things being compared (thoughts / bees), then, on the next lock, what it tells about them; every third lock asks "like / as, or is?" (simile or metaphor). | `pairf`, `fmean`, `fkind` |

## 2.0: every item kind and how its answer is checked
Every lock is an array of strings on the server (`GT_BANK` in `src/GameTower.js`). The level's op says which place holds the right key (`AT`); the page sends the key he tapped; `answer()` on the server compares it with that place. The page never holds the right key apart from the item it is shown, and money and mastery come only from the server (`src/GameCore.js`).
| op | Item | Right key at | Checked by the tests (`tests/lib/gametower.js`) |
|---|---|---|---|
| `end` | [sentence with base_, base, RIGHT ending, wrong, wrong] | 2 | the 3 endings are -s, -ed, -ing; base + ending fills the sentence; no base needs a spelling change |
| `flash` | [word, RIGHT (= word), look-alike, look-alike] | 1 | keys differ; the right key equals the flashed word |
| `spell` | [spoken word, RIGHT spelling, misspelling, misspelling, tip] | 1 | misspellings are not real words (a short list kept in the test) |
| `sort` | [word, RIGHT group, group, group] | 1 | the word is in the right group's list in the bank, not in the others |
| `name` | [w1 w2 w3, RIGHT group, group, group] | 1 | all three words are in the right group's list |
| `odd` | [group, w1, w2, w3, RIGHT odd word] | 4 | the three are in the group, the odd one is not |
| `tile` | [spoken word, word with _, meaning, RIGHT tile, wrong, wrong, tip] | 3 | the gap filled with the right tile is the spoken word; every wrong tile makes a different string |
| `part` | [meaning, base, RIGHT part, wrong, wrong, side] | 2 | parts are from this door's rung and earlier (P1: only un-, re-) |
| `pmean` | [word, RIGHT meaning, wrong, wrong] | 1 | the meaning uses the part's own meaning |
| `lit` | [sentence, RIGHT (Real or Saying), the other] | 1 | two keys only, the pair is always the same two |
| `say` | [sentence with *saying*, RIGHT meaning, wrong, wrong, tip] | 1 | every saying here is also a `lit` Saying |
| `twin` | [word, same or opp, RIGHT, wrong x3] | 2 | as now |
| `pair` | [same or opp, RIGHT pair, wrong pair, wrong pair] | 1 | the right pair is in the twin bank with that sign |
| `root` | [word, root, RIGHT meaning, wrong x3] | 2 | as now |
| `rootw` | [meaning, RIGHT word, wrong x3, root] | 1 | as now (built from R1 and R2, traps filtered) |
| `pairf` | [sentence, RIGHT pair, wrong pair, wrong pair] | 1 | both words of the right pair are in the sentence |
| `fmean` | [sentence, RIGHT meaning, wrong, wrong, tip] | 1 | hand-checked; the reviewer checks every one |
| `fkind` | [sentence, RIGHT (Simile or Metaphor), the other] | 1 | Simile exactly when the sentence has " like " or " as ... as " |

Counts (400, not 40): L1 24, T1 24, T2 24, W1 28, W2 24, L2 28 (rebuilt as tiles), P1-P3 72 (with meaning locks), N1 28, N2 24, S1-S3 76, R1-R3 76, F1 28, F2 24: **about 500 locks**, so a boy who plays every day for two weeks still meets new ones, and each fact comes back in a new room's move (a root in R1, again in R3; a saying in N1, then its meaning in N2).

## 2.0: the same finish line as the lesson (Part 1, item 5)
Each rung's check questions (from `packs/ReadMore.html`, `packs/HowToDo3.html`, `packs/KindsMore.html`) and the locks that reach them:
| Rung | Check-question kinds (example) | Locks | What the game does not reach, honestly |
|---|---|---|---|
| READ.PHON.L02.04 | fill the blank (Now Ben is ___ the goat: feeding); the word for a picture (two goats: goats) | `end` | the picture item (the sentence "two goat_" does it in words) |
| READ.FLU.L02.01 | fill the blank with the snap word; the right spelling of a snap word | `flash`, `spell` | the blank in a sentence: the miss card shows the word in its sentence |
| READ.VOC.L02.01 | which word goes with the group; which does not belong; name the group; sort into bins | `sort`, `name`, `odd` | none |
| READ.PHON.L03.03 | build the word from tiles (f, a, c, e: face; kn, o, t: knot); a short reading question | `tile` | building every tile: he cuts the tricky one only. The reading question is comprehension: lesson. |
| READ.VOC.L03.01 | the word for a meaning (not kind: unkind); what a word means (retie: tie again) | `part`, `pmean` | none |
| READ.PHON.L04.01 | what a word with a part means (disagree, useless) | `part`, `pmean` | none |
| READ.VOC.L04.03 | literal or an expression (sort); what the expression means; the same in a short story | `lit`, `say` | the story version: the lock has one or two sentences, not a story |
| READ.VOC.L05.01 | same as / opposite of; which pair are antonyms | `twin`, `pair` | none |
| READ.VOC.L06.01 | the root's meaning in a word; which root means X | `root`, `rootw` | none |
| READ.VOC.L06.02 | which sentence is a simile; simile or metaphor; what the comparison tells you | `fkind`, `pairf`, `fmean` | "which of these sentences is a simile" (three sentences as keys is too long for a key): `fkind` asks it one sentence at a time |

## 2.0: one run, and the scenes it moves through (Part 1, item 9; kit director)
A run is one door: **36 locks, about 3 minutes, through 7 scenes of about 30 seconds (6 locks each)**. The scene changes while the next lock is spoken, so a lock is always on screen or in his ears (B1). The first six scenes come in a new order every run (the kit's director); the room's vault door is always last:
1. **the spiral stair**: lamps on the wall light one by one with each lock;
2. **the key forge**: each right key glows red, then cools on the anvil;
3. **the room's own place** (the chute wall in the Sorting Hall, the lever wall in the Saying Room, the mirror arch, the gear wall, the lantern gallery, and so on);
4. **the rope bridge between two turrets**: each lock lays a plank; the Golden City below;
5. **the bell loft**: every third key rings a bell in a rising scale;
6. **the map table**: the Tower's plan fills in, room by room;
7. **the room's vault door** (the finale): the last 6 locks are its 6 bolts; at 36 the door swings open on the room waking up.
Scenes per run: 7. At least 8 different scenes in the game: the 6 shared ones, 9 rooms' own places and 9 vault doors.

## 2.0: one run, second by second (B1, B5)
- **0.0 s** the stair scene slides in; Reb Shimon reads lock 1 ("Which ending fits? Yesterday he jump_ over the log."). The lock's words are on the card while he speaks.
- **3.0 s** the keys arrive (B5: at least 3 seconds of voice first). A long lock (the Saying Room, the Lantern Room) shows its sentence at 0.0 s too; the keys still come at 3.0 s and the voice may finish after.
- **~4.5 s** he taps. Within 100 ms the key flies in and turns (0.4 s, a click, sparks). **At 4.6 s, while the key is still turning, the next lock's card slides up and its voice starts:** the feedback and the next question share the same 0.6 seconds, so there is never a gap. Its keys arrive at 7.6 s.
- **A miss:** the key jiggles and slides back; the right key turns with the WHY on the card, read aloud (about 2.5 s); then the next lock starts. That lock comes back 3 and 8 locks later (the core).
- **Every 3 locks (about 13 s):** something new happens in the scene (a lamp row lights, a plank lands, a bell rings, a room on the map table fills in), so something new is never more than 15 seconds away.
- **Every 6 locks (about 28 s):** the scene changes, and Reb Shimon has at most one short line (under 3 s) while the next lock is already on screen.
- **At 36 locks:** the vault door swings open (3 s, skippable); the end card: stars, the server's money, the room's goal, "Next time: ...".

**Answers per minute, recounted with the voice:** a lock takes 3.0 s of voice before the keys plus his thinking. A sure boy answers about 1.2 s after the keys: 4.2 s a lock, **14 a minute**. An average Grade 5 boy, 2 s: 5 s a lock, **12 a minute**. A struggling boy, 3 s and one miss in five (+2.5 s): about 6.5 s, **9 a minute**, and the core then gives him easier locks. The Saying and Lantern rooms run about 1 a minute slower (longer sentences to look back at).

## 2.0: what is still open
- Gate 2, the 30-second sample: waits for G-KIT's look and director.
- B4: the lit word on a sentence card must be 48 px (#1313, item 4).
- Building every tile of a tricky word (not only the tricky one) would need a core input that takes several taps for one item; not asked for now.

# The design as built (Games Sprint 1.3; the 2.0 sections above replace its rooms, its round and its skills table)

**Board row:** G-E1W (word game on the fast core: vocabulary meanings, roots and affixes, synonyms and antonyms, sight words, spelling patterns). Its island in My Kingdom is already named: **The Word Tower** (`GK_REGIONS` in `src/GameKingdom.js`).
**One line (the mechanic):** every lock in the Word Tower opens only with the right word: he reads the lock, picks the one key that fits, and the key slides in and turns; so a door opens exactly as far as he knows his words.

## Skills (ids) and what the game may master
| Chapter (room) | What he does | Skill id | Masters? |
|---|---|---|---|
| 1 The Gate Hall | snap words: pick the sight word that fits the sentence, from look-alikes (was / saw, there / three) | READ.FLU.L02.01 | no (FLU is BOTH: evidence only) |
| 2 The Scribe's Room | spelling patterns: pick the right spelling of the missing word (silent letters, soft c and g, doubling, drop the e) | READ.PHON.L03.03 | no (reading a spelling and choosing it are not the same: evidence only) |
| 3 The Workshop | word parts: build the key from two halves (un-, re-, pre-, dis-, mis-, non-; -ful, -less, -er, -able, -ness, -ly) | READ.VOC.L03.01 (un-, re-), READ.PHON.L04.01 (all parts) | yes (VOC and PHON are GAME units) |
| 4 The Reading Room | clue words: a word in a short sentence, pick what it means (Grades 3-4, 5-6, 7-8 words) | READ.VOC.L04.01 | yes |
| 5 The Hall of Mirrors | twin locks (same meaning) and mirror locks (opposite) | READ.VOC.L05.01 | yes |
| 6 The Clock Room | Greek and Latin roots: what the root means, and which word has it | READ.VOC.L06.01 | yes |

The chapters follow the skill ladder from Grade 2 up, so placement ("find my door") stops a Grade 3 boy in the Scribe's Room and lets a strong Grade 7 boy climb to the Clock Room.

## How it differs from every live game
- **Kind of play:** a lock-and-key puzzle (an escape room he solves), not building a path (The Sky Bridges) or steering through gates (The Harbour Pilot). Nothing walks, flies or drives: the KEY moves, and the lock answers.
- **Setting:** indoors, a tall old library tower full of clockwork: a stone gate hall, a scribe's room of desks and inkwells, a workshop of gears, a reading room of shelves and lamps, a hall of mirrors, the great clock room. Not a field, a mountain, a desert or a harbour.
- **Story shape:** a building to wake up, room by room (each room he opens comes back to life: lamps, gears, the clock), not a climb or a delivery.
- **Goal:** a round opens one door (20 locks); a chapter opens a room; the whole game starts the great clock of the Tower again.
- **It changes what he DOES every chapter:** each room has a new kind of key (see below), not the same tap with other words.

## The story
The Word Tower kept the words of the Kingdom. One night its great clock stopped, and every door in the Tower locked itself. **Reb Shimon, the old Keeper** (the shared `game-guide` stand-in) still has a ring of keys, but only a sharp reader can tell which key fits which lock. The boy (the shared `game-boy` stand-in) is his new apprentice. Each room he opens wakes up (lamps light, gears turn); at the top, the great clock chimes again. Reb Shimon's chapter moment: 2 lines, under 15 seconds, read aloud, on the map screen, once per room.

## The chapters, each with a new kind of key and its goal
| Room | The new kind of key (what he does) | Round goal |
|---|---|---|
| 1 The Gate Hall | **Plain keys:** the lock shows a sentence with a gap; 3 keys hang on the ring, look-alike words. Learn the rules: one key turns one lock, 20 locks open the door. | Open the gate: 20 locks. |
| 2 The Scribe's Room | **Letter keys:** the key's teeth are its letters; the 3 keys are spelled almost the same, and only one is cut right. He must read every letter. | 5 straight keys in a row lights the scribe's lamp. |
| 3 The Workshop | **Split keys:** the lock shows what the word means and one half of the key (happy); he picks the other half (un-) and the key snaps together before it turns. | Build 8 keys in a row: the big gear turns. |
| 4 The Reading Room | **Clue keys:** a sentence with one word lit; 4 keys now (a bigger ring); he picks what the word means, using the clue words. | Light every lamp: no lock left dark (every miss fixed later in the round). |
| 5 The Hall of Mirrors | **Twin and mirror locks:** each lock says TWIN (same meaning) or MIRROR (opposite), and the ring holds both kinds of trap (the opposite on a twin lock, the same on a mirror lock). He must read the sign every time. | 10 in a row: every mirror shines. |
| 6 The Clock Room | **Root keys:** a word with its root lit (telescope, *tele*); he picks what the root means, or which word has a root of a given meaning. Each root he gets right sets a gear in the great clock. | Set every gear: the clock ticks. |

The chapter test (the core's boss round) mixes every lock of its room, at speed. A twist never takes a lock away, never slows him down and never shows a timer.

## One round, second by second
0 s: the room's vault door, its ring of 20 tumbler lights, the goal pill on top. Each lock: the lock's words on the card, the keys as big tiles (tap or press 1-4). A right key: within 100 ms the key flies into the keyhole, turns with a click, the next tumbler lights with sparks, the room glows a little warmer. A miss: the key will not turn (a soft jiggle), slides back; the card shows the right word and WHY (the look-alike letters marked, the two halves joined with their meanings, the clue words underlined, the twin or mirror pair, the root and two more words that have it) for 2 seconds; that lock comes back 3 and 8 locks later. 20 locks: the door swings open on the lit room. End card: stars, the server's money, the room's goal result, "Next time: ...".

## Difficulty
All from the core: placement, the 70/20/10 picker, misses back at 3 and 8, easier locks after two misses close together, push mode (30 locks, faster goal). Within the game: harder chapters have longer prompts but the same 3-4 big keys; the distractors are built to catch the real mistake (the look-alike, the opposite on a twin lock, the wrong prefix that is still a real prefix).

## Progress he can see
- **The Tower** at the top of his map: six floors, opened rooms lit warm, the room he is on glowing, the great clock at the top that starts when every chapter test is passed.
- **The Keeper's ring:** one key on his ring for every level he masters (by the server's two-day rule), shown on the map.
- **Next time:** every visit ends naming the next door.

## Feel
Keys fly with weight and a satisfying turn-and-click; tumbler lights snap on with sparks; on a streak the gears in the background spin faster; the door swings open on warm light at 20; the room wakes up (lamps, gears). Sounds from the kit (`TLK.sfx`).

## Flat version and Chromebooks
One 2D canvas drawn in code (no download). The flat version (reduce motion, or slow frames) draws the door face-on with the tumbler ring and no flying key. The 3D look is a perspective vault door with depth, light from the upper right and a room behind it.

## Answers per minute
Snap and spelling words: 15-20 a minute; clue sentences and roots: 12-15 a minute (Grade 5 average). Floor 12.

## Core change (its own pull request)
The core today draws only a number pad and says "bridge" and "stone". Its own small pull request adds: `input: 'choices'` with `choices(item)` (2-4 big key tiles, keys 1-4), a game's own words (`words: { level: 'door', unit: 'lock', ... }`, defaults unchanged for The Sky Bridges), long prompts that wrap, and `missSay(item)`.
