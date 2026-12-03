# G-K2: The Star Chart (design, gate 1, master prompt 2.0)

**Board row:** G-K2 (Chumash words: milim, prefixes and suffixes, shorashim, binyanim, Onkelos words). REVIEW: Kodesh game (HoS).
**My Kingdom island:** The Study Hall (`GK_REGIONS` id `study`, rows G-K1, G-K2); game id `stars`.
**Guide:** Reb Tuvia, the old star-keeper of the Golden City observatory (his own guide; not Reb Ezra or Reb Shimon).
**The look:** Look A, chosen by the HoS for every game (a real 3D world with painted surfaces, `docs/games/ART-BIBLE.md`, G-KIT).

**Where it is:** the observatory is the roof of the Study Hall (the old beis medrash of the Golden City): the boys learn Chumash below, and Reb Tuvia keeps the great star chart above. That is why it is the Study Hall's island.

## The one line (the mechanic)
**The sky is a fixed chart he learns by heart: every constellation is one family of words (the six days of Bereishis, a shoresh family, an ending family, the doers, the binyanim) and every star in it has its own place. A Chumash word rests on the telescope's brass panel; he swings the scope across the sky to the family the word belongs to, then focuses on its star. The star lights and its line joins the constellation.** So each answer is two real decisions in one move: WHERE it belongs (the sort the lessons check) and WHAT it is (the meaning, the root, the ending). The stars never move from their places, round after round, so a boy who has played a week knows that the tree sits low in the Third Day and "their" sits at the tail of the Endings: the chart in the sky becomes the map of his Chumash words. Swap in trivia and it breaks: there is no family to swing to and no place to learn.

**Kodesh (L3).** The Hebrew word stays still on the panel; it never moves, falls, breaks or is shot. Every star that carries Hebrew or Aramaic (a shoresh, a letter, an Onkelos twin) has a fixed place in the sky: it fades in where it lives, never travels, and a wrong pick only dims its halo for a moment. Nothing is ever built from holy letters: when he finds a hidden root letter, the panel simply shows the whole shoresh; in the front-letter items the joined answer is English only ("and a tree"), never Hebrew letters joined on screen. The Root Letters cluster (נ ה י ו) is a ring with י and ה on opposite sides, so no two of its letters side by side ever spell part of a Name (no יה, no יהו); a test checks every letter cluster and every row of stars for it. No pasuk containing any Divine Name, in any form (not even אלקים), is shown, even in part: phrases come only from pesukim with no Name in them. Chapter 1's phrases come only from Bereishis 1:13, 1:15, 1:19, 1:23, 1:30, 2:1 and 2:6 (chapter 3 adds 28:10 and 28:11, the road to Charan) (each checked word by word: no Name in the whole pasuk); its other find and trace items use rows of single words (shown with dots between), and a row is never a pasuk's own words in its own order (a pasuk with a Name, with the Name left out, is still that pasuk). A test checks that every phrase is word for word from a listed pasuk. **For the rebbe:** in Bereishis 1:1 the heavens and the earth are created on the first day; the game follows the L02.02 lesson's own day sort (light, day, night: Day 1; sky: Day 2; land, tree: Day 3: the day each was made or named). Later chapters list their pesukim the same way before their words are written. The pull request lists every word and phrase. Trop is not in this game (HoS 2026-12-03, row G-K3: Torah reading and its tune marks stay a lesson).

## The rungs (copied from the ladder, in its order)
The Chumash ladder is the LK.CHU skills of the curriculum index (`src/CurriculumIndex.js`; `src/Placement.js` reads Lashon Hakodesh subjects from there, `plIdxList_`), in id order. The GAME-PLAN sort (`docs/GAME-PLAN.md` section 3): LK.CHU is **BOTH**: the word half (milim, prefixes and suffixes, shorashim) is the game; the meaning of the pasuk, Rashi and the lesson of the pasuk stay with the rebbe and the lesson. So every word rung from the game's first (LK.CHU.L02.02) to its last (LK.CHU.L08.02) is a level, in order; every rung between them that is about meaning is listed with why it is not.

