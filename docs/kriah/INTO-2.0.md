# Kriyah Kingdom into 2.0: one Kriyah course for K-1 (seat ONE-COURSE)

**What the HoS asked (his words, 2026-12-18):** Kriyah Kingdom, "the most complete one, the one with lessons and games", is THE
Kriyah course for K-1 in 2.0. The 2.0 K Kriyah (Units 1-10) folds into it: whatever it has that Kingdom lacks moves over; nothing is lost.
Live boys are never sent back and never lose progress.

Sources read: `v2/app/k-kriyah/` (branch `claude/v2-all`, the same as live), its two unmerged branches (`claude/v2-k-kriyah-new-games`:
Memory Match, Sound Hopscotch; `claude/v2-k-kriyah-unit10`: Unit 10 spoken lines; `claude/k-clarity-wip/review-kriyah`: clarity round 7),
`v2/app/royal/k1.js` (branch `claude/royal-road`), `docs/LESSON-STAGE.md`, and Kriyah Kingdom on `claude/kriyah-system`
(`course.js`, `gate.js`, `store.js`, `say.js`, `BLUEPRINT.md`, `ONE-LADDER.md`).

## 1. The one fact that shapes the plan

Kingdom's plan (BLUEPRINT section 1, decided): **"Alone, he gets only warm-ups a computer can check without listening ... Warm-ups never
count as reading and never move him up the ladder."** A Kingdom lesson needs someone sitting with him who listens and taps.
The 2.0 K Kriyah is the opposite: a K boy plays **alone**, every game is checked by the computer, and stars open the next game.

So the two fit together without a fight: **K Kriyah's games become solo warm-ups in Kingdom's Warm-up Garden**, each opened by the
Kingdom lesson that teaches its letters. The lessons (with a listener) stay the only thing that moves him on.
What this means at school is the first HOS QUESTION (section 6).

## 2. Inventory, side by side

