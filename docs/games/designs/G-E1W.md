# G-E1W: The Word Tower (design; master prompt 2.0, gate 1, fourth pass 2026-12-03)

_Gate 1: PASSED on 2026-12-03 (fresh reviewer, fourth pass, commit 6ce559fe)._

The skill IS the mechanic: every lock in the Tower opens only with the right word, and each room asks for the word in a new way (a new thing to DO), one room per rung of the ladder.

## 2.0: what a game truly helps here (Part 1, items 1 and 4; `docs/GAME-PLAN.md` section 3)
- **Kept, because section 3 sorts them GAME:** READ.PHON (phonics and word parts) and READ.VOC (word to meaning, sorting words, roots, synonyms and antonyms, expressions and comparisons). READ.FLU (snap words) is BOTH: the game gives the quick recognition, the lesson gives the passages.
- **Dropped in this pass: the context-clue doors V1, V2 (READ.VOC.L04.01 Clue Hunter) and V3 (READ.VOC.L08.02 Context Master).** Section 3, row READ.VOC, keeps "context clues" in the LESSON, and their check questions use whole passages and reference tools; one sentence on a lock does not reach that finish line. Their 72 locks leave the game; a boy saved on V1-V3 simply goes on from the first door he has not finished (the core works out his door from the doors he has finished, so an old door id needs no mapping). HOS QUESTION in the pull request: "Context clues stay a lesson (GAME-PLAN section 3). Keep them out of the Word Tower, or make them a door?"

## 2.0: the rungs in the ladder's order (`src/Placement.js`), one room each
| # | Rung (skill id) | Lesson | Doors | Room | Masters? |
|---|---|---|---|---|---|
| 1 | READ.PHON.L02.04 | Ending Smart | L1 Endings -s, -ed, -ing | 1 The Gate Hall | yes |
| 2 | READ.FLU.L02.01 | Snap Words 2 | T1, T2 Snap words | 2 The Snap Stair | no (BOTH: evidence; the lesson masters the rung) |
| 3 | READ.VOC.L02.01 | Word Sort | W1 Name the group, W2 Which does not belong | 3 The Sorting Hall | yes |
| 4 | READ.PHON.L03.03 | Tricky Spellings | L2 Silent letters, soft c and g | 4 The Scribe's Room | yes |
| 5 | READ.VOC.L03.01 | Prefix Start | P1 un- and re- | 5 The Workshop | yes |
| 6 | READ.PHON.L04.01 | Word Parts | P2 prefixes, P3 suffixes | 5 The Workshop | yes |
| 7 | READ.VOC.L04.03 | Literal or Not | N1 Which one is a saying, N2 What the saying means | 6 The Saying Room | yes |
| 8 | READ.VOC.L05.01 | Same and Opposite | S1, S2, S3 | 7 The Hall of Mirrors | yes |
| 9 | READ.VOC.L06.01 | Root Power | R1, R2, R3 | 8 The Clock Room | yes |
| 10 | READ.VOC.L06.02 | Figure It Out | F1 Like or is, F2 What it tells you | 9 The Lantern Room | yes |

**How a door opens:** as in every core game, a door opens when he has a strong day on the door before it (`built`, `src/GameCore.js`) or placement put him past it; mastery is separate. So T1-T2 open the Sorting Hall by a strong day, though only the Snap Words lesson masters READ.FLU.L02.01.

Each door uses only its own rung and the rungs before it (no later rung, not even as a wrong key). The chapter test mixes only its room's doors. `tests/lib/gametower.js` checks the order against `src/Placement.js`.