| # | Skill id | Rung (lesson that teaches it) | Level(s) | In the game? |
|---|---|---|---|---|
| 1 | LK.CHU.L02.02 | First Chumash Words | A1 First words (the lesson's seven: light, day, night, sky, land, a tree, water) | yes |
| 2 | LK.CHU.L02.03 | The ו in Front | A2 The hook ו | yes |
| 3 | LK.CHU.L02.04 | Little Letters in Front | A3 ה ב ל מ in front | yes |
| 4 | LK.CHU.L02.05 | Word by Word | A4 Word by word | yes (a word lit inside a short phrase; let there be, and there was, and said) |
| - | LK.CHU.L02.06 | Who Said to Whom | - | no: who speaks to whom is reading the pasuk (LESSON); its word half is only two words (וַיֹּאמֶר, וַיִּקְרָא), which the game practises with the other talk words where the ladder teaches them (Words 100, level B4) |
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

18 rungs, 24 levels. LK.CHU.L02.01 (Find the Place: finding a place in a sefer) comes before the game's first rung and is a LESSON skill, so the game starts at L02.02. Each level uses only its own rung's words and endings plus earlier rungs' (a Words 200 level may show a ו or a ב in front, never a binyan). Rungs after L08.02 (meforshim, Ramban, Sforno, Sifsei Chachamim) are all LESSON. **Mastery:** LK.CHU is a **BOTH** unit, so (GAME-PLAN section 8, decision 2) the lesson check decides mastery: the game masters nothing (`masters` is empty, like The Word Tower's BOTH unit). It is the rung's practice (the repetition, the fluency) and every answer is evidence under the level's rung for his rebbe and the gap map; its levels hold every check kind of the rung (table below), so a boy who masters a level is ready for the rung's check. The meaning rungs never get a game and keep their practice.


**Two things the GAME-PLAN row lists that are not levels, and why:** sorting trop is Torah reading, which the HoS kept a lesson (2026-12-03, row G-K3). Building the Hebrew pasuk in order would move holy words around the screen (L3) and most pesukim of the early rungs contain the Name; instead, every rung whose check has an **order** question gets a trace item: he lights the stars of a phrase's English meaning in order and the line runs through them (below).

## The sky: the constellations (fixed places, one family each)
| Chapter | Ladder stretch | Constellations in his sky (each a family) | The new thing to DO |
|---|---|---|---|
| 1 The Six Days | L02.02-L02.05 (A1-A4) | six constellations east to west in the order of the days, each holding what was **made or named** on that day, as the L02.02 lesson sorts them: Day 1 (light, day, night), Day 2 (sky), Day 3 (land, a tree); Days 4-6 dim (their words are taught on later rungs and light them in chapter 2); **The Waters** along the horizon, mirrored in the lake (water); the **little front letters** (ו and; ב in; ל to; מ from; ה the) near the pole; from A4 two small lamps, **What was said** (let there be) and **What happened** (and there was), the L02.05 lesson's own sort. Every word and English piece in a level is one its rung's lesson (or an earlier one) teaches with that meaning (a test holds the taught list) | **Aim and focus:** swing to the day the word was made or named on, then its star. A2-A3: first swing to the front letter's star (the little cluster), and the scope runs on to the word's star: one move, two stars, read as "and / a tree". A4: a phrase on the panel with one word lit, and the said/happened lamps. |
| 2 Root Lights | L03.01-L03.07 (B1-B5) | **The Roots** constellation: one star per shoresh the L03.01 lesson teaches (say אמר, call קרא, create ברא), each star showing its three letters and its meaning; **the Tails** (his or its, them or their, her or its: the L03.02 lesson's hook, box and dot tails); **the Two Times** on the brass time-ring beside the scope, not in the sky (it happened, let it be: the L03.03 lesson's sort); Day 2 gains a sky dome, Day 3 fruit and a seed, Day 4 lights in the sky, and a small **Numbers** cluster (one). Each level's panel question ("Swing to its root", "Swing to its tail", "Turn the ring to its time", "Where does it live?") makes one right family per word in that level (a test checks it). B5 is the chapter's boss night: recall only, the whole sky up | **Trace to the root:** swing to the word's shoresh family; the line of light runs from the panel to its root. B2: the ending's star in the Endings. B3: the scope's brass ring turns to one of the Two Times. |
| 3 The Long Watch | L04.02-L04.07 (C1-C5) | **the Doers** (I, you, he, she, we, they), more Endings (my, our, your, your-all), the Caravan words (family, home, road, city, food) | **Who tells it:** a new first step: the word's front letters and its last letters glow on the panel as two lenses (nothing moves; only the light changes); he taps the lens that tells who is doing it (the front: it will happen; the end: it happened), then swings to the doer's star. C3-C5: the stars carry no little pictures any more; he finds each by its place alone. |
| 4 The Mishkan Sky | L05.03-L06.06 (D1-D6) | **the Menorah** (Mishkan things, gold) and **the Altar** (korbanos, white); root families with a weak letter; a small **Root Letters** cluster (נ, ה, י, ו) | **The hidden letter:** the word's shoresh has a letter that dropped out; he aims at that letter's fixed star, and the panel shows the whole shoresh. |
| 5 The Two Lamps | L07.03-L08.02 (E1-E2) | **the five binyan lamps** (kal, nifal, piel, hifil, hispael), each its own colour; **the Onkelos lamp**, every pasuk word paired with its Aramaic twin | **Colour of the binyan:** swing to the lamp of the word's binyan, then the meaning that binyan gives. E2: from the pasuk word to its twin in the Onkelos lamp. |