| | 2.0 K Kriyah (`v2/app/k-kriyah`, live on the 2.0 site) | Kriyah Kingdom (`kriah-site/`, branch `claude/kriyah-system`) | Kingdom covers it? |
|---|---|---|---|
| **Scope** | Kindergarten: the 27 letters and 5 end letters by name and sound; no nekudos (Unit 10 is the gate "to the nekudos") | Alef to Chumash: 67 lessons in 10 lands (letters with Kometz from lesson 1, all nekudos, Sheva, reading secrets, Siddur, Chumash) | **Yes**, and far past it |
| **Order** | Units 1-9 in Alef-Beis order (U1 א בּ ב · U2 ג ד ה · U3 ו ז ח · U4 ט י כּ כ · U5 ל מ נ · U6 ס ע פּ פ · U7 צ ק ר · U8 שׁ שׂ תּ ת · U9 ך ם ן ף ץ), U10 review | The Letter Fortress (א to ט), Fortress Bridge (י to ס, with ך ם ן), Golden Gate (ע to ת, with ף ץ) | **Yes**, same order. Kingdom teaches each end letter beside its letter; K Kriyah keeps them for Unit 9 |
| **Lessons** | None as such: each unit opens with a storybook game (`story*.js`, u1g0-u10g0), then games | 67 lessons (warm-up, the meet card with a memory picture, read together, he reads, fix-it, royal stretch, end card), a gate check per land | **Yes** (lessons). The 10 storybooks are **missing** in Kingdom |
| **Feel the Shape** (`feel.js`, 3D letters he turns) | U1-U7, U10 | Library shelf: tap a letter, see it big, trace it; Garden "Trace it" | **Part**: nothing 3D he turns |
| **Look-Alike Detective / Sorter / Lightning** (`detective.js`, `sorter.js`) | U1-U7, U10 | Garden "Which picture?" and Catch's look-alike pairs from his own mix-ups (`S.sys.mix`); a look-alike drill in the warm-up | **Mostly**. Sorting two look-alikes into two baskets is missing |
| **Letter Hunt / Sound Hunt** (`hunt.js`) | U1, U3, U4 review, U8 review, U10 | Garden "Catch the letter" | **Yes** (same skill) |
| **Sound Match** (`soundmatch.js`) | U2-U7, U10 | Garden "Listening game" (first sound, clap, blend) | **Part**. And it says Hebrew sounds with the **computer voice** (sounds.json is empty), which Kingdom forbids (decided: the machine never says Hebrew) |
| **Alef-Beis Train** (`train.js`, put letters in order) | U2, U5, U8, U10 bonus | Nothing | **Missing** |
| **Find the Mistake** (`mistake.js`) | every unit | The grown-up's fix-it card (not a game he plays alone) | **Missing** as a solo game |
| **Dot Builder** (`dotbuild.js`: Shin/Sin dot, dagesh) | U8, U9 review | Lessons Shin/Sin, Tuf/Suf | **Part**: no solo game |
| **Partner Match, End of the Word** (`partners.js`, `endword.js`: end letters) | U9 | End letters taught in lessons | **Missing** as solo games |
| **Spot the Difference** (`spotdiff.js`) | U9 | Nothing | **Missing** |
| **Show what you know** (`mastery.js`, a solo tap check, 3 stars) | every unit; U10 "Champion check" on 2 days | Each land's gate check, with a listener | **Yes**, and stronger. A solo check can never move him in Kingdom (decided) |
| **My hard letters** (`practice.js`) | U10 | The warm-up picks slipping skills first (`system.js` warmup) | **Yes** |
| **Bonus: letter rain** (`bonus.js`) | every unit (3 stars on its check) | Garden "Catch the letter", "One-minute race" | **Yes** (same play) |
| **Memory Match** (`memory.js`) | branch only, U2, U4, U6 (not live) | Nothing | **Missing** |
| **Sound Hopscotch** (`hop.js`) | branch only, U3, U5, U7 (not live) | Nothing | **Missing**, and needs recorded letter sounds |
| **Pictures** | 10 scenes (`art/bg`), 109 objects and the cast (Mendy, Shloimy, Ari, Dovid, Eli, Avi, Tzvi, Yaakov, the rebbe in 4 poses; Tatty, Zeidy, **Mommy, Bubby** in 2) (`art/obj`); 77 gallery shots; **not in the shared `art/` library** (only 4 catalog rows name k-kriyah) | 270 `kk-*` pictures in `art/pics` (rooms, memory pictures, doors, the General), all catalogued | Kingdom has its own; the K Kriyah pictures must go **into `art/`** first (rule b) |
| **Recordings** | **None.** `audio/sounds.json` is `{}`; it waits on the rebbe's Section 12 (25 letter sounds) | **None yet.** 167 English lines being recorded (`kriah-site/VOICE-LINES.md`); the Hebrew names in lesson openings wait on the rebbe | Neither. **One list**: section 5 |
| **The guide** | Mendy and family, computer voice | The General, computer voice as stand-in until the 167 recordings | Yes |
| **His record** | `localStorage['tl2:k-kriyah']`: `{games:{id:{stars, plays, at, days3}}}` on that computer; each game posts `{tl2game:'k-kriyah/<id>', stars}` to the Royal Road; the server's day list says what is assigned and done | Firestore project `kriyah-kingdom`: `boys/<id>/state/main` (one record per skill, `S.sys`; rank; jewels), guardians sign in with Google or email; on this device only when not signed in | Different. Section 4 |
| **How he gets there** | Royal Road K-1 castle path (`k1.js` `k1Packs`): one stone per K Kriyah game, the next one glowing | Its own site, https://kriyah-kingdom.web.app; the boy taps his shield | Section 4 |

## 3. What moves from K Kriyah into Kingdom, and where it goes on the one ladder

Every game becomes a **Warm-up Garden game** (solo, never counts, never moves him; decided). A game shows only letters he has
already met in a Kingdom lesson (his record says which), so it always matches today's lesson. Each gets a ONE-LADDER row **when it
moves** (the check needs its home to exist; the row is written in the same step).

