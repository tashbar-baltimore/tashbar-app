# G-E2: Snowline (design, gate 1, master prompt 2.0)

**Board row:** G-E2 (plan #2, `docs/games/STATUS.md`). Its island in My Kingdom, "The Echo Valley" (`GK_REGIONS`, `src/GameKingdom.js`), is renamed **Snowline** when the game goes in.
**Asked for (the HoS's words):** "some can be skiing" (2026-12-02) and "English first" (2026-12-03); STATUS.md: "skiing; he hears a sound or word and carves through the gate whose letters make it; a race against his own best for the season's cup. English phonics only, never kriyah."
**The mechanic in one sentence:** he hears a sound or a word, and the gate whose letters make it is the only safe line down the mountain; carving through it IS his answer, and each right gate plants a marker pole on the trail the supply sleds will follow.

## 1. The rungs, copied from the ladder in its order
The ladder is `READ_K8` in `src/Placement.js` **after the Core Growth rungs are merged in** (`plCore_()`, the order the boys climb; `tests/lib/gamesnow.js` reads it the same way). Snowline is **every Grade 2 and Grade 3 sound rung**, from READ.PA.L02.01 to READ.PHON.L03.03, one level per rung (68 levels, 12 slopes).

| Chapter | Level | Rung (skill id) | Rung name | Item kind |
|---|---|---|---|---|
| 1 First Tracks | A1 | READ.PA.L02.01 | Swap a Sound | `swap` |
| | A2 | READ.PHON.L02.22 | CVC Speedway | `read`, `non` |
| | A3 | READ.PA.L02.02 | Long or Short? | `ls` (2 gates: long / short) |
| | A4 | READ.PA.L02.03 | Chop It Up (4 and 5 sounds) | `chop` |
| 2 Pine Run | B1 | READ.PHON.L02.01 | Digraph Duo | `read`, `non` |
| | B2 | READ.PHON.L02.06 | Ship or Chip? | `read` |
| | B3 | READ.PHON.L02.07 | Thumb and Whale | `read` |
| | B4 | READ.PHON.L02.08 | Duck at the Back (ck) | `spell` |
| | B5 | READ.PHON.L02.09 | Spell It: sh, ch, th | `spell` |
| 3 The Ridge | C1 | READ.PHON.L02.02 | Blend Builders | `read` |
| | C2 | READ.PHON.L02.10 | l-blends | `read` |
| | C3 | READ.PHON.L02.11 | r-blends | `read` |
| | C4 | READ.PHON.L02.12 | s-blends | `read` |
| | C5 | READ.PHON.L02.13 | -nd, -nt, -st, -mp | `read` |
| | C6 | READ.PHON.L02.14 | ff, ll, ss, zz | `spell` |
| | C7 | READ.PHON.L02.15 | -ng and -nk | `read` |
| | C8 | READ.PHON.L02.16 | Spell It: Blends and Endings | `spell` |
| 4 Frozen Lake | D1 | READ.LV.L02.01 | Magic E | `read` |
| | D2 | READ.LV.L02.03 | o_e, u_e, e_e | `read` |
| | D3 | READ.LV.L02.04 | Add the E | `adde` |
| | D4 | READ.LV.L02.05 | Spell It: Silent E | `spell` |
| 5 The Glacier | E1 | READ.LV.L02.02 | Vowel Teams 1 | `read` |
| | E2 | READ.LV.L02.20 | ai and ay | `spell` |
| | E3 | READ.LV.L02.21 | ee and ea | `read` |
| | E4 | READ.LV.L02.22 | oa and ow | `spell` |
| | E5 | READ.LV.L02.23 | Which Team? | `spell` |
| 6 Avalanche Fence | F1 | READ.LV.L02.24 | igh and y (long i) | `read` |
| | F2 | READ.PHON.L02.40 | Open Door Words | `read` |
| | F3 | READ.LV.L02.25 | y says ee | `read` |
| | F4 | READ.PHON.L02.41 | ar | `read` |
| | F5 | READ.PHON.L02.42 | or | `read` |
| | F6 | READ.PHON.L02.43 | er, ir, ur | `read` |
| | F7 | READ.PHON.L02.44 | Spell Bossy R | `spell` |
| 7 Moguls | G1 | READ.PHON.L02.03 | Two-Part Words | `read` |
| | G2 | READ.PA.L02.20 | Every Beat Has a Vowel | `split` (how many beats) |
| | G3 | READ.PHON.L02.45 | Rabbit Split | `split` |
| | G4 | READ.PHON.L02.46 | -er and -est | `read`, `cloze` |
| | G5 | READ.PHON.L02.04 | Ending Smart (-s, -ed, -ing) | `read`, `cloze` |
| | G6 | READ.PHON.L02.17 | -ed says t, d or id | `ed` (3 gates: t / d / id) |
| | G7 | READ.PHON.L02.18 | -s or -es | `spell` |
| 8 The Night Bowl | H1 | READ.LV.L02.26 | ou and ow | `read` |
| | H2 | READ.LV.L02.27 | oi and oy | `spell` |
| | H3 | READ.LV.L02.28 | oo, two sounds | `oo` (2 gates: as in moon / as in book) |
| | H4 | READ.PHON.L02.48 | Try the Vowel | `read` |
| 9 The Icefall | I1 | READ.LV.L03.01 | Vowel Teams 2 | `read` |
|  | I2 | READ.PHON.L03.02 | Bossy R | `read` |
|  | I3 | READ.LV.L03.02 | Vowel Teams 3 | `read` |
|  | I4 | READ.LV.L03.03 | Saw, Haul, Ball (aw, au, al) | `spell` |
|  | I5 | READ.LV.L03.04 | Blue Moon Team (ew, ue, ui) | `read` |
| 10 The High Traverse | J1 | READ.PHON.L03.04 | Open Door, Closed Door | `oc` (2 gates: open / closed) |
|  | J2 | READ.PHON.L03.01 | Syllable Splitter | `split` |
|  | J3 | READ.PHON.L03.05 | Slide the Line | `split` |
|  | J4 | READ.PHON.L03.06 | Silent E in Long Words | `read` |
|  | J5 | READ.LV.L03.05 | Teams in Long Words | `read` |
| 11 The Cornice | K1 | READ.LV.L03.06 | air, are, ear | `read` |
|  | K2 | READ.PHON.L03.07 | Table or Puddle? (-le) | `read` |
|  | K3 | READ.PHON.L03.08 | tch and dge | `spell` |
|  | K4 | READ.PHON.L03.09 | City Cat (soft c) | `read` |
|  | K5 | READ.PHON.L03.10 | Giant Goat (soft g) | `read` |
|  | K6 | READ.PHON.L03.11 | kn, wr, mb | `read` |
|  | K7 | READ.PHON.L03.12 | ph | `spell` |
| 12 The Long Descent | L1 | READ.PHON.L03.13 | Drop the E | `spell` |
|  | L2 | READ.PHON.L03.14 | Double It | `spell` |
|  | L3 | READ.PHON.L03.15 | Y to I | `spell` |
|  | L4 | READ.PHON.L03.16 | -ful, -less, -ly, -ness | `read` |
|  | L5 | READ.PHON.L03.17 | Prefix Peel | `read` |
|  | L6 | READ.PHON.L03.18 | Spell It Back | `spell` |
|  | L7 | READ.PHON.L03.03 | Tricky Spellings | `read` |

**Rungs left out, and why.**
- After L7: READ.PHON.L04.01 word parts is practised and mastered in The Word Tower. READ.PHON.L03.16 and L03.17 here are the reading side (peel the ending or prefix and read the word).
- READ.PHON.L02.47 "Hear It, Write It" (hear a sentence and build it with capital and end mark): writing, which stays a lesson (Part 1, item 1).
- Level 1 rungs (READ.PA.L01.*, READ.PHON.L01.*, READ.LV.L01.*, before A1): Kindergarten and Grade 1 work; those boys get only their own K-1 games path (rule L5), and READ.LV.L01.01-18 are little books (reading books stays a lesson). A Grade 2+ boy below A1 is placed at A1 and his teacher sees it on the gap map.
- Between A1 and H4, rungs of other strands sit on the ladder: READ.FLU (heart words, sight words, fluency: a BOTH unit; The Word Tower gives READ.FLU.L02.01 evidence only), READ.COMP, READ.LIT, READ.VOC.L02.01 (lessons). Snowline mirrors the sound strand (READ.PA, READ.PHON and the vowel rungs READ.LV) and skips none of its rungs.
- **READ.LV:** in `src/Placement.js` the READ.LV.L02/L03 rungs are vowel phonics (magic e, vowel teams), which Part 1 item 1 names as game work; the GAME-PLAN sort row "READ.LV (understanding)" means reading books and comprehension.
- **The Word Tower overlap:** The Word Tower's L1 (READ.PHON.L02.04) and L2 (READ.PHON.L03.03) are spelling gaps, evidence only. Snowline is the ONE game that masters those rungs. **The Switch Yard** lists sound-pattern yards only as later work; any READ.PHON rung there is evidence only.

**What it masters (`masters`):** every rung above, each by its own level. The chapter's race run (boss) mixes only the chapter's passed levels.

## 2. The same finish line as the lesson (Part 1, item 5)
The rungs' check questions (`PF_BANK`, `src/PathfinderBank.js`, and each unit's own check) and how the items cover every kind:

| Check-question kind | Covered by |
|---|---|
| "Say MAP. Change /p/ to /t/. Which is the new word?" (wrong: right sound in the wrong place, wrong sound) | `swap`, gates are exactly those two wrong kinds |
| "Read the word. Tap its picture." (wrong: silent-e twin, look-alike, other vowel, hard for soft c/g) | `read`: the same confusions as gates, heard. **Sign runs** turn it around in every decoding level: a trail sign shows the word (no voice until he answers) and the gates carry pictures of the item's gate words (art order, section 9). Rule for a picture gate: every gate word of the item can be drawn and no two gates show the same thing; items that fail it run only heard. |
| "Made-up word: read it, tap the rhyming picture" | `non`: hear a made-up word, pick its spelling; in a sign run the made-up word is on the sign and the gates are pictures, one of which rhymes |
| "How many sounds in STAMP?" | `chop` |
| "Long or short vowel?" | `ls` |
| "Spell the word you hear" (spelling rungs) | `spell`: the gates are the right spelling and two that break the rung's rule (duk, duc) |
| "Add an e: cap becomes ..." | `adde` |
| "Read the sentence. Tap the word that fits." | `cloze` |
| "Which part does -ed say?" | `ed` |
| "Which oo sound?" | `oo` |
| "Which shows the word split into its parts?", "Which word has 3 beats?" | `split` both kinds |

A boy who masters a level (90% at target speed on two days) has answered his rung's check kinds many times, at the same standard; the reviewer checks this table against the items.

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
**Chapters 9-12 (Grade 3):** after Chanukah the village needs the high pass open, so the doctor can come up from the valley all winter; the boy marks the line over the icefall, the traverse and the cornice, and the long descent home wins him the season's cup.

Pinewood Hollow, a village high in the mountains of the Kingdom, is snowed in a week before Chanukah. The road is buried. The supply sleds (oil for the menorahs, flour, the doctor's bag) can come up only along a safe line marked down five slopes. **Reb Nosson, the old patrol chief** (modest dark ski coat and hat, grey beard; the game's own guide) calls the one skier fast enough to mark it: the boy. Every right gate plants a blue marker pole; a slope of 20 poles is marked and the first sled starts up it. Each chapter opens the next slope; the last one ends with the sleds in the village square and the first menorah lit in every window. Opening: 8 seconds, two lines, skippable. One story moment per chapter, 12 seconds or less, skippable, read aloud.

## 5. Chapters (slopes): each adds a new thing to DO
| Chapter | Levels | New thing to DO | Round goal (hud) |
|---|---|---|---|
| 1 First Tracks (the village slope) | A1-A4 | **Carve:** two gates, then three; lean left or right (tap the gate, or the arrow keys / 1-3). Swap items: the trail sign changes one letter as he passes it. | Mark the slope: 20 poles. |
| 2 Pine Run (the forest) | B1-B5 | **Rollers:** the sounds of the word come one by one as he rides over snow rollers, then he jumps the gate. **Sign runs** begin (a sign shows the word; picture gates). | 5 clean in a row lights the trail lanterns. |
| 3 The Ridge | C1-C8 | **Forks:** the trail splits and stays split; a blend at the fork sign. | A perfect ridge: every fork right. |
| 4 Frozen Lake | D1-D4 | **Ice bridges:** magic-e twins (cap / cape); the right gate is the bridge over the open water. | Cross the lake dry. |
| 5 The Glacier | E1-E5 | **Tuck:** 5 right in a row and he tucks for speed; gates come closer. | Beat your glacier time. |
| 6 Avalanche Fence | F1-F7 | **Fence line:** gates along the snow fence; a wrong line is a soft drift, the right line opens the fence gate. | Open every fence gate. |
| 7 Moguls | G1-G7 | **Beats:** long words; each mogul is one beat; he hops the beats and picks the split. | Clean moguls: no drift. |
| 8 The Night Bowl | H1-H4 | **Lantern run:** at dusk the gates light only as he comes near. | Bring the sleds home. |
| 9 The Icefall | I1-I5 | **Ice steps:** frozen terraces; each right gate cuts the next step down the icefall. | Cut every step. |
| 10 The High Traverse | J1-J5 | **Rope line:** long words; he crosses beat by beat along the rope, choosing where the word splits. | Cross without a slip. |
| 11 The Cornice | K1-K7 | **Two-way letters:** gates where one letter says two sounds (soft and hard c and g, silent letters); the snow cornice holds only on the right one. | Keep the cornice whole. |
| 12 The Long Descent | L1-L7 | **Free run:** the longest slope, words with endings and prefixes; his best time on the whole mountain. | The season's cup. |

**The race run (boss)** per chapter: the core's chapter test, every passed level of the chapter mixed, at speed, against his best time on that slope (the season's cup: bronze, silver and gold from his own bests). Passing it marks the slope on the map.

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
Every item is an array whose first entry is its kind; `answer(lv, d)` returns the right gate.
| kind | item | right | how checked (`tests/lib/gamesnow.js`) |
|---|---|---|---|
| read | [read, RIGHT word, wrong, wrong] | d[1] | no two gates sound alike (homophone list); each wrong differs by the rung's pattern |
| non | [non, RIGHT made-up word, wrong, wrong, rhyme word] | d[1] | made-up words are not real words; the rhyme word ends with the right word's vowel and ending |
| spell | [spell, RIGHT word, wrong spelling, wrong spelling] | d[1] | the wrong spellings are not real words (a list) and no gate is a homophone |
| swap | [swap, word, from>to, RIGHT, wrong, wrong] | d[3] | the change, made on the word, gives the right word |
| ls | [ls, word, long or short] | d[2] | gates are always long / short; the vowel was checked by hand |
| chop | [chop, word, RIGHT count, wrong, wrong] | d[2] | counted from the word with digraphs as one sound |
| adde | [adde, word, RIGHT, wrong, wrong] | d[2] | right = word + e |
| cloze | [cloze, sentence with _, RIGHT, wrong, wrong] | d[2] | one _; all gates share the base word; only one fits the sentence's time or number |
| ed | [ed, word, t or d or id] | d[2] | the word ends in -ed; id only after t or d |
| oo | [oo, word, moon or book] | d[2] | the word has oo; a hand-checked table |
| oc | [oc, syllable, open or closed] | d[2] | open exactly when the syllable ends in a vowel |
| split | [split, word, RIGHT split, wrong, wrong] or [split, #n, RIGHT word, wrong, wrong] | d[2] | the split joins back into the word; beat counts from a hand-checked table |
Every level has 20+ items, no item twice.

## 9. Voice and pictures (orders)
- **Voice:** words are read aloud by the app voice; single sounds use the app's own sound spellings ("mmm", "sss", "tuh", as in the K lessons). Because single sounds by a computer voice are never perfect, one **recording order** goes with the first pull request: the 44 English sounds, each said alone, slowly, by one man's voice (file names `snow-snd-<sound>.mp3`), for the HoS's account; until it arrives the app voice is used.
- **Pictures (sign runs, from chapter 2 on):** one painted picture per `read` word from chapter 3 on (about 120), ordered by email in the look the HoS picked (Look A, `docs/games/ART-BIBLE.md`); the catalog is searched first.
- **The world:** the kit's 3D world (Look A) when G-KIT is live: snow, pines, ridge, glacier, lake, lanterns, the skier and Reb Nosson. Until then, nothing is drawn for boys (gate 2 waits for the kit).

## 10. Difficulty and progress (all from the core)
Placement ("find my run"), the 70/20/10 picker, misses back at 3 and 8, gentler after two close misses, push mode (gates closer, best time), targets 6 s (Grades 2-3), 5 s (4-5), 4 s (6-8). Levels open by passing the rung before (in the game or the lesson). The slope map fills with poles; "Next time: the Ridge forks"; personal best times per slope; three stars per run.

## 11. Taste list check (gate 1)
1-2 real game, 13+ answers a minute · 3-4 own kind of play (skiing), place (winter mountain), story (a rescue) · 5 a plot that moves only on right gates (poles, sleds) · 6 3D with a flat version (kit) · 7-8 curriculum, every level a rung · 9-11 replaces drills, ladder order, none skipped (section 1) · 12-14 Look A, everything on the slope belongs to the run (gates, poles, sleds, lanterns), nothing tacky · 15 400 not 40: always moving, new scene every 30 s, a new thing to do per slope, best times · 16 section 2 · 17 phonics is game work; reading books stays a lesson · 18 first pull request `hold` · 19 English only, never kriyah.

## 12. "How to do it" boxes (draft, line edited; the page shows them from gate 3)
One box per item kind, with the item's own word filled in where it says <word>. Short lines a weak Grade 2 reader can follow.
| Kind | Steps | Example |
|---|---|---|
| read | Say the word slowly. Touch each sound as you say it. Find the gate with those letters. | ship: sh, i, p. Gate: ship. |
| non | It is a made-up word. Say each sound. Find the letters for each sound. | zat: z, a, t. Gate: zat. |
| spell | Say the word slowly. Think of the rule for this run. Pick the gate that follows the rule. | duck: short u, so ck at the end. |
| swap | Say the first word. Take out the old sound. Put in the new sound. Say the new word. | map, p to t: mat. |
| ls | Does the vowel say its name? Then it is long. If not, it is short. | cake: a says its name. Long. |
| chop | Say the word slowly. Hold up a finger for each sound. sh, ch, th and ck are one sound. | stamp: s, t, a, m, p. 5. |
| adde | Add an e at the end. Now the vowel says its name. | cap + e = cape. |
| cloze | Read the sentence. Is it now, before, or more than one? Pick the ending that fits. | Yesterday: -ed. Jumped. |
| ed | Say the word. Listen to the very end. Do you hear t, d, or id? | jumped ends with t. |
| oo | Say the word. Does oo sound like moon or like book? | food: like moon. |
| oc | Does the part end with a vowel? Then it is open, and the vowel says its name. | go: open. got: closed. |
| split | Find the vowels. Split between the two letters in the middle. Each part has one vowel. | rab-bit. |
