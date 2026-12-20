# Piece: 2.0 Word Study and Spelling, Kindergarten to Grade 8 (the next core subject after math)

- **Chosen 2026-12-20** by the first Word Study builder (session_016N866vVn9ddNo1i3zy2wkE), from the HoS's order in CLAUDE.md: "math first, then word study and spelling, grammar, reading comprehension". Start prompt: `docs/v2-all/START-NEXT-SUBJECT.md`. Prompt for the other builders: `docs/v2-all/WORD-STUDY-PROMPT.md`.
- **What the HoS asked, in his words:** "Teach these kids, and then reinforce it, and then deepen it." (2026-12-20) and "Khan Academy level, meaningful, never boring ... it just becomes a tapping game ... use judgment." Built the way math was built.
- **Code (folders):** lessons `v2/app/g1-words/` ... `g8-words/` (one data file per unit, `wsN.js`), the shared unit maker `v2/app/g2-words/ws-unit.js`, the game half The Snowline `v2/app/games/snowline/` (levels `WS*` from `mk-ws.js`), the map `docs/v2-all/program/program.json` (codes `WS.G<n>.U<nn>`).
- **Open it:** `/all/` and `/program/` → Word Study and Spelling.
- **Sources:** her books, skill order and word lists only (`docs/v2-all/khaver-core/sources/spelling-g1-g3.md`, `spelling-g2.md`, `spelling-g4.md`, `spelling-g5.md`, `phonics-k1.md`); Levels 6-8 skill list `pieces/words-678.md`. Earlier work: `pieces/core-words-45.md`, `pieces/khaver-core.md`.

## Where it stands (2026-12-20, counted from the branch)
| Level | Rows in program.json | Lessons built | Snowline level | Meets the 2026-12-20 bar |
|---|---|---|---|---|
| K | none (letters and sounds live in `k-abc/` and K Kriyah) | - | - | - |
| 1 | 21 | 21 | 21 | 0 (all on the S1 list) |
| 2 | 30 | 30 | 25 (U26-30 missing) | 0 |
| 3 | 28 (our own, seat WS3, 2026-12-20: `khaver-core/sources/spelling-g3-ours.md`) | 0 | 0 | - |
| 4 | 28 | 28 | 28 | 0 |
| 5 | 28 | 28 | 28 | 0 |
| 6 | 16 | 16 | 16 | 0 |
| 7 | 14 | 14 | 14 | 0 |
| 8 | 12 | **0** | 12 (made before the lessons) | - |

All 137 built lessons are on `mistakes-baseline.json` for S1: they are the old worksheet shape (hook, warm-ups, watch me, together, an 18-step ladder, note, What went wrong?, review, test) with a picture on the opening screen only. None has a scene he acts on, a short try, its own "teach it again, another way", or a pair review with its Snowline level.