| Order | K Kriyah piece | Home in Kingdom | Opens after | Needs |
|---|---|---|---|---|
| 1 | Pictures (10 scenes, 109 objects, the cast) | `art/` with catalog rows (`node tools/art-catalog.js`); each checked against the picture rules and `tests/picture-hebrew.js` (no untaught Hebrew). **Not** `mommy-*`, `bubby-*` (women; picture rule e): they stay out until their creator answers (rule g, HOS QUESTION 4); the Unit 3 story (Mommy waters the flowers) moves with Tatty or Zeidy only if the creator says so | - | the answer for the 4 Mommy/Bubby pictures |
| 2 | Alef-Beis Train | Garden game `train` | the Fortress gate | nothing (no sound) |
| 3 | Look-Alike Sorter (two baskets) | inside Catch: a second play fed by `S.sys.mix` | his first mix-up | nothing |
| 4 | Find the Mistake | Garden game `mistake` | lesson 3 | nothing |
| 5 | Memory Match | Garden game `memory` (finish its branch first) | lesson 3 | nothing |
| 6 | Dot Builder | Garden game `dots` | the Shin/Sin lesson | **the recorded sounds**: he must hear "Make it Sin!", and the machine never says Hebrew (found 12-18) |
| 7 | Partner Match (End of the Word later, with checked words) | Garden game `ends`: **End partners**, the memory cards with each letter and its end form | 3 end letters taught | nothing |
| 8 | Spot the Difference | inside `ends` or `dots` | the Golden Gate | nothing |
| 9 | Feel the Shape (3D, three.js, 600 KB) | the Library memory-picture shelf: "Turn it" next to "Trace it" | the letter's lesson | a size check on a school Chromebook |
| 10 | The 10 storybooks | the Library: a "Stories" shelf, each opened by the land that teaches its letters; read aloud by the guide (English only) | that lesson | their lines on `VOICE-LINES.md` |
| 11 | Sound Match, Sound Hopscotch | Garden games, **only with recorded sounds** (never the computer voice saying Hebrew) | - | the rebbe's 25 letter sounds |
| - | Letter Hunt, letter rain, My hard letters, Show what you know | already in Kingdom (Catch, race, warm-up, the land gates): **no move**, a ONE-LADDER row each saying so | - | - |

**How each move is checked:** `check-items` (every Hebrew item from the checked list, `course-items.js`; a game never makes up Hebrew),
`check-onedoor` (its row and home), `check-voice` (every line it says is on VOICE-LINES; no machine Hebrew), a `play-garden-<game>.js`
screen test at 390 and 1366, and a look as a boy at both sizes.

## 4. How a K or Grade 1 boy in 2.0 reaches it: one sign-in, one record (plan before building)

**Today:** the K-1 castle's garden path (`k1.js`) makes one stone per K Kriyah game; a stone opens the game full screen in a frame and
hears its stars by `postMessage`. Kingdom lives on another site with another sign-in.

**The plan:**
1. **One copy of the code.** Kingdom's `kriah-site/public` is built into the 2.0 site as `v2/app/kriyah/` by a small copy step
   (`tools/kriyah-into-v2.js`), never edited there. Kingdom stays the one source; its own site keeps working for families at home.
2. **One sign-in: his 2.0 sign-in.** Opened from the 2.0 path, Kingdom starts in **school mode** (`?from=v2`): no Royal Gate, no shields,
   no Google sign-in; the 2.0 page tells it who he is.
3. **One record, the same shape.** A third store beside `LocalStore` and `CloudStore` in `store.js`: `SchoolStore`. It keeps Kingdom's
   record exactly as it is (`state/main`, the one record per skill) and hands every save to the 2.0 page by `postMessage`; the 2.0 page
   saves it on the 2.0 server under his student id (a new `api` action, `kriyahState` get and put, server checked). Nothing new is
   invented about what a skill or a lesson is.
