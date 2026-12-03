# G-K2: The Star Chart (design, gate 1, master prompt 2.0)

**Board row:** G-K2 (Chumash words: milim, prefixes and suffixes, shorashim, binyanim, Onkelos words). REVIEW: Kodesh game (HoS).
**My Kingdom island:** The Study Hall (`GK_REGIONS` id `study`, rows G-K1, G-K2); game id `stars`.
**Guide:** Reb Tuvia, the old star-keeper of the Golden City observatory (his own guide; not Reb Ezra or Reb Shimon).
**The look:** Look A, chosen by the HoS for every game (a real 3D world with painted surfaces, `docs/games/ART-BIBLE.md`, G-KIT).

## The one line (the mechanic)
The Hebrew word rests still and big on the telescope's brass panel; above, three or four stars rise, each holding a meaning (or a shoresh, an ending, a time, a binyan, an Onkelos twin); **he swings the telescope onto the star that holds the right one, and the star lights and joins the chart**. The answer IS the aim: the chart in the sky is exactly the words he knows. Swap in trivia and there is no chart: every star is a word of Chumash, every constellation a family of words he learned on the ladder.

Kodesh (L3): the Hebrew word never moves, falls, breaks or is shot. It stays on the panel; only the telescope moves, and only the meaning stars light. A wrong star fades softly. No pasuk with any Divine Name is ever shown (not even as אלקים): word-in-context items use short phrases from pesukim cut so no Name is in them, and the list of every word and phrase goes in the pull request.

## The rungs (copied from the ladder, in its order)
The Chumash ladder is the LK.CHU skills of the curriculum index (`src/CurriculumIndex.js`; `src/Placement.js` reads Lashon Hakodesh subjects from there, `plIdxList_`), in id order. The GAME-PLAN sort (`docs/GAME-PLAN.md` section 3): LK.CHU is **BOTH**: the word half (milim, prefixes and suffixes, shorashim) is the game; the meaning of the pasuk, Rashi and the lesson of the pasuk stay with the rebbe and the lesson. So every word rung from the game's first (LK.CHU.L02.02) to its last (LK.CHU.L08.02) is a level, in order; every rung between them that is about meaning is listed with why it is not.

| # | Skill id | Rung (lesson that teaches it) | Level(s) | In the game? |
|---|---|---|---|---|
| 1 | LK.CHU.L02.02 | First Chumash Words | A1 Light and sky, A2 Land and sea | yes |
| 2 | LK.CHU.L02.03 | The ו in Front | A3 The hook ו | yes |
| 3 | LK.CHU.L02.04 | Little Letters in Front | A4 ב ל כ מ ה in front | yes |
| 4 | LK.CHU.L02.05 | Word by Word | A5 Word by word | yes (a word lit inside a short phrase, its meaning) |
| - | LK.CHU.L02.06 | Who Said to Whom | - | no: who is speaking is reading the pasuk (LESSON) |
| 5 | LK.CHU.L03.01 | שֹׁרֶשׁ to Meaning | B1 Root lights | yes |
| 6 | LK.CHU.L03.02 | His, Her, Their | B2 Tails: his, her, their | yes |
| 7 | LK.CHU.L03.03 | Future Form, Past Meaning | B3 The flip ו | yes |
| - | LK.CHU.L03.04 | Translate a Familiar Pasuk | - | no: the meaning of a pasuk (LESSON) |
| - | LK.CHU.L03.05 | Tell the Perek | - | no: telling the story (LESSON) |
| - | LK.CHU.L03.06 | Events in Order | - | no: the story's order (LESSON) |
| 8 | LK.CHU.L03.07 | Chumash Words 100 | B4 Words 100 (1), B5 Words 100 (2) | yes |
| - | LK.CHU.L03.08 | Answer From the Pasuk | - | no: answering from the pasuk (LESSON) |
| - | LK.CHU.L04.01 | Break a Pasuk | - | no: the parts of a pasuk and what they say (LESSON) |
| 9 | LK.CHU.L04.02 | All the Endings | C1 All the endings | yes |
| 10 | LK.CHU.L04.03 | Who Is Doing It | C2 Who is doing it | yes |
| 11 | LK.CHU.L04.04 | Familiar Words Alone | C3 Words alone | yes |
| - | LK.CHU.L04.05 | Pasuk Then Rashi | - | no: Rashi (LESSON) |
| - | LK.CHU.L04.06 | How Pesukim Connect | - | no: meaning across pesukim (LESSON) |
| 12 | LK.CHU.L04.07 | Chumash Words 200 | C4 Words 200 (1), C5 Words 200 (2) | yes |
| - | LK.CHU.L05.01 | Find Any Pasuk | - | no: finding a place in a sefer (LESSON) |
| - | LK.CHU.L05.02 | A Full Aliyah | - | no: reading a whole aliyah (LESSON) |
| 13 | LK.CHU.L05.03 | Mishkan and Korbanos Words | D1 Mishkan words, D2 Korbanos words | yes |
| - | LK.CHU.L05.04 | The Mitzvah in the Pasuk | - | no: the mitzvah a pasuk teaches (LESSON) |
| - | LK.CHU.L05.05 | Repeated Sections | - | no: comparing sections (LESSON) |
| - | LK.CHU.L05.06 | Summarise a Section | - | no: summarising (LESSON) |
| 14 | LK.CHU.L06.01 | New Pesukim With שָׁרָשִׁים | D3 Find the shoresh | yes |
| 15 | LK.CHU.L06.02 | שָׁרָשִׁים Missing a Letter | D4 The hidden letter | yes |
| - | LK.CHU.L06.03 | Bamidbar and דְּבָרִים | - | no: what the sefer tells (LESSON) |
| - | LK.CHU.L06.04 | Count the Mitzvos | - | no: the mitzvos in a section (LESSON) |
| - | LK.CHU.L06.05 | Who Is Speaking | - | no: who speaks in the pasuk (LESSON) |
| 16 | LK.CHU.L06.06 | Chumash Words 400 | D5 Words 400 (1), D6 Words 400 (2) | yes |
| - | LK.CHU.L07.01 | Every Rashi on a Section | - | no: Rashi (LESSON) |
| - | LK.CHU.L07.02 | A Perek in His Own Words | - | no: explaining (LESSON) |
| 17 | LK.CHU.L07.03 | The בִּנְיָן Tells the Meaning | E1 Binyan colours | yes |
| - | LK.CHU.L07.04 | Cross-References | - | no: meaning across the Torah (LESSON) |
| - | LK.CHU.L07.05 | Themes of a Parsha | - | no: themes (LESSON) |
| - | LK.CHU.L08.01 | Prepare a Perek Alone | - | no: preparing a perek (LESSON) |
| 18 | LK.CHU.L08.02 | Onkelos Alongside | E2 Onkelos twins | yes |