No constellation is a zodiac sign or named for one; every name is from Chumash or the story.

**Chapter goals and boss rounds.** Every chapter has its own round goal and its own boss round (the core's chapter test: mixes only the levels of that chapter he has passed, at speed, 20 stars, no pictures on the stars):

| Chapter | Round goal | Boss round |
|---|---|---|
| 1 The Six Days | L02.02-L02.05 (A1-A4) | six constellations east to west in the order of the days, each holding what was **made or named** on that day, as the L02.02 lesson sorts them: Day 1 (light, day, night), Day 2 (sky), Day 3 (land, a tree); Days 4-6 dim (their words are taught on later rungs and light them in chapter 2); **The Waters** along the horizon, mirrored in the lake (water); the **little front letters** (ו and; ב in; ל to; מ from; ה the) near the pole; from A4 two small lamps, **What was said** (let there be) and **What happened** (and there was), the L02.05 lesson's own sort. Every word and English piece in a level is one its rung's lesson (or an earlier one) teaches with that meaning (a test holds the taught list) | **Aim and focus:** swing to the day the word was made or named on, then its star. A2-A3: first swing to the front letter's star (the little cluster), and the scope runs on to the word's star: one move, two stars, read as "and / a tree". A4: a phrase on the panel with one word lit, and the said/happened lamps. |
| 2 Root Lights | 6 in a row draws a root family's full branch | **The Great Tree:** every root family of the chapter, no misses twice on one root |
| 3 The Long Watch | no lantern left dark: every miss fixed later in the round | **The Night Watch:** 20 words, the who-lens first every time, at speed |
| 4 The Mishkan Sky | 8 in a row lights a branch of the Menorah | **The Lit Menorah:** all seven branches, Mishkan, korbanos and hidden letters mixed |
| 5 The Two Lamps | 10 in a row: both lamps burn full | **The Whole Chart:** every binyan and every Onkelos twin of the chapter |

**Fit on a small screen.** At most 6 constellations in view at once; at most 8 stars in a family. The swing zooms the scope onto the one family, so its stars fill the view: star words at least 22 px on a 390 px phone, the Hebrew word on the panel at least 48 px (B4), 64 px at 1366x768.

## Item kinds: what he does, and how each answer is checked
Every item has ONE right answer string (`answer(lv, d)`); the server re-checks it and refuses an item not in its level. Banks are written from the rung's own lesson (`src/OneBiteDataKodesh.html`, `packs/KodeshMore.html`: its pairs, sorts and word lists), so the game and the lesson agree word for word; each meaning is checked against the lesson and a standard Chumash translation; tests prove each item has one right star, no distractor is also right, every family holds the item, and no phrase contains any form of a Divine Name.

| Kind | What he does | Right answer |
|---|---|---|
| **aim** (sort + meaning) | swing to the family, focus the star | the star's text (meaning, root, ending, doer, binyan meaning, twin); a wrong family is a miss |
| **front** (A2, A3, later mixed in) | the front letter's star, then the word's | the joined meaning ("and the land") |
| **lit** (word in a phrase) | a short phrase on the panel, one word lit; aim at its star | that word's meaning |
| **find** (spotall) | the panel shows a phrase and the sky asks "light every star of a word that means ... / ends with ..."; the phrase's own words are fixed stars in a small row of the sky; he lights every one that fits, then "Done" | the set of positions, as a string ("1,3") |
| **trace** (order) | a phrase on the panel; its English meanings are stars; he lights them in English order and the line draws through them | the meanings in order, joined |
| **recall** (type) | the stars of that family show no words, only their places; he must know where the meaning lives, then the star names itself | the star's text |
| **count** (type, a number) | "how many words here start with the flip / end with the I-did ending?" on the number pad | the number |
| **hidden** (D4) | aim at the dropped root letter's star, then the place it dropped from on the brass root-ring (first, middle or last letter) | the letter and the place ("נ|first") |
| **name the binyan** (E1) | swing to the lamp of the binyan, no meaning step | the binyan's name |

## Each rung's check-question kinds, and the level items that cover them (Part 1, item 5)
Check kinds from the curriculum index. sort = the aim's first step (the family); mc and pairs = aim; spotall = find; order = trace; type = recall or count.

| Rung | Check kinds | Level | Covered by |
|---|---|---|---|
| L02.02 | sort, pairs, order, spotall, mc | A1 | aim (the day it was made = the lesson's "made on day one, or day three?"), trace ("put them in the order Hashem made them": light the day constellations' stars in day order), find |
| L02.03 | pairs, order, sort, spotall, mc | A2 | front, aim, trace ("the third word: put its meaning in order": and / the / land), find (every word with the hook ו) |
| L02.04 | mc, pairs, order, sort, spotall | A3 | front, trace, find, aim (sort by front letter) |
| L02.05 | mc, pairs, order, sort, spotall | A4 | lit, trace ("build the start in English"), find, aim |
| L03.01 | mc, pairs, order, type, spotall | B1 | aim (root family), find (the word with the separate root), recall, trace (the steps: cover the front, cover the end, the three left: three fixed step stars lit in order) |
| L03.02 | mc, pairs, order, type, spotall | B2 | aim (Endings), trace (the first words in English order), recall, find |
| L03.03 | mc, sort, type, spotall, order, pairs | B3 | aim (Two Times = the sort "flip or no flip"), count ("how many words start with the flip?"), find, trace |
| L03.07 | mc, pairs, spotall, order, type, sort | B4, B5 | aim, find ("every word for an animal"), trace, recall |
| L04.02 | sort, pairs, spotall, type, mc, order | C1 | aim (our / their / your-all), find ("every word that ends with ..."), recall, trace |
| L04.03 | sort, pairs, spotall, type, mc, order | C2 | aim (Doers, past or future side = the sort), find ("every word with the I-did ending"), count, trace |
| L04.04 | sort, pairs, spotall, type, mc, order | C3 | aim, find, recall, trace |
| L04.07 | sort, pairs, spotall, type, mc, order | C4, C5 | aim (family / time / number = the sort), find ("every word that means I or me"), recall, trace |
| L05.03 | pairs, sort, type, spotall, order, mc | D1, D2 | aim (Menorah or Altar = the sort), recall, find, trace |
| L06.01 | pairs, order, type, spotall, sort, mc | D3 | aim (root family), trace (the steps for reading a new word), recall, find |
| L06.02 | sort, spotall, pairs, order, type, mc | D4 | hidden (= the sort "by the letter that is hiding", and its second step the sort "where did a letter drop out?"), find ("every word whose shoresh lost a נ or a ה"), recall, trace |
| L06.06 | pairs, spotall, sort, type, order, mc | D5, D6 | aim, find, recall, trace |
| L07.03 | spotall, sort, pairs, type, mc | E1 | name the binyan (= the sort into binyanim), aim (its meaning), find, recall |
| L08.02 | pairs, spotall, sort, type, order, mc | E2 | aim (the twin), find ("the two Onkelos words for ..."), recall, trace |

Each level's items: about half aim, the rest spread over its other kinds, so a round of 20 meets every kind of its rung (a test checks each level's kinds against this table).