4. **The path shows Kingdom.** `k1Packs` gets a `Kriyah` pack built from Kingdom's course (one stone per lesson for today: warm-up, lesson,
   then the Garden), in place of the K Kriyah pack. The next stone is **his** next Kingdom lesson, read from his record. `k1FromDay`
   accepts `kq:<lesson id>` (Kingdom's lasting ids, `n:<tokens>`, `check:<land>`).
5. **Grade 1 too.** `k1Packs` today returns nothing for Grade 1. Kriyah is the first Grade 1 pack.
6. **The money jar.** Kingdom has no money. In 2.0 the jar fills **only from the server** (`src/GameCore.js` gameRight/gameStreak/gameBest):
   a Garden game's first-try right answer and a lesson card the listener marks right. Kingdom shows the jar the 2.0 page sends it.

**Live boys are never sent back and never lose progress:**
- **A K boy with K Kriyah stars** (on that Chromebook, `tl2:k-kriyah`, and the server's done list): the first time the path opens
  Kingdom, his passed units are turned into "met" letters (the units' letters, `units.js`), and Kingdom's placement starts there
  (like `fromOld()` today). The grown-up's choice ends placement, as decided. His K Kriyah stars stay on his path as gold stones.
- **The live 2.0 K Kriyah stays exactly as it is** until the Kingdom path is approved for 2.0; then its stones become Kingdom's stones in
  one step, and the old pages stay reachable only from the Garden (one door).
- **A family already on kriyah-kingdom.web.app** keeps its account and record. Linking a home record and a school record is section 6.

## 5. Recordings: one list for both

- 167 English lines (Kingdom, `VOICE-LINES.md`): being recorded; seat RECORDINGS brings them in (`art/sounds/kk-say-<id>.mp3`, `REC` in `say.js`).
- **The Hebrew needs one reader, the rebbe or his chosen reader:** the 25 lone letter sounds (K Kriyah `audio/README.md`, Section 12:
  בּ ב ג ד ה ו ז ח ט י כּ כ ל מ נ ס פּ פ צ ק ר שׁ שׂ תּ ת) and the Hebrew names in Kingdom's lesson openings (53 of 67 openings
  are silent on the Hebrew today). One recording session serves both courses. Until then, no game says Hebrew by machine.
- K Kriyah's storybook lines and game directions (English) join `VOICE-LINES.md` when each game moves.

## 6. HOS QUESTIONS

- HOS QUESTION 1: At school, who sits with a K or Grade 1 boy for his Kriyah lesson (the rebbe, a morah, an older boy)? Until someone
  listens, a lesson cannot count (decided), so at school alone he gets the Garden games for today's letters.
- HOS QUESTION 2: May a boy's home record on kriyah-kingdom.web.app and his school record be one (the parent enters the school's class
  code once), or do they stay apart?
- HOS QUESTION 3: In Kriyah, does the money jar pay for a lesson card a grown-up marks right, or only for the Garden games he plays alone?

- HOS QUESTION 4 (picture rule g): the live 2.0 K Kriyah shows Mommy (Unit 3 story) and Bubby, drawn pictures of women
  (`v2/app/k-kriyah/art/obj/mommy-*.webp`, `bubby-*.webp`). They are from the HoS's own 44 character pictures (commit 7a85acd54, live since #622). May they stay, as a one-time exception, when
  the games move into Kingdom?
  Until then they are not moved into Kingdom or `art/`; the live 2.0 copy is left as it is.

## 7. The 2.0 rules (`docs/LESSON-STAGE.md`) and Kingdom today

| Rule | Kingdom today | To do |
|---|---|---|
| A guide who speaks every line, hear-again and sound-off | **Meets** (the General, `say.js`; ear button) with a stand-in voice | the 167 recordings |
| Something that grows with each first-try right answer | **Meets** (the room's lights, crown jewels, the palace) | - |
| A streak ("5 in a row", glows at 3) | **Meets** (`quest.js` cheer, "N in a row") | check it glows at 3 |
| Lively right and wrong answers | **Meets** (`kksound.js`, sparkle, kind fix-it) | - |
| Stars at the end (1-3) | **Meets** (`quest.js` end card) | add "New best!" |
| The money jar, set only by the server | **Fails** (no money) | section 4, step 6 |
| Changing scenes per part | **Meets** (each land's painted room; 7 of 10 rooms still stand-ins) | ROOMS-ART |
| Full-lesson ingredients (skill line, review, I do, we do with "Who's right?", ladder of 8+ for K, mistake item, mixed review, check) | **Mostly** (warm-up review, meet card, read together, he reads, fix-it, land gate) | a lesson-by-lesson check against STANDARD.md, one land at a time |
| Pictures drawn by the image account | **Meets** | - |
| The 2.0 lesson engine (`v2/app/stage/`) | **Not on it** (Kingdom has its own stage) | one land at a time, never a rewrite in one go: the Letter Fortress first, then each land after the one before passes its checks |

## 8. Steps (each checked and looked at before the next)

1. This plan (done when pushed). Kingdom parts on `claude/kriyah-system`; 2.0 parts on `claude/v2-all`.
2. K Kriyah pictures into `art/` with catalog rows (needed by every move).
3. Garden moves 2-8 (section 3), one game per commit, each with its ONE-LADDER row and screen test.
4. School mode and `SchoolStore` in Kingdom (no change for families).
5. On `claude/v2-all`: the copy step, the `Kriyah` pack in `k1.js`, the `kriyahState` server action, K Kriyah stars carried into placement.
   Goes live only after an approver's own APPROVED FOR 2.0 line.
6. The lesson engine, one land at a time (section 7).

## HANDOFF (ONE-COURSE, at most 12 lines)
- Done: steps 1-2 (plan, K Kriyah pictures #1521); step 3 four Garden games (merged by GATE 12-20); **step 4 school mode, 12-22
  (session_01Ranvkm6S5, branch `claude/vibrant-archimedes-mq6fbd` on kriyah-system b6ae36a)**: `?from=v2` in a frame runs `SchoolStore`
  (store.js; messages listed there): no Firebase, no sign-in, no readers' gate; a new boy gets only "Where does he start?", then his own
  gate; every save goes to the 2.0 page under his 2.0 id; "Back to my path" saves, then sends `exit`. Families: no change. Test: play-school.js (both sizes, green).
- Merge it into `claude/kriyah-system` after GATE's FLOW combine lands (touches store.js, index.html, app-door.js, 1 line each app.js, app-grownups.js).
- **Step 5 started on `claude/v2-all` 12-22 (4be2ba1d4):** `src/V2Kriyah.js` (`v2kriyahState`, tab V2_Kriyah, his own only, no money; test tests/lib/v2kriyah.js),
  `tools/kriyah-into-v2.js` (the copy into `v2/app/kriyah/`; rerun after every kingdom change), `v2/app/royal/kriyah.js` (the host), the stone
  on the K-1 path only with `?kingdom` (look: `/?demo&kingdom`, code 3333, My Path). 429 kingdom pictures + rows copied into v2-all's art/. Card: docs/v2-all/pieces/kriyah-kingdom.md.
- 12-22 17:30: the grown-up's live skill map (system.js skillMap, app.js skillCard; tests skillmap.test.js, play-skillmap.js) on kriyah-system;
  K Kriyah units into the school start card (store.js boy.kk, v2 royal/kriyah.js kkUnits); 2.0 copy refreshed (v2-all e65bf25). Mirror #1479 refreshed 15:30 (its tests time out at 90 min).
- Next: the money jar from the server (HOS QUESTION 3); rerun tools/kriyah-into-v2.js after each GATE merge.
- FOR GATE/SHIP: play-local fails 4 checks on kriyah-system b6ae36a before this work too (golden door text "Meet Alef and Beis"; placement asks); play-start's door check fixed here.
- Waits on: HOS QUESTIONS 1-4 (section 6); the rebbe's 25 letter sounds (Sound Match, Hopscotch). Garden next: Feel the Shape, the 10 storybooks.