18 rungs, 25 levels. Each level uses only its own rung's words and endings plus earlier rungs' (a Words 200 level may show a ו or a ב in front, never a binyan). Rungs after L08.02 (meforshim, Ramban, Sforno, Sifsei Chachamim) are all LESSON. **Mastery:** every rung in the table is a word rung, so the game `masters` it (the game IS its practice once live); the meaning rungs never get a game and keep their practice.

**Mishnah and Gemara words** (board row's second half, LK.MSH, LK.GEM): a later chapter set (chapter 6 on), its own design page update, after this game's first chapter passes gate 6. Not in this first build.

## The chapters: stretches of the ladder, each with a new thing to DO
A chapter is one stretch of the Chumash ladder and one constellation of the great chart. The boss round (the core's chapter test) mixes the chapter's passed levels at speed.

| Chapter | Ladder stretch | Constellation | The new thing to DO |
|---|---|---|---|
| 1 First Lights | L02.02-L02.05 (levels A1-A5) | The Lamp (the first lights of Bereishis) | **Aim:** swing the scope onto the meaning star. From A3, the word on the panel has its front letter lit gold, and the meaning stars are whole phrases ("and the land", "in the beginning"): he must read the front letter AND the word. |
| 2 Root Lights | L03.01-L03.07 (B1-B5) | The Tree (roots and branches) | **Trace to the root:** the word's star sits in a small cluster; he aims at the **root star** (three letters, its meaning beside it) the word grows from, and a line of light runs from the word to its root. B2 adds **double stars** (a tail: his, her, their); B3 the **time dial** (the scope's brass ring turns to "it happened" or "it will happen": he aims at past or future). |
| 3 The Long Watch | L04.02-L04.07 (C1-C5) | The Caravan | **Doers:** the word is a planet with moons; each moon is a doer (I, you, he, we, they); he aims at the moon that is doing it. C3-C5: **words alone**, no picture help on the stars from the second try on. |
| 4 The Mishkan Sky | L05.03-L06.06 (D1-D6) | The Menorah | **Hidden letter:** a shoresh star burns with one letter dim (נ, ה, י dropped); he aims at the letter star that completes it, then the meaning lights. D1-D2: **sort by light**: Mishkan things burn gold, korbanos burn white; he aims at the right half of the sky. |
| 5 Twin Stars | L07.03-L08.02 (E1-E2) | The Twins | **Colour of the binyan:** the same shoresh shines in different colours (kal, nifal, piel, hifil, hispael); he aims at the meaning that colour gives. E2: **twin stars:** a pasuk word and its Onkelos twin; he aims at the Aramaic twin. |

## The story (a plot that moves only when he answers)
The great star chart of the Golden City guided every traveller home: the families who go up to Yerushalayim for Yom Tov read their road by it. One winter the chart's ink faded, and the roads went dark. **Reb Tuvia**, the old star-keeper, still has the brass telescope; every word of Chumash a boy truly knows lights one star again. Each round lights one road-stretch for a family on the way; each chapter's constellation, finished, brings one group home in time for a Yom Tov (chapter 1 for Pesach, 2 for Shavuos, 3 and 4 for Sukkos, 5 the whole chart for the coming year). Opening: 8 seconds, skippable. A story moment per chapter: 12 seconds, skippable, read aloud, on the map screen. "Next time: ..." names the next constellation.

Why stars: a word of Torah is a light that shows the way; a boy who knows his words can find his own way in a Chumash. It is not decoration: the chart he fills IS his vocabulary.

## How it differs from every live and claimed game
| Game | Kind of play | Place | Story shape |
|---|---|---|---|
| The Sky Bridges (live) | building a stone path | mountain bridges | a climb |
| The Word Tower (live) | lock-and-key escape room, tap a key tile | an indoor clockwork tower | waking a building room by room |
| The Harbour Pilot (G-E1X) | steering a boat | a harbour | deliveries for Shabbos |
| The Switch Yard (G-E3) | switching train cars onto tracks | a railway station | keeping a timetable |
| Snowline (G-E2) | skiing through gates | a winter slope | a race for the cup |
| The Case Files (G-E4) | fixing clues | a town | solving a case |
| **The Star Chart** | **aiming a telescope from a still place** (nothing he controls travels); lining up, tracing roots, turning a dial | **an observatory roof and night skies over the road to Yerushalayim** | **charting a sky that guides others home in time for Yom Tov** |

No other game aims. The Word Tower also asks for a word's meaning, but by trying keys in a lock (tap a tile); here the meanings are stars spread over the sky, the scope swings to them (drag, arrows or a tap that swings it), and each chapter adds a new kind of aim (root line, double star, time dial, moons, hidden letter, colour, twin).

## The scenes (at least 8, each about 30 seconds, the director never repeats an order)
The scope stays on the roof; each scene is the sky over a different stretch of the road, seen through it (the lower third of the screen shows where the travellers are, the sky above is the play field):
1. **The observatory roof**, Golden City at dusk, domes and the brass scope.
2. **Inside the great dome**, the slit opening on the sky, the chart table lit by a lamp.
3. **The olive hills**, the travellers' wagons on a winding road.
4. **The lake crossing**, a ferry under the stars, the sky mirrored in still water.
5. **The desert camp**, tents and a fire, the sharpest stars.
6. **The mountain pass**, snow on the peaks, the road switching back.
7. **A sukkah roof** (chapters 3-4): the schach with the stars showing through.
8. **The vineyards at night**, a watchman's tower.
9. **The city gate at first light** (the round's end): the travellers arrive; the stars he lit fade into dawn.
Each scene changes the sky's look (moonlight, aurora-calm haze, clear desert sky) and how the stars rise (from behind a peak, reflected in the lake first). Something new at least every 15 seconds, always with meaning, never a gimmick: a star he lit draws its line to the constellation; a traveller's lantern moves one bend on; a cloud bank clears a new patch of sky.

## One round, second by second (Grade 4, level C4, Words 200)
- 0-2 s: the roof; Reb Tuvia: "Tonight, the road through the olive hills." The goal pill: "Light 20 stars."
- 2 s: the word **אִישׁ** settles on the brass panel, big (64 px), and the voice starts: "Which star holds its meaning?" (Hebrew read-aloud from recordings when G-K3's recordings exist; until then the word is shown, and the voice reads the English frame and each meaning as its star rises).
- 2-5 s: four stars rise one by one, each meaning said as it rises ("a man", "a woman", "a son", "a brother"). He may aim from the first star; B5: the voice starts 3 seconds before the last star is up.
- He swings the scope (tap a star, drag, or arrows then Enter/space): within 100 ms the star brightens, a soft chime, a line of light draws it into the Caravan; a traveller's lantern moves one bend.
- Next word at once (no empty wait). A miss: the star he chose fades softly; the right star glows, and the panel shows WHY for 2 seconds (the word with its shoresh letters marked and its meaning; for a front letter or an ending, that letter coloured with its meaning); the word comes back 3 and 8 words later.
- About every 30 s (6-8 words) the director moves to the next scene (a 1-second pan along the road; the next word is already on the panel, B1).
- 20 stars (push mode 30): the travellers reach the gate at dawn; end card: stars (1-3), the server's money, "Next time: the Caravan's last three stars."
**Answers per minute:** 14-18 for single words (Grade 4 average), 12-14 for phrases, roots and the dial. Floor 12 (B1, word game).

## Difficulty and spacing
All from the core: placement ("find my star": a few words per level until he slows or misses), the 70/20/10 picker, misses back 3 and 8 later, easier after two misses close together, push mode. Inside the game: distractor stars are built to catch the real mistake (water and heaven, a man and a woman, his and their, past and future, the same shoresh in another binyan), always from his level or earlier rungs.

## Progress he can see
The great chart at the top of his map: five constellations, lit stars bright, the one he is on drawn in faint lines, its stars filling in as he masters levels (server's two-day rule). The road to Yerushalayim along the bottom, the travellers' wagons where his chapters have brought them. Personal best per level; three stars per round; "Next time: ..." every visit. New constellations open by mastery only.

## Every item kind, and how its answer is checked
Every item is a Hebrew word (or short phrase) with ONE right star; the bank is written from the rung's own lesson (`src/OneBiteDataKodesh.html`, `packs/KodeshMore.html`: the lesson's pairs, sorts and word lists), so the game and the lesson agree word for word. `answer(lv, d)` returns the right star's text; the server re-checks every answer and refuses an item not in its level.

| Item kind | Levels | The right star | How the answer is checked |
|---|---|---|---|
| meaning | A1, A2, B4, B5, C3, C4, C5, D1, D2, D5, D6 | the English meaning | the lesson's own pair; each checked by me against the lesson and a standard Chumash dictionary; a test proves no two words in a level share a meaning star and no distractor is also right |
| front letter | A3, A4 | the meaning with the front letter ("and the land", "in the beginning") | the letter's meaning (ו and, ב in/with, ל to/for, כ like, מ from, ה the) joined to the word's meaning; a test rebuilds each from the two parts |
| word in a phrase | A5 | the lit word's meaning | the phrase is cut from a pasuk with no Divine Name (a test greps every phrase for every Name form); the lit word's meaning from the lesson |
| root | B1, D3 | the shoresh (three letters) with its meaning | a test checks the shoresh's letters all appear in the word in order (or the hidden-letter rule for D4) |
| tail | B2, C1 | his / her / their / our / your | a table of endings; a test checks every word ends with its ending's letters |
| time dial | B3 | it happened / it will happen | the flip ו (וַיּ / וַתּ before a future form) or not; a test checks the form |
| doer | C2 | I / you / he / she / we / they | the prefix or ending table; a test checks the letters |
| hidden letter | D4 | the missing root letter (נ ה י ו) | the lesson's sorts; a test checks the word plus the letter makes the shoresh |
| sort by light | D1, D2 | Mishkan thing or korban | the lesson's sort |
| binyan colour | E1 | the meaning that binyan gives | the lesson's eight words; checked against the binyan's form |
| Onkelos twin | E2 | the Aramaic twin word | the lesson's pairs (Onkelos on those pesukim) |

**The same finish line as the lesson (Part 1, item 5):** each rung's check-question kinds (curriculum index) are covered: mc and pairs by "meaning" and the rung's own star kind; sort by the sort-by-light, time-dial and tail kinds (two or three halves of the sky); spotall and "find in a pasuk" by "word in a phrase" (the phrase's words are on the panel, he aims at the meaning of the lit one, and in the boss round he picks which of the phrase's words means the star he is given); type by a 3-letter shoresh star he builds from letter stars (D3, D4); order ("the steps for finding a root", "the start in English") is a lesson skill, not a word skill: the boss round's root items follow the same steps (cover the front letters, cover the ending, the three left), and the review card shows the steps. The reviewer checks this table against each rung's check questions.

## Flat version, reduce motion, Chromebooks
Flat: the sky is one painted 2D layer with the stars drawn in code; no camera swing (the chosen star simply brightens). Reduce motion: no pans, scenes cross-fade. 3D from the kit (G-KIT, `web/vendor/` three.js), its director and voice. Own files under 3 MB.

## What a boy can do after 8 minutes
Read 20-30 more Chumash words of his rung at sight, with their front letters and endings, without stopping to ask (measured: his first-try accuracy on the level's words at the start and end of the 8 minutes).

## Open
- HOS QUESTION (in the pull request): the Hebrew words read aloud: Ashkenazi recordings (the G-K3 recording list), or shown without read-aloud of the Hebrew word until they exist (the English frame and meanings are read aloud)?
- The kit's ladder check (B11) must read the Lashon Hakodesh ladder from the curriculum index (as `plIdxList_` does), since `src/Placement.js` has no LK list of its own: a kit change (G-KIT), noted on its row.