**Trace items say which order:** "in the order Hashem made them" (chapter 1 day traces) or "in English order" (phrases); the voice reads that line with the item. **For the rebbe:** in A3, לָאוֹר is drilled as "to the light" (a front-letter drill); in Bereishis 1:5 it marks what was named. **Phrase lamps.** A lit or trace item's English pieces ("and the land", "were finished") are a row of small lamps under the panel for that phrase only; the fixed sky holds only the word families. **The number pad** for count items is the core's pad on the brass panel, not in the sky. **The step-ring.** Order items about steps ("cover the front, cover the end, the three left", L03.01, L06.01) are not stars: they are on Reb Tuvia's brass step-ring beside the scope, a plain instrument with English labels only, so the sky holds only words.

## The story (a plot that moves only when he answers)
The great star chart above the Study Hall guided every traveller home: the families who go up to Yerushalayim for Yom Tov read their road by it. One winter its ink faded and the roads went dark. **Reb Tuvia**, the old star-keeper, still has the brass telescope; every word of Chumash a boy truly knows lights one star again. Each round lights one stretch of road for a family on the way; each chapter's sky, finished, brings one group home in time for a Yom Tov (chapter 1 for Pesach, 2 for Shavuos, 3 and 4 for Sukkos, 5 the whole chart for the coming year). Opening: 8 seconds, skippable. A story moment per chapter: 12 seconds, skippable, read aloud, on the map screen. "Next time: ..." names the next stars.

