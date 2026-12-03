# G-E2: Snowline (design, gate 1, master prompt 2.0)

**Board row:** G-E2 (plan #2, `docs/games/STATUS.md`). Its island in My Kingdom, "The Echo Valley" (`GK_REGIONS`, `src/GameKingdom.js`), is renamed **Snowline** when the game goes in.
**Asked for (the HoS's words):** "some can be skiing" (2026-12-02) and "English first" (2026-12-03); STATUS.md: "skiing; he hears a sound or word and carves through the gate whose letters make it; a race against his own best for the season's cup. English phonics only, never kriyah."
**The mechanic in one sentence:** he hears a sound or a word, and the gate whose letters make it is the only safe line down the mountain; carving through it IS his answer, and each right gate plants a marker pole on the trail the supply sleds will follow.

## 1. The rungs, copied from the ladder in its order (`READ_K8`, `src/Placement.js` lines 48-54)

| # | Level | Skill id (rung) | Rung name (the lesson that teaches it) | Item kind (op) |
|---|---|---|---|---|
| 1 | F1 | READ.PHON.L01.02 | Sound Match (main sound of each consonant) | `snd` hear a sound, pick its letter |
| 2 | F2 | READ.PHON.L01.03 | Short Vowel Sounds | `mid` hear a word, pick its middle (vowel) letter |
| 3 | P1 | READ.PA.L01.05 | Blend It | `blend` hear 3 or 4 sounds apart (a digraph is one sound), pick the word they make |
| 4 | P2 | READ.PA.L01.06 | Chop It | `chop` hear a word: how many sounds, or which letter is first, middle or last |
| 5 | P3 | READ.PHON.L01.04 | Read CVC | `read` hear a word, pick its spelling; `non` made-up words; sign runs start here |
| 6 | R1 | READ.PA.L02.01 | Swap a Sound | `swap` hear a word and a change, pick the new word |
| 7 | R2 | READ.PHON.L02.01 | Digraph Duo (sh, ch, th, wh, ck) | `read`, `non` |
| 8 | R3 | READ.PHON.L02.02 | Blend Builders (st, fl, mp ...) | `read` |
| 9 | G1 | READ.LV.L02.01 | Magic E | `read` (the e-less twin is always a gate) |
| 10 | G2 | READ.LV.L02.02 | Vowel Teams 1 (ai, ay, ee, ea, oa) | `read` |
| 11 | G3 | READ.PHON.L02.03 | Two-Part Words | `read` (the first part alone and a look-alike are gates) |
| 12 | G4 | READ.PHON.L02.04 | Ending Smart (-s, -ed, -ing) | `read` (the same base word with the other endings), `cloze` (the ending that fits the sentence) |
| 13 | S1 | READ.LV.L03.01 | Vowel Teams 2 (oo, ow, ou, oi, oy, aw) | `read` |
| 14 | S2 | READ.PHON.L03.02 | Bossy R (ar, or, er, ir, ur) | `read` |
| 15 | S3 | READ.LV.L03.02 | Vowel Teams 3 (igh, ie, y, ew, ue) | `read` |
| 16 | S4 | READ.PHON.L03.01 | Syllable Splitter | `split` hear a long word, pick where it splits |
| 17 | S5 | READ.PHON.L03.03 | Tricky Spellings (soft c and g, silent letters) | `read` |

**Rungs left out, and why.**
- Before F1 (READ.PA.L01.01 print concepts, L01.02 rhyme, L01.03 syllables, L01.04 first sound, READ.PHON.L01.01.a-f and L01.01 letter names): pre-reading for Kindergarten and Grade 1, practised on their own K-1 games path; this game is for Grade 2 and up (the core refuses K-1, rule L5). A Grade 2+ boy below F1 is placed at F1 and his teacher sees it on the gap map.
- Between F1 and S5, rungs of other strands sit on the same ladder: READ.FLU.L01.01 / L02.01 (sight words: a BOTH unit; The Word Tower gives L02.01 evidence only; not a sound rung, so not in this game), READ.COMP.L01.01 and L02.01 and READ.LIT (reading and understanding: LESSON, never a game), READ.FLU.L02.02 (passage fluency: LESSON), READ.VOC.L02.01 (word sort: LESSON half of a BOTH unit). Snowline mirrors the sound strand (READ.PA, READ.PHON and the vowel rungs READ.LV) and skips none of its rungs.
- After S5: READ.PHON.L04.01 word parts is practised and mastered in The Word Tower (P1-P3).
- **READ.LV note:** in `src/Placement.js` the READ.LV rungs are vowel phonics (magic e, vowel teams), which Part 1 item 1 names as game work. The sort table in `docs/GAME-PLAN.md` section 3 lists "READ.LV" with understanding (LESSON); that row means reading comprehension. Snowline treats READ.LV.L02.01-L03.02 as phonics.
- **The Word Tower overlap:** The Word Tower has L1 (READ.PHON.L02.04) and L2 (READ.PHON.L03.03) as spelling gaps, evidence only. Snowline practises the reading side of the same two rungs and is the ONE game that masters them (The Word Tower stays evidence only for both).
- **The Switch Yard overlap:** its design lists sound-pattern yards (READ.PHON) only as later work; any READ.PHON rung there is evidence only, and Snowline owns mastery of every rung in this table.

**What it masters (`masters`):** every rung above, each by its own level (READ.PA and READ.PHON are GAME units; READ.LV vowel rungs as above). The chapter's race run (boss) mixes only rungs of passed levels.

## 2. The same finish line as the lesson (Part 1, item 5)
The rungs' check questions (`src/PathfinderBank.js`, `PF_BANK`) and how each level's items cover every kind:

| Rung | Check-question kinds | Covered by |
|---|---|---|
| L01.02 | sound to letter | `snd` |
| L01.03 | "same middle sound as BAG" | `mid` (the middle sound, as a letter) |
| PA.L01.05 | hear 3 or 4 sounds (/s/ /t/ /ŏ/ /p/; /f/ /ĭ/ /sh/), which word | `blend`, 3- and 4-sound items and digraph items |
| PA.L01.06 | "how many sounds in SHIP" (digraph counted once), "middle sound in BED, tap its letter" | `chop` both kinds, with digraph words where the count is not the letter count |
| PA.L02.01 | "say MAP, change /p/ to /t/, which is the new word" (wrong: the right sound in the wrong place, the wrong sound) | `swap`, gates are exactly those two wrong kinds |
| decoding rungs (L01.04, L02.01-L02.04, LV, L03.02, L03.03) | "read the word, tap its picture" (wrong: the silent-e twin, a look-alike, the other vowel, hard for soft c/g) | `read`: the same confusions as gates, heard. From P3 on, **sign runs** turn it around: a trail sign shows the word (no voice until he answers), and the gates carry pictures of the item's gate words (art order, section 9). Rule for a picture gate: every gate word of the item must be a thing that can be drawn, and two gates never show the same thing; items that fail it run only heard. Every decoding level then has both directions. |
| L01.04, L02.01 | "made-up word: read it, tap the rhyming picture" | `non`: hear a made-up word, pick its spelling; in a sign run the made-up word is on the sign and the gates are pictures, one of which rhymes (same vowel and ending) |
| L02.04 | "read the sentence, tap the word that fits" | `cloze`: the sentence is on the card and read aloud with a pause; the gates are the base word with three endings; only one fits the sentence's time or number |
| L01.03 | "picture with the same middle sound" | `mid` (as a letter); sign runs give a picture gate with the same middle sound |
| L03.01 | "which shows the word split into its parts", "which word has 3 parts" | `split` both kinds |

A boy who masters a level (90% at target speed on two days) has answered every check kind of his rung many times, at the same standard; the reviewer checks this table against the items.

## 3. How it differs from every live and claimed game
| Game | Kind of play | Place | Story shape |
|---|---|---|---|
| The Sky Bridges | building a path stone by stone | mountain cliffs | a climb to the summit |
| The Word Tower | lock and key | an old tower | wake a building |
| The Harbour Pilot (claimed) | steering a boat | a harbour | deliveries |
| The Switch Yard (claimed) | throwing switches, a sort | a station | keep the timetable |
| **Snowline** | **speed and flow: carving a ski line down a slope, choosing gates at speed** | **a snowed-in winter mountain: pine forest, frozen lake, ridge, glacier, night bowl** | **a rescue against time: mark the safe line so the sleds reach a snowed-in village before Chanukah; and his own best time each run (the season's cup)** |

The only game where the world never stops: he is always moving downhill, and the answer is a turn of his body.

## 4. The story (B9)
Pinewood Hollow, a village high in the mountains of the Kingdom, is snowed in a week before Chanukah. The road is buried. The supply sleds (oil for the menorahs, flour, the doctor's bag) can come up only along a safe line marked down five slopes. **Reb Nosson, the old patrol chief** (modest dark ski coat and hat, grey beard; the game's own guide) calls the one skier fast enough to mark it: the boy. Every right gate plants a blue marker pole; a slope of 20 poles is marked and the first sled starts up it. Each chapter opens the next slope; the last one ends with the sleds in the village square and the first menorah lit in every window. Opening: 8 seconds, two lines, skippable. One story moment per chapter, 12 seconds or less, skippable, read aloud.

## 5. Chapters (slopes): each adds a new thing to DO
| Chapter | Levels | New thing to DO | Round goal (hud) |
|---|---|---|---|
| 1 First Tracks (the village slope) | F1, F2 | **Carve:** two gates, then three; lean left or right (tap the gate, or the arrow keys / 1-3). | Mark the slope: 20 poles. |
| 2 Pine Run (the forest) | P1, P2, P3 | **Rollers:** the sounds come one by one as he rides over three or four snow rollers (a sound per bump), then he jumps through the gate of the word. At P3, **sign runs** begin: a trail sign shows a word and the gates are pictures. | 5 clean in a row lights the trail lanterns. |
| 3 The Ridge | R1, R2, R3 | **Forks:** the trail splits and stays split; the swap item names the change at the fork sign. Sign runs go on (begun at P3). | Take every fork right: a perfect ridge. |
| 4 The Glacier | G1-G4 | **Tuck:** 5 right in a row and he tucks for speed; the twin gates (cap / cape, jump / jumped) come closer together. Ice bridges over crevasses: the right gate is the bridge. | Beat your glacier time. |
| 5 The Night Bowl | S1-S5 | **Lantern run:** at dusk, the gates light up only as he comes near (he reads faster); split gates for long words show the cut. | Bring the sleds home: the whole bowl in one run. |

**The race run (boss)** per chapter: the core's chapter test, every passed level mixed, at speed, against his best time on that slope (the season's cup: a bronze, silver and gold time per slope, from his own bests). Passing it marks the slope on the map.

## 6. Scenes (at least 8; the director chains 6-8 per run, never the same order)
1. The village start hut (flags, the patrol hut, the first gates).
2. Open bowl in sunlight (wide gates, easy carving).
3. Pine forest corridor (gates between snowy trees, light through branches).
4. Snow rollers (the sound bumps of chapter 2).
5. Frozen lake crossing (gates on the ice, his reflection).
6. The ridge fork (two trails split by a rock spine).
7. Ice bridge over a crevasse (glacier, blue ice).
8. Moguls field (short quick gates).
9. Avalanche fence line (calm: snow fences, the patrol's flags).
10. The night bowl with lanterns.
11. The finish: the village square, the sled starts up the marked line.
A breather between scenes (a straight glide, 2 s) always carries the next spoken prompt (B1: never 3 s without a question).

## 7. One round, second by second
- 0.0 s: he is gliding; the voice says the prompt ("Ship." / "sss ... ih ... tuh" / "Map. Change puh to tuh."), and a 🔊 card with the prompt sits top centre (tap to hear again).
- 0.5-3.0 s: the gates rise into view far down the slope, with their letters on big banners (48 px+ at 1366x768, never covered: the skier is below them, the camera behind).
- 3.0 s: the gates are near enough to choose (B5: the voice started 3 s before). He taps a gate, presses 1-3 or the arrow keys; the skier carves into that line at once (first frame within 100 ms).
- Right: spray of snow, a marker pole plants with a blue flag, a clean "swish", the pole count rises; the next prompt starts while he is still sliding.
- Miss: he slides softly past the gate he picked (never a fall), the right gate glows and its banner shows WHY for 2 s (the sounds under the letters: "sh · i · p"), the voice says it, and the item comes back 3 and 8 items later. Never "wrong", never a lost pole.
- About 4.5 s an item: **13 answers a minute** for an average Grade 2-3 boy (letter and word game floor 12); faster boys tuck and gates come at 3.5 s (17 a minute).

## 8. Every item kind, and how its answer was checked
Items are arrays; `answer(lv, d)` returns the right gate's text.
| op | item | the right answer | how checked |
|---|---|---|---|
| snd | [sound to say, RIGHT letter, wrong, wrong, key word] | d[1] | the key word starts with the right letter's sound; wrong letters are the classic confusions (b/d, m/n, f/v) and never another spelling of the same sound (c and k never together) |
| mid | [word, RIGHT vowel, wrong, wrong] | d[1] | the word is CVC with that one short vowel; the wrongs are other vowels |
| blend | [sounds a\|b\|c(\|d), RIGHT word, wrong, wrong] | d[1] | the sounds, joined, spell the right word (a digraph is one sound); each wrong differs by one sound |
| chop | [word, ask (n / first / mid / last), RIGHT, wrong, wrong] | d[2] | counted by hand from the word's sounds (sh, ch, th, ck one sound); the test checks letters for first / mid / last |
| read | [RIGHT word, wrong, wrong] | d[0] | no gate word sounds like another (a homophone list in the test); each wrong differs by the rung's pattern |
| non | [RIGHT made-up word, wrong, wrong, a real word it rhymes with] | d[0] | the made-up words are not real words (a list in the test); the rhyme word ends with the right word's vowel and ending |
| cloze | [sentence with _, RIGHT, wrong, wrong] | d[1] | all three are the same base word; only the right one fits the sentence (a time word like Yesterday / Now, or one / two) |
| swap | [word, from>to, RIGHT, wrong place, wrong sound] | d[2] | the test makes the right word from the change and checks it is d[2] |
| split | [word, RIGHT split, wrong, wrong] or [ask "3 parts", RIGHT word, wrong, wrong] | d[1] / d[2] | the split joins back into the word; the syllable count was checked by hand |
`tests/lib/gamesnow.js` checks every rule above for every item, and that every level has 16+ items.

## 9. Voice and pictures (orders)
- **Voice:** words are read aloud by the app voice; single sounds use the app's own sound spellings ("mmm", "sss", "tuh", as in the K lessons). Because single sounds by a computer voice are never perfect, one **recording order** goes with the first pull request: the 44 English sounds, each said alone, slowly, by one man's voice (file names `snow-snd-<sound>.mp3`), for the HoS's account; until it arrives the app voice is used.
- **Pictures (sign runs, from P3 on):** one painted picture per `read` word from chapter 3 on (about 120), ordered by email in the look the HoS picked (Look A, `docs/games/ART-BIBLE.md`); the catalog is searched first.
- **The world:** the kit's 3D world (Look A) when G-KIT is live: snow, pines, ridge, glacier, lake, lanterns, the skier and Reb Nosson. Until then, nothing is drawn for boys (gate 2 waits for the kit).

## 10. Difficulty and progress (all from the core)
Placement ("find my run"), the 70/20/10 picker, misses back at 3 and 8, gentler after two close misses, push mode (gates closer, best time), targets 6 s (Grades 2-3), 5 s (4-5), 4 s (6-8). Levels open by passing the rung before (in the game or the lesson). The slope map fills with poles; "Next time: the Ridge forks"; personal best times per slope; three stars per run.

## 11. Taste list check (gate 1)
1-2 real game, 13+ answers a minute · 3-4 own kind of play (skiing), place (winter mountain), story (a rescue) · 5 a plot that moves only on right gates (poles, sleds) · 6 3D with a flat version (kit) · 7-8 curriculum, every level a rung · 9-11 replaces drills, ladder order, none skipped (section 1) · 12-14 Look A, everything on the slope belongs to the run (gates, poles, sleds, lanterns), nothing tacky · 15 400 not 40: always moving, new scene every 30 s, a new thing to do per slope, best times · 16 section 2 · 17 phonics is game work; reading books stays a lesson · 18 first pull request `hold` · 19 English only, never kriyah.