## What "done" means for every Word Study lesson (the math bar, for words)
1. **Teach, practice, deepen.** Review (what it builds on), I do, we do, a short try of about 6, the check (the gate: Snowline opens only when he passes; second miss plays the lesson's own `reteach`, another way, then set C).
2. **A scene he acts on (S1).** One big real picture that stays the middle of the screen and grows with each first-try right answer; at least two of every three try and check questions are acts on it. For words that means he handles the word itself in a place where it matters: sorts letter tiles onto the right shelf of a sign, builds the word on a door before it opens, fixes the wrong letter on a label, splits a long word at its parts on a train of cars, drops the right ending onto a jar. Not the same scene for every unit: each level has its own world, and each unit its own act that fits the rule it teaches.
3. **Plain words (W1).** "Tap the word with long a." "Fix the word." Never "pattern", "strategy", "digraph" unless the lesson teaches that word first, with a picture (`PLAIN-WORDS-TAUGHT:` line in the unit file).
4. **Spelling is spelled.** Every unit still ends with him spelling the words (hear it, build it) in the check, not only picking.
5. **Real art.** Scenes and pieces from `art/` or ordered from the HoS's image account (address in CLAUDE.md, never copied anywhere else). A lesson waiting for its pieces is labelled "waiting for art".
6. **Checks:** `node docs/v2-all/program/mistakes.js <page>` 0 findings (S1, W1, M-checks); `audit.py` MEETS; play test to Done at 1366x768 and 390x844 with misses; a fresh reviewer: every answer right, no score under 3, "feel" 4+, "pair" (lesson then its Snowline level) 4+. Remove the lesson from `mistakes-baseline.json` in the same commit.

## Seats (claim with a lock branch `claude/claim-word-study-<seat>`, write your line in `docs/v2-all/STATUS.md` section H)
| Seat | What | Done means |
|---|---|---|
| **WS1** | **The maker upgrade, then Levels K-1.** First (everyone else builds on it): `ws-unit.js` gets the new shape once: `scene: { pic, grows }` per unit, acts on the scene, the short try of 6 when the unit has a game level, `reteach` per unit, the 18-step ladder kept only for a unit with no game level; written in `docs/v2-all/CHANGES.md` and the stage README. Then Level 1 (21 units) to the bar, and Level K: a Word Study door that opens the K letters-and-sounds lessons already built (`k-abc`), with program.json rows `WS.GK.*`. | maker landed and documented; 21 Level 1 lessons off the S1 list, reviewed; K rows and door |
| WS2 | Level 2: 30 units to the bar (her 30 weekly units) | 30 off the S1 list, reviewed, pair 4+ |
| WS3 | Level 3: build it. Write the 28 rows between her Level 2 and Level 4 books (what Level 4 assumes and Level 2 does not finish: vowel teams in two-syllable words, r-controlled review, endings with spelling changes, common prefixes/suffixes, homophones, contractions, syllable types). Our own words (HoS 2026-12-20: create it yourself); her Grade 3 book replaces them if it ever comes. Build `g3-words/` on the new maker. | 28 rows, 28 lessons at the bar, reviewed |
| WS4 | Level 4: 28 units to the bar | 28 off the S1 list, reviewed |
| WS5 | Level 5: 28 units to the bar | 28 off the S1 list, reviewed |
| WS6 | Levels 6-8: 30 units to the bar, and build the 12 Level 8 lessons (`g8-words/`, skill list `pieces/words-678.md`) | 42 at the bar, reviewed |
| WS7 | **The Snowline as Word Study's game:** every ingredient of `GREAT-GAMES.md` at 4+ (11 "It teaches" first), every lesson opens its own level (`half.js`, same words, same rule), levels for Level 2 U26-30 and Level 3 as they land, the send-back (F4: the same mistake twice opens that unit's teaching), the comeback (F5: units return at 2 and 4 weeks in mixed runs), its picture orders | fresh GREAT-GAMES review all 4+; `snowline.js`, `half.js`, `game-mistakes.js` clean |

**Order of work:** WS1's maker upgrade lands first (aim: the same day). Until it lands, the other lesson seats do what does not wait on it: design each unit's scene and act (one line per unit in their HANDOFF), write and send their picture orders, fix wrong answers and W1 lines, and WS3 writes its 28 rows. Nobody copies `ws-unit.js` into a private maker.

**Pictures:** each seat writes its orders in `docs/art-orders/WS<n>.md` and emails them to the HoS's image account the moment they are written (subject "Picture order WS<n>-<k>: <what> (<n> pictures)"). Search `art/CATALOG.md` first. One world per level, the same cast in every picture of it (cast notes in `docs/CORE-GROWTH-LANES.md`).

## HOS QUESTION
- ANSWERED (HoS 2026-12-20): "regarding this grade 3 spelling, create it yourself based on what she sent till now, unless you really need it ... if it ever comes in, you'll swap it out." So WS3 builds Level 3 itself from her Level 2 and Level 4 books (what Level 4 assumes and Level 2 does not finish), with our own word lists; no one waits for the book. If it ever arrives, her order and words replace ours.
- HoS 2026-12-20: "I need the full K through 8th curriculum finished." Every seat works to the end of its levels.