The shape is a guide's job, not a delivery: nothing is carried and no clock runs out; the chart itself is the goal, and the travellers are who it is for. Why stars: a word of Torah is a light that shows the way; a boy who knows his words finds his own way in a Chumash. Nothing on screen is decoration: the chart he fills IS his vocabulary, and the travellers' lanterns are his rounds.

## How it differs from every live and claimed game
| Game | Kind of play | Place | Story shape |
|---|---|---|---|
| The Sky Bridges (live) | building a stone path | mountain bridges | a climb |
| The Word Tower (live) | a lock-and-key escape room: a fresh ring of 3-4 key tiles for each lock, tap one | an indoor clockwork tower | waking a building room by room |
| The Harbour Pilot (G-E1X) | steering a boat | a harbour | deliveries for Shabbos |
| The Switch Yard (G-E3) | switching train cars onto tracks | a railway station | keeping a timetable |
| Snowline (G-E2) | skiing through gates | a winter slope | a race for the cup |
| The Case Files (G-E4) | fixing clues | a town | solving a case |
| **The Star Chart** | **learning a fixed sky by heart: swing a telescope to the word's family, then its star; trace, light-every, recall by place** | **the observatory on the Study Hall roof, and the night skies over the road to Yerushalayim** | **charting a sky that guides others home in time for Yom Tov** |

The Word Tower deals new choices every lock and never asks where a word belongs; here the choices never move (they are the same sky every night), every answer is first a sort into a family and then a pick inside it, and the memory of WHERE each word lives is part of the skill (recall items have no words on the stars at all).

