# G-E1W: The Word Tower (design, Games Sprint 1.3)

**Board row:** G-E1W (word game on the fast core: vocabulary meanings, roots and affixes, synonyms and antonyms, sight words, spelling patterns). Its island in My Kingdom is already named: **The Word Tower** (`GK_REGIONS` in `src/GameKingdom.js`).
**One line (the mechanic):** every lock in the Word Tower opens only with the right word: he reads the lock, picks the one key that fits, and the key slides in and turns; so a door opens exactly as far as he knows his words.

## Skills (ids) and what the game may master
| Chapter (room) | What he does | Skill id | Masters? |
|---|---|---|---|
| 1 The Gate Hall | snap words: pick the sight word that fits the sentence, from look-alikes (was / saw, there / three) | READ.FLU.L02.01 | no (FLU is BOTH: evidence only) |
| 2 The Scribe's Room | spelling patterns: pick the right spelling of the missing word (silent letters, soft c and g, -tion, doubling, drop the e) | READ.PHON.L03.03 | no (reading a spelling and choosing it are not the same: evidence only) |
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