## Log
- 2026-12-20 (WS6, fresh review of a Level 6-8 sample, `reviews/ws6-g6-8-sample.json`, then fixed): feel 3 and pair 2-3 before the fixes. **Maker fixes made (every level gets them):** the proofreading paragraph now lets a word before ":" or ";" be tapped (it could not be passed); "watch me" fills every part even when a word has more parts than notes; the default reteach covers a 4th pile; the build act only uses words that have the pile's own root or ending as one part (never a syllable puzzle) and, in a build unit, replaces the rhyme in the spelling test. **For every Word Study unit (data):** "Who's right?" must not print the right spelling in its question ("How do you spell \"X\"?" gave the answer away); Levels 6-8 now say "Who spelled the missing word right?" with the sentence. **For WS7:** G8U5 (and other meaning-pile levels) never has him spell a word; the feel of all levels stays near 3 while every unit plays the same screen order (WS1).
- 2026-12-20 (WS6): **a "build it from its parts" act is in the maker, opt-in** (`build: true` in a unit; needs `say` parts like `con + vert` that join to the word): the parts and 2 parts of other words are tiles, he puts the parts in order on the scene (spell kind with `chunk`, one part per box; `pv.js` + `pv.css`, opt-in, nothing else changes). It replaces two spell-by-ear items of the short try and the we4 rhyme (the rhyme did not test a root unit's rule, item 2 below). On in 31 Level 6-8 units. Piles on a scene: one row with `top: true` (y is the top edge, the pile grows down), never stacked: a stacked pile that fills covers the pile under it and a boy cannot tap it (found by the play test on a 4-pile unit).
- 2026-12-20 (WS5, fresh review of Level 5 Units 15-28, `reviews/ws5-g5-u15-28.json`): answers right (4 unclear items fixed after: ws17, 18, 19, 22), but **feel under 4 in 12 of 14** and **pair under 4 in ws18, 20, 22, 24**. Fixes that belong to the shared maker or the game, for WS1 and WS7 (WS5 fixed its own data, words and pile places):
  1. **Sameness (maker, WS1):** every unit runs the same 16 screens with only the picture and words changed; the reviewer calls that repetitive under the feel rule. Each unit's short try needs its own way of acting on the scene (the **split** and **snap** acts above are the start).
  2. **Rhyme item in the spelling test and in we4 (maker, WS1):** it does not test the unit's rule (shake/break in g5 ws28); use a sort or a sentence-spelling item instead.
  3. **Even piles (maker, WS1):** a sort draws from all words, so a unit with 16 ance and 4 ence words (g5 ws20) is right 80% of the time by always picking ance; draw the same number from each group.
  4. **Snowline (WS7):** g5 ws22 never sets the two sound-alike words against each other (waist vs waste); ws20 and ws24 "find" items can be done by looking at the ending, and ws20's rule line should be "distant → distance"; ws18 never practices which part is loud.
- 2026-12-20 (WS5): Level 5 scenes and acts designed for all 28 units, pictures ordered (WS5-1, WS5-2, 56). Missing in the core for Levels 4-8: a **split** act (cut a word into its parts on the scene) and a **snap** act (put a front or end piece on a word). One seat builds each once in `pv.js` + `ws-unit.js` + `ACT` in mistakes.js; claim it in STATUS H first (WS5 offers). Details: `pieces/word-study-WS5-HANDOFF.md`.
- 2026-12-20: plan written, WS1 taken (session_016N866vVn9ddNo1i3zy2wkE). HANDOFF: `pieces/word-study-HANDOFF.md`.
- 2026-12-20: WS2 taken (session_01MRZDZLtJgZ9PoWfU6i9Kno). Scene and act for all 30 Level 2 units written (`pieces/word-study-WS2-HANDOFF.md`); picture order WS2-1 (21 growing pieces) sent (`docs/art-orders/WS2.md`); plain-word lines fixed in ws12, ws28, ws29, ws30 (and the Snowline WS28 level name). Lessons wait on the WS1 maker.
- 2026-12-20: WS3 taken (session_01MRZDZMAPpXnwDoENcex7qi); 28 Level 3 rows written (program.json, spelling-g3-ours.md); scenes per unit in `pieces/word-study-WS3-HANDOFF.md`.
- 2026-12-20 (WS2): Level 2 Units 1-2 on their scenes, off the S1 list. Fresh review of Unit 1: needs work (feel 3: the same two acts, spell on the scene and sort, on about 25 screens). For the shared maker (WS1): the "The point" box on the hook is banned; "Who's right?" spellings are light grey; on-scene letter boxes are about 24 px on a phone; Word Study needs acts beyond spell and sort (fill the gap, fix the letter, split/snap parts), added once in `ws-unit.js`. For Snowline (WS7): WS1 never asks him to spell, and its items are not easy-to-hard. Details: `reviews/ws2-g2-ws1-fresh.json`.
- 2026-12-20 (WS4): Level 4 Units 15-28 are on their real scenes; the fresh review of 15-19 (`reviews/g4-words-ws15-19.md`) failed "feel" because every unit plays the same screens. **Asks:** WS1, a build/split act kind in `ws-unit.js` (join camp + fire, cut bas / ket, peel un / kind / ly) and the hook's "The point" box gone; WS7, ws15's Snowline label "a suffix that makes a thing" (mk-ws.js keys labels across units) and gates that show a misspelling.
- 2026-12-20 (WS4): **New rule `TEACH-PRACTICE-DEEPEN.md` 1b (the lesson only teaches and checks when a game follows) is not in `ws-unit.js` yet.** Every Word Study unit with a game still plays hook, review, big moment, Fix the note, What went wrong?, mixed review. Ask to WS1: cut the maker to today, warm-up, watch me + together per way on the scene (`PV.sceneDemo`), try of 6, check (model `g1-math/frev.js`). Level 4 waits on it for its next review.