## The scenes (at least 8, about 30 seconds each, the director never repeats an order)
The scope stays on the roof: from the roof he watches each stretch of the road through it (it sees far), and the sky above that stretch is the chart he lights for the travellers. the upper 60% of the screen is always clear sky (the field he aims at), the lower part shows where the travellers are:
1. **The observatory roof** above the Study Hall, the Golden City at dusk, the brass scope.
2. **Inside the great dome**: the dome's wide slit is opened fully, framing the whole sky band; the chart table glows below.
3. **The olive hills**: the travellers' wagons on a winding road.
4. **The lake crossing**: a ferry; the stars he lights also shine in the still water.
5. **The desert camp**: tents and a low fire, the sharpest sky.
6. **The mountain pass**: snow on the peaks, the road switching back.
7. **The roadside inn**: the wagons resting in a stone courtyard, a lamp in the window.
8. **The vineyards**: a watchman's tower.
9. **The city gate at first light** (the round's end): the travellers arrive; the stars he lit fade into dawn.
Each scene changes the light (moonrise, clear desert night, mist low on the lake) and the horizon the constellations rise over. Something new at least every 15 seconds, always with meaning: a lit star draws its line into its constellation; a traveller's lantern moves one bend on; a bank of cloud clears a new patch of the chart.

## One round, second by second (Grade 4, level C4, Words 200)
- 0-2 s: the roof; Reb Tuvia: "Tonight, the road through the olive hills." Goal pill: "Light 20 stars."
- 2 s: **אִישׁ** settles on the brass panel, big (64 px); the voice says "Where does it live?" at once. The whole chapter sky is already up (every star fixed in its place), so there is no waiting for choices.
- He swings (tap the constellation, or drag, or arrows then Enter): the scope glides to The Caravan's family stars (300 ms); he taps "a man". Within 100 ms the star brightens, a soft chime, its line joins the constellation; a traveller's lantern moves one bend.
- The next word is on the panel at once. A new word (first time he meets it) has its family's stars read aloud as he reaches them; otherwise nothing is read but the question (he can tap the speaker to hear the stars).
- A miss: the star he chose dims softly; the right star glows; the panel shows WHY for 2 seconds (the word with its shoresh letters or front letter marked, its family and meaning); the word comes back 3 and 8 words later.
- About every 30 s (6-8 words) the director moves to the next scene (a 1-second pan along the road; the next word is already on the panel, B1).
- 20 stars (push mode 30): the travellers reach the gate at dawn; end card: stars (1-3), the server's money, "Next time: the Caravan's last three stars."
**Voice first (B5):** the word lands with the question spoken at once ("אִישׁ: where does it live?"; if the Hebrew is not recorded yet: "Where does this word live?"). There is never a timer, so he is never made to answer before the voice is done; a boy who knows it may answer while it speaks. The star words are read aloud the first night he meets a family, and on request (the speaker button).
**Timing:** word up and spoken 0-1 s; swing 0.3 s; read and tap 1.5-2.5 s; light 0.3 s: 3-4 s a word = **15-20 answers a minute** for aim items once he knows the sky (12-15 the first night), 10-12 for trace and find items, which are a quarter of a round: **14-17 a minute** overall at Grade 4 average. Floor 12 (B1). The gate-4 boys measure it.

## Difficulty and spacing
All from the core: placement ("find my stars": a few words per level until he slows or misses), the 70/20/10 picker, misses back 3 and 8 later, easier after two misses close together (that family's stars get their little pictures back), push mode. Distractors are the real mistakes: the neighbour star in the same family (water and heaven, a man and a woman, his and their), the next family over (past and future, kal and piel), always from his level or earlier rungs.

## Progress he can see
The great chart at the top of his map: the five skies, lit stars bright, the one he is on drawn in faint lines, filling in as he masters levels (the server's two-day rule). The road to Yerushalayim along the bottom, the travellers' wagons where his chapters have brought them. Personal best per level; three stars per round; "Next time: ..." every visit. New skies open by mastery only.

**Little pictures on the stars** (chapters 1-2 only, and after two misses): small painted icons from the art library (a tree, water, a lamp, a tent), never any text in them (L4); from chapter 3 the stars show only their words (and in recall items, nothing).

## Flat version, reduce motion, Chromebooks
Flat: the sky is one painted 2D layer with the stars drawn in code; no camera swing (the chosen star simply brightens). Reduce motion: no pans, scenes cross-fade. 3D from the kit (G-KIT, `web/vendor/` three.js), its director and voice. Own files under 3 MB.


## What a boy can do after 8 minutes
Read 20-30 more Chumash words of his rung at sight, with their front letters and endings, and say which family each belongs to, without stopping to ask (measured: his first-try accuracy on the level's words at the start and end of the 8 minutes).

## Open
- HOS QUESTION (in the pull request): the Hebrew words read aloud: Ashkenazi recordings (the G-K3 recording list), or no read-aloud of the Hebrew word until they exist (the question and the English stars are read aloud)?
- The kit's ladder check (B11) must read the Lashon Hakodesh ladder from the curriculum index (as `plIdxList_` does), since `src/Placement.js` has no LK list of its own: a kit change (G-KIT).
- Mishnah and Gemara words (LK.MSH, LK.GEM, the board row's second half): a later sky (chapter 6 on), its own update of this page, after chapter 1 passes gate 6.