**Rungs in between with no door here, and why:**
- **Passages and text, LESSON or BOTH-on-the-lesson-side in section 3:** every READ.COMP and READ.LIT rung; READ.FLU.L02.02, L03.01, L04.01, L04.02, L05.01 (reading whole passages aloud, at a rate, over days).
- **Dictionary and glossary, LESSON:** READ.VOC.L04.02 Dictionary Detective. Its check questions (`packs/ReadMore.html`, `packs/KindsMore.html`) are mostly reading a real dictionary entry or glossary and picking the numbered meaning that fits a sentence, plus a context-clue item; only two are guide words. A guide-words door would reach a small part of the rung, so it stays a lesson.
- **Context clues, LESSON** (section 3, row READ.VOC): READ.VOC.L04.01 Clue Hunter and READ.VOC.L08.02 Context Master (see above). 
- **Vowel sounds:** READ.LV.L03.01, READ.LV.L03.02 are READ.LV, which section 3 sorts LESSON; no game takes them. READ.PHON.L03.02 Bossy R and READ.PHON.L03.01 Syllable Splitter are sound patterns: they belong to board row G-E2 (Snowline, plan #2, "sounds, blends, reading words fast"), whose kind of play is hearing a sound and carving through its letters. Snowline is still OPEN; its starter in `docs/games/STATUS.md` names READ.PHON. The Word Tower stays a meaning-and-spelling game.

## 3.1: THE HANDOFF (each rung's lesson hands off to its door)
How it works for every rung (row C-FLOW, live: `src/OneBite.html` halfSetup, `src/GameCoreUI.html` open with `from: 'lesson'`): after the lesson's Show me with 2 or more of 3 right, The Word Tower opens by itself. There is no story, no Tower map and no placement: the server opens the rung's door if he has not reached it (`gcFromLesson`), and the round starts on that door. Closing the game lands on the lesson's Done screen.
What he sees in the first 5 seconds, every rung: the rung's room, its door shut, 20 dark studs, his key ring with 3 keys. Reb Shimon says the room's one-line ask. The first lock is the lesson's own skill, at the lesson's easiest level.
| Rung | Lesson | First 5 seconds: scene and first items |
|---|---|---|
| READ.PHON.L02.04 | Ending Smart | The Gate Hall (3D brass vault door). Door L1. "Yesterday, Dovi dust__ the shelf." Keys -s, -ed, -ing. |
| READ.FLU.L02.01 | Snap Words 2 | The Snap Stair. Door T1. "Look fast!" A snap word glows in the keyhole for 1.2 s. Keys: it and two look-alikes. |
| READ.VOC.L02.01 | Word Sort | The Sorting Hall. Door W1, then W2. Three words on one ring; he hangs on the ring's label. |
| READ.PHON.L03.03 | Tricky Spellings | The Scribe's Room. Door L2. Reb Shimon says the word, and its meaning shows. He cuts the missing tile (kn, n, gn). |
| READ.VOC.L03.01 | Prefix Start | The Workshop. Door P1. A meaning and one half (happy); he picks un- or re-. |
| READ.PHON.L04.01 | Word Parts | The Workshop. Door P2, then P3. The same split key, with prefixes and then suffixes. |
| READ.VOC.L04.03 | Literal or Not | The Saying Room. Door N1. Three phrases on the ring; he picks the saying. |
| READ.VOC.L05.01 | Same and Opposite | The Hall of Mirrors. Door S1. A TWIN or MIRROR sign; he picks what the mirror shows. |
| READ.VOC.L06.01 | Root Power | The Clock Room. Door R1. A word with its root lit; he sets the root's meaning gear. |
| READ.VOC.L06.02 | Figure It Out | The Lantern Room. Door F1. A comparison; he lights the two things being compared. |
The check: `tests/lib/gametower.js` checks that `TLGAME.gameFor` names the tower for every rung above. The core's handoff test covers `from: 'lesson'` (row C-FLOW).

## 3.1: THE BROCCOLI TEST (D1), passed
Take the skill out and nothing is left. The key's blade is only half a word, and the lock turns only when his choice makes the right word in that sentence. The ending, the tile, the half, the mirror word and the root gear ARE the key teeth, so the answer is the move: a trivia question cannot be cut into a key. The three loops (D6): the turn of one key (a second); a door of 20 studs that light one by one (a round); and the Tower's rooms climbing floor by floor, each with a new kind of key (the chapters). The one real choice in each round (D5): which of 3 keys fits. The decoys are the near-misses a boy really makes (-ed for -s after "and so does"; wint/whent; the literal meaning of a saying), so a wrong key shows him why it jams. The first 20 seconds teach with no words (D4). Each lock lights its clue: the time word, the root, or the mirror's sign. A wrong key jams and shows why, and a right key flies in, turns and lights a stud. By the third lock he knows the rule.

## 3.1: For reviewers
**The mission:** climb the old Word Tower with Reb Shimon. Every door has 20 word-locks, and only the right word turns the key.
**What it teaches:** the word-building and word-meaning rungs of Reading, Grades 2-8, in ladder order. The rungs are endings, snap words, word groups, tricky spellings, prefixes and suffixes, sayings, synonyms and antonyms, Greek and Latin roots, and similes and metaphors (table above).
**Goals.** Start: open his first door (20 locks). Middle: light each room's lamp (a strong day) and reach the next room. End: the Lantern Room at the top of the Tower.
**How to play:** read the sentence on the lock, then tap the key that makes it right. A right key flies in and turns, and a stud lights. A wrong key jams, and the game shows why. "How to do it" is always there.
**How it is each lesson's second half:** after the lesson's Show me (2 of 3 right), the Tower opens straight onto that lesson's door (THE HANDOFF above). Closing it lands on the lesson's Done screen.

## 2.0: each room's new thing to DO (Part 1, items 7 and 9)
Item 7's test (would trivia questions work in this move?): in every room below the answer is MADE from the skill itself (an ending snapped on, a tile cut into a word, two halves joined, a word flipped in a mirror, a root set into a word), so a trivia question would not fit any of them.
| Room | The move (what his hands and head do) | Lock kind (op) |
|---|---|---|
| 1 The Gate Hall | **Snap on the ending.** The key's blade is a word (jump); the sentence's time or number word is lit (Yesterday, Now, two). He picks the tip: -s, -ed or -ing, and it snaps onto the blade. Every third lock is turned around: the finished word (jumping) is on the lock and he pulls off its ending (the word sum). Only words that need no spelling change. | `end`, `endw` |
| 2 The Snap Stair | **Catch it in a flash.** Reb Shimon says "Look fast!"; the snap word glows in the keyhole for 1.2 seconds and goes dark; he says "Which one did you see?" and the ring holds it and two look-alikes (was, saw, as). The snap word itself is never read aloud on a flash lock. About every other lock is a spelling lock (each snap word has one): the only lock here where the word is spoken, and he picks the one key spelled right (said, sed, siad). | `flash`, `spell` |
| 3 The Sorting Hall | **Find the lost key on the ring.** Four words hang on one ring; one does not belong, and he pulls it off (W2). Or three words hang there and he hangs on the ring's label (W1: name the group). Nothing travels to a track or a chute: he reasons about a set, the opposite of The Switch Yard (G-E3), where one car at a time is routed to a track. | `name`, `odd` |
| 4 The Scribe's Room | **Cut the missing tile.** Reb Shimon says the word and its meaning shows under the lock (knot: a tie in a rope); the key shows _ot; the keys are tiles (kn, n, gn), and the right one is cut into the key. | `tile` |
| 5 The Workshop | **Join the split key.** The lock shows a meaning and one half (happy); he picks the other half (un-) and the two halves snap into one word. Every third lock is turned around: the joined word is on the lock (unkind) and he splits it into its meaning (not kind). | `part`, `pmean` |
| 6 The Saying Room | **Find the saying.** Three short phrases hang as keys (keep an eye on him; open the door; eat the soup); he picks the one that does not mean its own words. Then, on the next lock, what that saying really means (N2). | `lit`, `say` |
| 7 The Hall of Mirrors | **Turn the mirror.** The word stands in front of a mirror whose sign says TWIN (shows the same meaning) or MIRROR (shows the opposite); he picks what the mirror shows, and a wrong key shows the trap (the opposite on a twin mirror). S3 adds pair locks: he picks the pair of words that are true twins (or true mirrors). | `twin`, `pair` |
| 8 The Clock Room | **Set the gear into the word.** A word is on the clock face with its root lit (tele in telescope); he sets the root's meaning gear (far), and the word's meaning turns out of the two gears (far + see). R3 the other way: a meaning gear is set, he picks the word that holds that root. | `root`, `rootw` |
| 9 The Lantern Room | **Light the two lenses.** A comparison is on the lock; he picks the two things being compared (thoughts / bees). On other locks, three short phrases hang as keys and he picks the simile (or the metaphor: the sign says which). Then what the comparison tells (F2). | `pairf`, `fkind`, `fmean` |

## 2.0: every item kind and how its answer is checked
Every lock is an array of strings on the server (`GT_BANK` in `src/GameTower.js`). The level's op says which place holds the right key (`AT`); the page sends the key he tapped; `answer()` on the server compares it with that place. The page never holds the right key apart from the item it is shown, and money and mastery come only from the server (`src/GameCore.js`).
| op | Item | Right key at | Checked by the tests (`tests/lib/gametower.js`) |
|---|---|---|---|
| `end` | [sentence with base_, base, RIGHT ending, wrong, wrong] | 2 | the 3 endings are -s, -ed, -ing; base + ending fills the sentence; no base needs a spelling change |
| `endw` | [finished word, base, RIGHT ending, wrong, wrong] | 2 | base + ending equals the finished word |
| `flash` | [word, RIGHT (= word), look-alike, look-alike] | 1 | keys differ; the right key equals the flashed word |
| `spell` | [spoken word, RIGHT spelling, misspelling, misspelling, tip] | 1 | misspellings are not real words (a short list kept in the test) |
| `name` | [w1 w2 w3, RIGHT group, group, group] | 1 | all three words are in the right group's list |
| `odd` | [group, w1, w2, w3, RIGHT odd word] | 4 | the three are in the group, the odd one is not |
| `tile` | [spoken word, word with _, meaning, RIGHT tile, wrong, wrong, tip] | 3 | the gap filled with the right tile is the spoken word; every wrong tile makes a different string |
| `part` | [meaning, base, RIGHT part, wrong, wrong, side] | 2 | parts are from this door's rung and earlier (P1: only un-, re-) |
| `pmean` | [word, RIGHT meaning, wrong, wrong] | 1 | the meaning uses the part's own meaning |
| `lit` | [RIGHT saying phrase, real phrase, real phrase] | 0 | three keys; the saying is on the sayings list, the other two on the real list |
| `say` | [sentence with *saying*, RIGHT meaning, wrong, wrong, tip] | 1 | every saying here is also a `lit` Saying |
| `twin` | [word, same or opp, RIGHT, wrong x3] | 2 | as now |
| `pair` | [same or opp, RIGHT pair, wrong pair, wrong pair] | 1 | the right pair is in the twin bank with that sign |
| `root` | [word, root, RIGHT meaning, wrong x3] | 2 | as now |
| `rootw` | [meaning, RIGHT word, wrong x3, root] | 1 | as now (built from R1 and R2, traps filtered) |
| `pairf` | [sentence, RIGHT pair, wrong pair, wrong pair] | 1 | both words of the right pair are in the sentence |
| `fmean` | [sentence, RIGHT meaning, wrong, wrong, tip] | 1 | hand-checked; the reviewer checks every one |
| `fkind` | [simile or metaphor, RIGHT phrase, phrase, phrase] | 1 | three keys (a simile, a metaphor, a plain phrase); a phrase is a simile exactly when it has " like " or "as ... as" |

**400, not 40, room by room.** A run (below) is 24 locks from the door he is on plus 12 review locks from the doors he has already opened, so a door needs at least 48 locks of its own to keep a run free of repeats (a missed lock coming back at 3 and 8 is the only repeat). Where the words allow, locks are BUILT on the server from word lists, the way R3 is built from R1 and R2 today (each built lock is checked by the test):
| Room | Doors | How the locks are made | Own locks (at least) |
|---|---|---|---|
| 1 Gate Hall | L1 | 40 verbs and 20 nouns with no spelling change, each in 2-3 sentence frames (Yesterday, Now, Every day, two), plus their word sums | 120 |
| 2 Snap Stair | T1, T2 | the snap words of each door (only real snap words flash; their look-alikes are the wrong keys), each also a spelling lock | about 50 each |
| 3 Sorting Hall | W1, W2 | 8 groups of 12 words (foods, animals, clothes, tools, colors, body parts, family, weather): any 3 of a group name it; any 3 plus one from another group make an odd-one-out lock | hundreds; 60 checked by hand |
| 4 Scribe's Room | L2 | 64 tricky words by hand (kn, wr, gn, mb, gh, igh, soft c, soft g, dge, tch), each with its meaning line | 64 |
| 5 Workshop | P1-P3 | base words x the parts of that door's rung, kept only when the joined word is real (a list in the test), plus each one turned around | 60 each |
| 6 Saying Room | N1, N2 | 48 sayings by hand and 60 plain phrases; N1 is any one saying with any two plain phrases | 200+ (N1), 48 (N2) |
| 7 Hall of Mirrors | S1-S3 | the twin bank grown to 100 words with a same and an opposite each; locks built in both directions; pairs from the same bank | 60+ each |
| 8 Clock Room | R1-R3 | 30 roots x 3-4 words each, both directions | 60+ each |
| 9 Lantern Room | F1, F2 | 48 comparisons by hand (24 similes, 24 metaphors), 30 plain phrases; F1 pairs and kinds built from them | 48 (F2), 150+ (F1) |

So a boy who reaches 400 answers in one room meets each lock about 3-6 times, each time in a different scene and often as a different kind of lock (a word as an odd-one-out, then as a group name; a saying found, then explained).

## 2.0: the same finish line as the lesson (Part 1, item 5)
Each rung's check questions (from `packs/ReadMore.html`, `packs/HowToDo3.html`, `packs/KindsMore.html`) and the locks that reach them:
| Rung | Check-question kinds (example) | Locks | What the game does not reach, honestly |
|---|---|---|---|
| READ.PHON.L02.04 | fill the blank (Now Ben is ___ the goat: feeding); the word for a picture (two goats); sort words by their ending; match a word sum (play + ing) to its word | `end`, `endw` | the picture item ("two goat_" does it in words); sorting many words at once (one word at a time here) |
| READ.FLU.L02.01 | fill the blank with the snap word; the right spelling of a snap word | `flash`, `spell` | the blank in a sentence: the miss card shows the word in its sentence |
| READ.VOC.L02.01 | which word goes with the group; which does not belong; name the group; sort into bins | `name`, `odd` | sorting many words into bins at once (that move is The Switch Yard's) |
| READ.PHON.L03.03 | build the word from tiles (f, a, c, e: face; kn, o, t: knot); tap the word that matches the picture (city) | `tile` | building every tile (he cuts the tricky one only); the picture item: NOT reached (the Tower's locks have no pictures; the meaning line under a tile lock is the nearest) |
| READ.VOC.L03.01 | the word for a meaning (not kind: unkind); what a word means (retie: tie again) | `part`, `pmean` | none |
| READ.PHON.L04.01 | what a word with a part means (disagree, useless) | `part`, `pmean` | none |
| READ.VOC.L04.02 (no door) | guide words; read a dictionary entry or glossary and pick the meaning that fits; a context-clue item | none | all of it: the rung stays a lesson (see the skipped rungs) |
| READ.VOC.L04.03 | literal or an expression (sort); what the expression means; the same in a short story | `lit`, `say` | the story version: the lock has one or two sentences, not a story |
| READ.VOC.L05.01 | same as / opposite of; which pair are antonyms | `twin`, `pair` | none |
| READ.VOC.L06.01 | the root's meaning in a word; which root means X | `root`, `rootw` | none |
| READ.VOC.L06.02 | which sentence is a simile; simile or metaphor; what the comparison tells you | `fkind`, `pairf`, `fmean` | "which sentence is a simile" is asked with short phrases, not whole sentences; the meaning of a comparison inside a short story ("his legs were jelly"): NOT reached, one sentence only |

## 2.0: one run, and the scenes it moves through (Part 1, item 9; kit director)
A run is one visit to a door: **36 locks (24 from the door, 12 review from the doors he opened before it; at the very first door, all 36 from it), about 3 minutes, through 7 scenes of about 30 seconds (6 locks each)**. The scene changes while the next lock is spoken, so a lock is always on screen or in his ears (B1).
- **The scene pool:** 8 shared scenes (the spiral stair, where wall lamps light with each lock; the key forge, where each right key glows and cools on the anvil; the rope bridge between two turrets, a plank per lock over the Golden City; the bell loft, every third key rings the next bell of a scale; the map table, where the Tower's plan fills in; the rooftop garden in the wind; the lift in the old well shaft, rising a floor per lock; the book tunnel under the stairs) plus **3 scenes of each room's own** (for example the Saying Room: the lever wall, the speaking gallery, the echo stair; the Hall of Mirrors: the mirror arch, the mirror maze, the sun window; the Clock Room: the gear wall, the pendulum pit, the clock face itself).
- **Each run draws 6 of the room's 11 scenes**, at least 2 of them the room's own, in a new order, then the room's vault door as the 7th (its last 6 locks are its 6 bolts). The director never repeats the last run's set and order, and the locks drawn are new as well, so no two runs are the same.
- **In the whole game:** 8 shared scenes + 27 rooms' own + 9 vault doors.

## 2.0: one run, second by second (B1, B5)
Every lock is short: a sentence on a lock is at most 10 words (the Saying and Lantern rooms included: their longer text sits in the KEYS, short sentences of at most 7 words he reads while the voice reads the lock), so Reb Shimon reads any lock in under 3 seconds.
- **0.0 s** the first scene slides in; Reb Shimon reads lock 1 ("Yesterday he jump_ over the log."). The lock's words are on the card while he speaks.
- **3.0 s** the keys arrive (B5: the voice has started 3 seconds before he must answer).
- **~5 s** he taps (average boy, 2 s after the keys). Within 100 ms the key flies in and turns (0.4 s, a click, sparks). **At 5.1 s, while the key is still turning, the next lock's card slides up and its voice starts:** the feedback and the next question share the same 0.6 seconds, so there is never a gap. Its keys arrive at 8.1 s.
- **A miss:** the key jiggles and slides back; the right key turns with the WHY on the card, read aloud (about 2.5 s); then the next lock starts. That lock comes back 3 and 8 locks later (the core).
- **Every 3 locks (about 15 s):** something new happens in the scene (a lamp row lights, a plank lands, a bell rings, a room on the map fills in).
- **Every 6 locks (about 30 s):** the scene changes, and Reb Shimon has at most one short line (under 3 s) while the next lock is already on screen.
- **At 36 locks:** the vault door swings open (3 s, skippable); the end card: stars, the server's money, the room's goal, "Next time: ...".

**Answers per minute, recounted with the voice (3.0 s before the keys, then his thinking; the Grade 5 average boy for each room):**
| Room | Thinking after the keys | Seconds a lock | Answers a minute |
|---|---|---|---|
| 1 Gate Hall, 2 Snap Stair, 4 Scribe's Room | 1.5 s (one short word) | 4.5 | 13 |
| 3 Sorting Hall, 5 Workshop, 7 Mirrors, 8 Clock Room | 2.0 s | 5.0 | 12 |
| 6 Saying Room, 9 Lantern Room | 2.0 s (the phrases are read during the 3 s of voice; the keys are at most 7 words, checked by the test) | 5.0 | 12 |
A struggling boy (3 s of thinking and one miss in five) gets about 9 a minute; the core then gives him easier locks and shorter keys, and B1's 12 is the average boy's floor. The gate 4 playtest measures each room; a room under 12 for the average boy is fixed before it ships.

**Guessing on 3 keys:** every lock has at least 3 keys (no two-key locks: the Saying Room and the Lantern Room ask "which one of three"), so a guess is right a third of the time, and the core's mastery (90% on a round of at least 12, on two days) cannot be reached by guessing.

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

## 2.0: picture order 1 (2026-12-08): the Gate Hall
Why: four fresh gate 2 reviews scored the 3D Gate Hall's look 2 (taste lines 12, 13, 14, 22, 24). The shapes are built in code and wear painted textures (Look A allows this), but the door face and the view up the stair need real paintings. Both are used **straight-on only** (Art Bible 1.3): the Gate Hall camera looks straight at the door and never turns. Ordered by email from the HoS's image account (PROMPTS, ART line). Checklist on arrival: Art Bible section 4.

| # | File | What and where | Size | Used | Prompt |
|---|---|---|---|---|---|
| 1 | `game-tower-doorface-1` | The face of the round brass vault door in the Gate Hall | 2048 x 2048, transparent outside the circle | straight-on, on the door's front | "A straight-on painting of the face of a round, heavy brass vault door, seen exactly from the front, filling the square. Warm polished brass with soft engraved patterns of interlocking circles and leaves around the edge. A ring of 20 small, empty, round stud sockets evenly spaced about two thirds of the way out from the centre. A plain dark keyhole in the exact centre. Hand-painted storybook look, warm lamplight from the upper left, gentle highlights. Transparent background outside the round door. No words, letters, numbers or symbols anywhere." |
| 2 | `game-tower-stair-1` | What he sees through the open door: the stair up the Tower | 1600 x 1600 | straight-on, behind the open door | "A straight-on painting looking through a round open doorway into a warm, candle-lit stone stair that curves upward inside an old stone tower. Smooth worn steps, small iron lanterns on the walls, golden light spilling down from above, a sense of something wonderful at the top. No people. Hand-painted storybook look, warm colours. No words, letters, numbers or symbols anywhere." |
| 3 | `game-tower-stud-1` | One brass stud, lit and unlit (two pictures side by side) | 512 x 256, transparent | straight-on, in each socket | "Two straight-on paintings of a small round polished brass stud, seen from the front, side by side on a transparent background: on the left dull and unlit, on the right glowing warm gold from within. Hand-painted storybook look. No words, letters, numbers or symbols." |

## 3.1: picture order 2 (2026-12-15): the Gate Hall's keys, arch and wall
Why: gate 2 reviews 5 and 6 still score the look 2. Their named flaws are the code-built shapes: the "paper plaque" keys (taste 14), the low-poly arch blocks and door teeth (taste 12, 22), and the empty plaster wall (taste 13). Ordered by email to the HoS's image account. Until they arrive, the hall keeps its built look (ART NEVER BLOCKS). Picture rules for every item: no people, no words, letters or numbers, and no cross shapes anywhere. That rules out window bars, a "+" in a ring, a 4-spoke wheel, domes, towers and spires.

| # | File | What and where | Size | Used | Prompt |
|---|---|---|---|---|---|
| 4 | `game-tower-key-1` | One big brass key, the key he taps and that flies into the lock | 1024 x 512, transparent | lying sideways, bow on the left | "A straight-on painting of one large, ornate, polished brass key lying sideways on a transparent background: a round decorated bow on the left, a long shaft, simple square teeth at the right end. On the middle of the shaft, a small blank cream enamel plate with a thin brass rim (left empty, a word is added later). Warm lamplight from the upper left. Hand-painted storybook look. No words, letters, numbers or symbols anywhere; no cross shapes." |
| 5 | `game-tower-arch-1` | The carved stone arch round the round door, with a pillar on each side | 2048 x 2048, transparent inside the round opening and outside the stonework | straight-on, behind the door | "A straight-on painting of a grand carved sandstone archway around a perfectly round empty opening that fills the middle of the square, with a pillar of the same stone on each side reaching down to the bottom edge. Large blocks with soft carved edges and a little ivy, warm lamplight from the upper left. The round opening and everything outside the stonework are transparent. Hand-painted storybook look. No people. No words, letters, numbers or symbols; no cross shapes." |
| 6 | `game-tower-hallwall-1` | The back wall of the Gate Hall, behind the door and arch | 2048 x 1152 | straight-on, the whole back wall | "A wide straight-on painting of the warm sandstone back wall of an old tower's entrance hall. In the left-middle area (from about 20% to 55% across), plain stone blocks, because a round door stands there. Toward the right, a tall arched window of small diamond-shaped leaded panes with golden light coming in (diamond lattice only, no straight crossing bars). Soft shadows, a little ivy near the top, a hint of a high vaulted ceiling. Hand-painted storybook look, warm colours. No people. No words, letters, numbers or symbols; no cross shapes." |
| 7 | `game-tower-keyrack-1` | The key board on the wall, where his 3 keys hang | 512 x 1024, transparent | straight-on, on the wall right of the door | "A straight-on painting of a tall carved dark-wood board with three brass hooks, one above the other, hanging on a wall, on a transparent background. Small brass corner caps. Warm lamplight from the upper left. Hand-painted storybook look. No words, letters, numbers or symbols; no cross shapes." |

## 3.1: review 8 changes (2026-12-15)
- THE JAMMED LOCK (fun): at the 10th and 15th lock of a door a wrong key is stuck in the lock with its word ("Stuck in the lock: dusts"); he sees why it does not fit and picks the ending that does. Same right answer and pay; only the scene and plaque change.
- The first 3 locks are calm wins (Yesterday, Right now, Yesterday); more sentence shapes, each fits only one tense; never the same shape twice running; no word back within 8 locks.
- The sentence is a brass plaque above the door (3D hall only); a phone gets three big keys under the door.

## 3.1: picture order 3 (2026-12-15): Reb Shimon and a real lantern
Why: gate 2 review 8 (D5, look): Reb Shimon is never in the hall, and the lanterns are pale boxes with white bulbs. Until these arrive the hall uses the shared 3D guide model (`game-guide`) and the code-built lantern. Ordered by email to the image account.

| # | File | What and where | Size | Used | Prompt |
|---|---|---|---|---|---|
| 8 | `game-tower-keeper-1` | Reb Shimon, the Keeper, standing calm by the door | 768 x 1536, transparent | full figure, three-quarter view facing right | "A warm painted storybook illustration of a kind elderly Jewish man, the keeper of an old tower: a full white beard, a black hat, a long modest dark coat, holding a large brass key ring at his side, standing calmly, full figure, three-quarter view facing right, soft warm light, on a transparent background. No text, no symbols." |
| 9 | `game-tower-keeper-2` | Reb Shimon cheering (a streak, the door opens) | 768 x 1536, transparent | same man, same clothes, one hand raised in joy | "The same kind elderly Jewish man (full white beard, black hat, long modest dark coat, brass key ring), smiling broadly with one hand raised in joy, full figure, three-quarter view facing right, same painted storybook style and light, transparent background. No text, no symbols." |
| 10 | `game-tower-lantern-1` | A brass wall lantern beside the door, its flame lit | 512 x 768, transparent | straight-on, hung on the wall | "A straight-on painting of an old ornate brass wall lantern with clear glass panes and a warm glowing candle flame inside, hanging from a short curved bracket, painted storybook style matching a warm sandstone hall, transparent background. No crosses or cross shapes in the frame or bracket, no text." |

## 3.1: picture order 4 (2026-12-16): three keys of their own, and the hall at evening and night
Why: gate 2 review 12. D7: the three keys look the same and differ only by paper tags. D9: the hall must change in a way a boy sees in one still frame. The plan: day wall for locks 1-9, evening at lock 10, night with the lit door from lock 15. Until these arrive, the hall keeps the one painted key and the day wall. Ordered by email to the image account.

| # | File | What and where | Size | Used | Prompt |
|---|---|---|---|---|---|
| 11 | `game-tower-key-ed` | The -ed key: dark bronze, square head | 1024 x 512, transparent | lying flat, head on the left | "A painted storybook illustration of a single large old dark-bronze key lying flat, head on the left, teeth on the right: the head is a rounded square with a smooth blank oval plate in its middle, the shaft plain, warm light, transparent background. No text, no letters, no symbols, no cross shapes or four-part shapes anywhere." |
| 12 | `game-tower-key-ing` | The -ing key: bright silver, round open-ring head | 1024 x 512, transparent | same pose | "The same storybook style: a single large old bright-silver key lying flat, head on the left: the head is a round open ring around a smooth blank oval plate, slim shaft, teeth on the right, cool light, transparent background. No text, no letters, no symbols, no cross shapes or four-part shapes anywhere." |
| 13 | `game-tower-key-s` | The -s key: polished gold, leaf-shaped head | 1024 x 512, transparent | same pose | "The same storybook style: a single large old polished-gold key lying flat, head on the left: the head is a smooth leaf or teardrop shape with a blank oval plate in its middle, teeth on the right, warm light, transparent background. No text, no letters, no symbols, no cross shapes or four-part shapes anywhere." |
| 14 | `game-tower-hallwall-2` | The Gate Hall wall at evening (from lock 10) | 2048 x 1152 | the same wall as game-tower-hallwall-1, same layout | "The same warm sandstone hall wall as the earlier Gate Hall painting, the same tall arched window with the same diamond lattice in the same place, now at sunset: deep gold and orange light pouring through the window in long rays across the stone, slightly darker room, painted storybook style. No people, no text, no symbols, no cross shapes." |
| 15 | `game-tower-hallwall-3` | The Gate Hall wall at night (from lock 15) | 2048 x 1152 | same wall, same layout | "The same sandstone hall wall and the same tall arched window with the same diamond lattice, now at night: deep blue moonlight and stars outside the window, the stone lit warmly from below by lantern light, cosy and a little magical, painted storybook style. No people, no text, no symbols, no cross shapes, no moon with a face." |
