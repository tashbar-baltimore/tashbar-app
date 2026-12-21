# The 62 lessons, looked at (LESSONS seat, PROMPT seat 2)

What it is for: *one course, Alef to chumash, that teaches each skill in order, proves he has it, with nothing random that a child or a grown-up cannot explain* — here: every lesson really teaches its one new thing, fairly, with nothing wrong on the screen.

How: 1) every lesson's words and items read as text (hook, meet card, I do, we do, you do, check, check2), letter by letter;
2) `kriah-site/tests/play-lessons.js` walks each lesson at 390 wide and 1366x768 and saves a picture of each kind of screen (scratchpad, scale 1); every picture looked at.
Status words: **right** = looked at and right; **fixed** = was wrong, fixed (what); **waits** = needs someone else (who).

## Found across many lessons (fixed 2026-12-17, session_0131oV4TkaGCTNVbnodi9xMp)
- **A bare ח at the end after ee, ay, eh, o or oo** (a printed page always puts a Pasach under it: רוּחַ, never רוּח): הִיח and אִיח (helper Yud), שַׂנֶח (Segol), גָּלֻח (Kubutz), אוּח (Shuruk), and 16 bank items (גִּח, נֶח, גֹּח, בּוּח ...). A boy would learn a form he never meets in a siddur. All replaced (mostly a ט at the end); `check-items.js` now fails any bare ח or ע at the end after those sounds.
- **"aw" is said like the o in "hog"**: הָג "hawg" sounds like "hog" (a pig), in 8 items (הָג, בָּהָג, אָהָג, דָּהָג, וָהָג, זָהָג, מָהָג); בָּאָג "baw-awg" = "boog"; מָקָשׂ "maw-kaws" = "kos". Replaced; `item-check.js` now also hears every sound with aw said as o.
- **Tuf/Suf in one lesson, Tov/Sov in its hook**: the hooks of lessons 32 and 33 and the Golden Gate line now say Tuf/Suf like the lesson's own name and answers. Which name the school uses stays a question for the rebbe (HANDOFF, "For the rebbe").

## Found on every lesson's screens (fixed 2026-12-17)
- Fix it on a row of words told the grown-up to read the row "together, fast" as one glued word: now one word at a time.
- A real word's English meaning showed under it before he read it (check cards too): now it shows with his right answer.
- Phone: fix-it steps squeezed into 2 columns under the gold button; look-alike buttons off the screen: fixed.
- The look-alike buttons showed bare Hebrew letters: now the letter and its sound (names on name cards).
- On a slip the General kept saying the last cheer ("Fast and right!"): now "Look again."
- The General's 42 long opening lines (up to 12 words, some explaining rules): now 6 words or fewer, each keeping its clue.
- "What did he say?" offered look-alikes not yet taught (Kaf and Chaf in the Veis lesson, Pasach for אָ): now only taught ones.
- "You read" was shuffled by the day: now easy to harder (name or point to it, then by how many letters).
- Siddur lines were printed twice on the I-do card: now once; the grown-up reads word by word, then smoothly.
- The 8 nekudah memory pictures' grown-up lines were not steps ("Two fingers make the T. Mouth tall"): now plain steps.

Status 2026-12-17: **all 67 looked at and right** (the Chumash Hall, 62-66, added the same day) at 1366x768 and 390 wide (play-lessons.js: each plays to the end, passes,
moves on; one gold button; nothing off the screen; no page errors). Waits: the rebbe's questions (HANDOFF "For the rebbe");
a second eye (REVIEW/CHECK) on the 31 items replaced here: DONE 2026-12-17 14:03 by REVIEW (session_018i8rBsNbWGqD9z6pSVr2Zf, not the writer): every one of the 31 (e6e1f93) read letter by letter, nekudah by nekudah, with its sound: all right (no bare Ches after ee/ay/eh/o/oo; Veis/Sav soft after a vowel; dotted first letters); גִּט had already become גִּל (de66d19); check-items passes.

## Replay on the pre-live system, 2026-12-17 night (session_011PPoh2wn7ryzmSmxkXxMRT, LESSONS)
All 67 played again with `play-lessons.js` at 390 wide and 1366x768 on today's branch (painted rooms for the Fortress, Bridge and
Golden Gate lands; the others on their land picture until ROOMS-ART brings their rooms; VOICE's spoken lines; cards fitted to the
stand): **every lesson plays to the end, passes and moves on, at both sizes; one gold button; nothing off the screen; 0 page errors.**
Pictures of meet, model, read, fix it, check and end looked at for every land; every Hebrew item on them read mark by mark (spot
checks against the code points: צַוָט, שֵׁסִב, מֶרַם, מֹפִץ, שִׂיף).
- **Fixed:** lesson 0's Kometz card printed מָ (Mem comes in lesson 16): now אָ (Alef + Kometz, both taught in lesson 0). The
  Kometz memory picture (the school poster) still shows Mem: the poster's own way, kept.
- Right as is: rows of single beats with הָ (בָּ הָ גָּ) are beats, not words, so the end-of-word Hei rule does not apply.
- Waits: the painted rooms for the Tower, Hall of Secrets, Siddur Palace and Chumash Hall lands (ROOMS-ART); the rebbe's questions.

## LESSON-POLISH replay, 2026-12-18 (session_01RHWB45xwiQX6VXxah2THcd)
All 67 played again with `play-lessons.js` at 1366x768 and 390 after the polish: **every lesson plays to the end and passes at both
sizes, one gold button, nothing off the screen (the grown-up's line now 17 px, 16 on a phone), 0 page errors.** Separately, a card in
every land at 390 in its 3D or painted room: the land's lights show above the card (lanterns, globes, jewels, stars, blossoms, banners,
lamps, keys; the Siddur shelf's spots stay empty until lit).
- **Fixed:** lesson 1 meets Alef, Beis, then Kometz (it opened with Kometz); I do Hebrew dark ink with a quick join (no half-faded
  Hebrew); "says", "or", + and the arrow at least AA on the cream; lesson 38's rule line showed לְפָנֶיךָ (Sheva, Segol, ך taught
  later): that sentence is gone, and check-items now checks every rule line's Hebrew against its lesson.
- Note: `play-lessons.js` runs with reduced motion, so it plays on the land picture, not in the rooms; the rooms are `play-room.js`'s.

## The 7 newly painted rooms, 2026-12-18 06:20 UTC (session_016N866v, LESSONS)
Lessons 35-66 (Nekudos Tower, Tower Garden, Tower Top, Bridge of Beats, Hall of Secrets, Siddur Palace, Chumash Hall; ROOMS-ART a25862ce5)
replayed with `FROM=35 TO=66 node kriah-site/tests/play-lessons.js` at 1366 and 390: 64 of 64 ok, 3 stars each, 0 page errors. Looked at:
L35, 40, 43, 52, 58, 64 at 1366 and L40, 48, 63 at 390: the Hebrew on the stand is the biggest, darkest thing; מַ מֶ מֹ מְ אֲנִי עִשֵׁם
(Shin dot on the right arm) מָפָח נָפָם (soft Pei, plain final Mem) all right letter by letter; the room's lights stay visible above the card on a phone.
- **waits (FOR ROOMS-STAGE):** in the Chumash Hall the unlit lights show as dark grey specks on the pink sky (they look like dirt, worst at 390):
  `site.css` `.kkrl .off{filter:brightness(.5) ...}` darkens the faint warm sprite `kk-room-chumash-light-off`. A pale sky needs the unlit light
  faint and warm, not darker (for example a per-room choice in rooms.json). Not changed here: the filter is shared by every room.

## CLEAR-3: lesson 1's first minute, 2026-12-18 15:20 UTC (session_01MRZDZJPMLQC25PrMt4hAFQ)
Played lessons 1-3 at 1366x768 and 390x844 (`play-lessons.js FROM=0 TO=2`, `play-firstminute.js`); looked at every screen below.
Same content, same order (Alef, Beis, Kometz); only how it is shown changed (quest.js, site.css).

| Screen | What he sees now | 1 next | 2 one gold | 3 no dead | 4 pictures | 5 one style | 6 phone | 7 Hebrew |
|---|---|---|---|---|---|---|---|---|
| L1 opening card | Alef comes onto the stand with the watermelon, then Beis with the balloons, then a plain Alef whose Kometz drops in, gold, as the General names each (0.8 s apart, with reduced motion too) | pass | pass (Start) | pass | pass | pass | pass | pass |
| L1 meet Alef | the watermelon picture and the big Alef side by side; "Alef is quiet" with a finger to the lips, its sound waves going out; the 3 lights beside the name | pass | pass | pass | pass | pass | pass | pass (letter 171 px / picture 106 px; phone 135 / 98) |
| L1 meet Beis, Kometz | same card; the Kometz picture at least 100 px, the gold pointer in the letter's own space | pass | pass | pass | pass | pass | pass | pass |
| Every lesson card in a room | the lights he has not lit yet step back (opacity .42, the room a touch dimmer) while he reads; his lit ones still glow; back to full at the stretch and the end | pass | pass | pass | pass | pass | pass | pass |
| Grown-up's line | 18 px (phone 17 px) in a taller, darker band with a gold top edge | pass | pass | pass | pass | pass | pass | pass |

The meet and opening cards stay clear of the General's words at 1366 (narrower padding, smaller lights).

## Lesson by lesson
| # | Lesson | Text read | Played (390 / 1366) | What I saw / fixed / waits |
|---|---|---|---|---|
| 0 | Meet Alef, Beis and Kometz | read | 1366 ok, 390 ok | right (lone Kaf beside Beis in 'point to' is decided) |
| 1 | Meet Veis | read | 1366 ok, 390 ok | fixed (all lessons): fix it on a row glued the words into one; phone layout of fix it and 'What did he say?' |
| 2 | Meet Gimmel | read | 1366 ok, 390 ok | right |
| 3 | A letter at the end | read | 1366 ok, 390 ok | right; I do is one beat card (no split) |
| 4 | Meet Daled | read | 1366 ok, 390 ok | right |
| 5 | Meet Hei | read | 1366 ok, 390 ok | fixed: הָג/בָּהָג/אָהָג/דָּהָג ('hawg' = hog) |
| 6 | Meet Vov | read | 1366 ok, 390 ok | fixed: וָהָג |
| 7 | Meet Zayin | read | 1366 ok, 390 ok | fixed: זָהָג |
| 8 | Meet Ches | read | 1366 ok, 390 ok | right |
| 9 | Meet Tes | read | 1366 ok, 390 ok | right |
| 10 | The Fortress gate | read | 1366 ok, 390 ok | right (Fortress gate: check only) |
| 11 | Meet Yud | read | 1366 ok, 390 ok | right |
| 12 | Meet Kaf | read | 1366 ok, 390 ok | right |
| 13 | Meet Chaf | read | 1366 ok, 390 ok | right |
| 14 | Meet Chaf at the end | read | 1366 ok, 390 ok | right |
| 15 | Meet Lamed | read | 1366 ok, 390 ok | right |
| 16 | Meet Mem | read | 1366 ok, 390 ok | fixed: מָהָג |
| 17 | Meet Mem at the end | read | 1366 ok, 390 ok | right |
| 18 | Meet Nun | read | 1366 ok, 390 ok | right |
| 19 | Meet Nun at the end | read | 1366 ok, 390 ok | right |
| 20 | Meet Samech | read | 1366 ok, 390 ok | right |
| 21 | The Bridge gate | read | 1366 ok, 390 ok | right |
| 22 | Meet Ayin | read | 1366 ok, 390 ok | right |
| 23 | Meet Pei | read | 1366 ok, 390 ok | right |
| 24 | Meet Fei | read | 1366 ok, 390 ok | right |
| 25 | Meet Fei at the end | read | 1366 ok, 390 ok | right |
| 26 | Meet Tzadik | read | 1366 ok, 390 ok | right |
| 27 | Meet Tzadik at the end | read | 1366 ok, 390 ok | right |
| 28 | Meet Kuf | read | 1366 ok, 390 ok | right |
| 29 | Meet Reish | read | 1366 ok, 390 ok | right |
| 30 | Meet Shin | read | 1366 ok, 390 ok | right |
| 31 | Meet Sin | read | 1366 ok, 390 ok | fixed: מָקָשׂ ('kos') |
| 32 | Meet Tuf | read | 1366 ok, 390 ok | fixed: hook said Tov, lesson says Tuf |
| 33 | Meet Suf | read | 1366 ok, 390 ok | fixed: hook said Sov/Tov |
| 34 | The Golden Gate | read | 1366 ok, 390 ok | right |
| 35 | Meet Pasach | read | 1366 ok, 390 ok | right |
| 36 | Quiet letters at the end | read | 1366 ok, 390 ok | right |
| 37 | Meet Chirik | read | 1366 ok, 390 ok | right |
| 38 | The helper Yud | read | 1366 ok, 390 ok | fixed: הִיח, אִיח (bare ח after ee); rule line named Tzeirei before it is taught and left out Segol |
| 39 | The Tower door | read | 1366 ok, 390 ok | right |
| 40 | Meet Segol | read | 1366 ok, 390 ok | fixed: שַׂנֶח (bare ח after eh) |
| 41 | Meet Tzeirei | read | 1366 ok, 390 ok | right |
| 42 | The Tower Garden gate | read | 1366 ok, 390 ok | right |
| 43 | Meet Cholam | read | 1366 ok, 390 ok | right |
| 44 | Vov with a dot on top | read | 1366 ok, 390 ok | right |
| 45 | Meet Kubutz | read | 1366 ok, 390 ok | fixed: גָּלֻח (check2) |
| 46 | Meet Shuruk | read | 1366 ok, 390 ok | fixed: אוּח |
| 47 | The Tower top | read | 1366 ok, 390 ok | right |
| 48 | Meet Sheva | read | 1366 ok, 390 ok | right |
| 49 | The quiet Sheva | read | 1366 ok, 390 ok | right |
| 50 | Chaf at the end with a Sheva | read | 1366 ok, 390 ok | right |
| 51 | Across the bridge | read | 1366 ok, 390 ok | right |
| 52 | Chataf | read | 1366 ok, 390 ok | right |
| 53 | Pasach at the end | read | 1366 ok, 390 ok | right |
| 54 | The dot that works twice | read | 1366 ok, 390 ok | right |
| 55 | Kometz Katan | read | 1366 ok, 390 ok | right |
| 56 | The Hall of Secrets | read | 1366 ok, 390 ok | right |
| 57 | Modeh Ani | read | 1366 ok, 390 ok | fixed: the line was printed twice on the I-do card; grown-up reads word by word, then smoothly |
| 58 | Modeh Ani, part 2 | read | 1366 ok, 390 ok | right |
| 59 | Mah Tovu | read | 1366 ok, 390 ok | right |
| 60 | Torah Tziva | read | 1366 ok, 390 ok | right |
| 61 | The Siddur Palace | read | 1366 ok, 390 ok | right |
| 62 | Bereishis (1:1-2) | read | 1366 ok, 390 ok | pesukim right letter by letter; maqaf and no-dot cards; joined words now stay on one line |
| 63 | Day one: light (1:3-5) | read | 1366 ok, 390 ok | right |
| 64 | Day two: the sky (1:6-8) | read | 1366 ok, 390 ok | right |
| 65 | Day three: dry land (1:9-10,13) | read | 1366 ok, 390 ok | right; יִקָּווּ for the rebbe |
| 66 | The Chumash Hall check | read | 1366 ok, 390 ok | right |

## CLEAR-4, the first week against the yardstick (session_01T4M7XpALF4RFgd8eCsqptm, 2026-12-18 14:40 UTC)

Moshe (just starting), 12 days at 390 and 1366 (play-week), days 1-3 and the Garden with full motion. Points: 1 next in 2 s, 2 one gold
thing = what the words say, 3 nothing dead, 4 every picture has a job, 5 one style / nothing covered, 6 phone clean, 7 Hebrew biggest.

| Screen | 1 | 2 | 3 | 4 | 5 | 6 | 7 | Note |
|---|---|---|---|---|---|---|---|---|
| Warm-up and read cards (days 2-12) | P | P | P | P | P | P | P | |
| Meet card (Veis ... Tes) | P | P | P | P | P | P | P | three circles light on tap; the gold "He said it 3 times" also goes on |
| Stretch | P | P | P | P | P | P | n/a | was an emoji in the middle; now Yanky doing the move, right before "Show me" (its own diamond) |
| "Show me" check | P | P | P | P | P | P | P | was missing its opening line after the stretch: fixed |
| End card | P | P | P | P | P | P | n/a | next step in its own band; diamonds all gold; the General's words match the jewels |
| First-try chest (top right) | P | P | P | P | P | P | n/a | was a dead button: a tap now says what it counts |
| Warm-up Garden | P | P | P | FAIL | P | P | n/a | no gold thing before: the front game's plate is now the one gold; FAIL 4: "Catch the letter" wears a puzzle piece (FOR CLEAR-5) |
| Courtyard after today's lesson | P | P | P | P | P | P | n/a | was: the end card said the Garden is open, the gold was still the next lesson; CLEAR-2 made the Garden gold and the lesson door "Next time" (looked at 1366 and 390, 15:20 UTC) |

## CLEAR-5, ONE LOOK (the art), first week, 2026-12-18 (session_016N866tUedXmMEZ8GkJAmkU)
Walked: lessons 1-10 (every screen kind, 1366x768 and 390x844), the courtyard and the Warm-up Garden as a new boy. Pictures at scale 1 in the scratchpad only.

| # | Where | What is off (yardstick point) | Fix | State |
|---|---|---|---|---|
| A1 | Royal stretch card, every lesson | A flat phone emoji (🙌 🥁 🧍 🦘) in the painted room (5) | Yanky, painted, doing the move; quest.js stretch() | DONE by CLEAR-4 (same fix, same hour; theirs kept) |
| A2 | Stretch "Touch your toes, then reach the sky" | Shows Yanky cheering in the air, not touching his toes (4) | Order KRIAH-MOVES-1: Yanky touching his toes, Yanky reaching up; then March can come back with its own picture | ORDERED (KRIAH-MOVES-1) |
| A3 | Warm-up Garden, both sizes | The game signs are flat 2.0 icons (ycw-ic-games, -blocks, -detective, ycb-ic-worksheet, -music, -trophy) floating over the garden path; the magnifier covers the path (4, 5) | Order KRIAH-MOVES-1 part 2: painted garden game stands in the kingdom style; until then the icons stay (they work) | ORDERED (KRIAH-MOVES-1) |
| A4 | Warm-up Garden, centre | A locked "Which picture? Not yet" plaque in the middle of the path on day 1 (3) | Garden opens on the first game he can play (code, Garden owner: PRACTICE / ROOMS-WORLD) | TO RECHECK (my look caught the garden mid-move; gate.js already opens on the first open game) |
| A5 | Fix-it card, every lesson | Pale blue card while every other card is warm cream (5) | Leave: the colour marks "fix it" on purpose (HOS-1218 look); listed only | KEEP |
| A6 | Lesson room, both sizes | The wall of hanging lamps clutters; on the phone it fills the top third (1, 5) | CLEAR-3 (soften the lamps behind the card) | CLEAR-3 |
| A7 | Meet card | The letter's picture is a small square beside the plain letter (7) | CLEAR-3 (picture big, each part when the king names it) | CLEAR-3 |
| A8 | Courtyard, 1366 | Four sticker cards (Garden, Library, Treasury, My palace) on the scene, three locked (3, 4) | CLEAR-1 | DONE 12-21 (37f9658): shut doors are painting, no stickers |
| A9 | Courtyard, 390 | A jewellery stand, a tree and books float on a band under the fountain; "Garden, after your lesson" locked plaque and two arrows (3, 4) | CLEAR-2 | CLEAR-2 |

Yardstick, the stretch card (looked at 1366 and 390): 1 pass, 2 pass (no gold), 3 pass (a tap goes on), 4 pass for 2 of 3 moves (A2 waits on the order), 5 pass (one painted style), 6 pass, 7 n/a (not a learning card).

## CLEAR-2, the courtyard on a phone, 2026-12-18 15:10 UTC (session_016N866tFFisnfQMD6NS7rgv)
Yardstick points 1-7 (pass/fail; 7 is for learning cards: n/a). Looked at as a made-up boy, scale 1.

| Screen | 1 next in 2 s | 2 one gold | 3 no dead/locks | 4 every picture a job | 5 one style, nothing covered | 6 phone clean | 7 |
|---|---|---|---|---|---|---|---|
| 390x844 before the lesson | pass | pass | pass | pass | pass | pass | n/a |
| 390x844 after today's lesson (Garden gold, lesson "Next time") | pass | pass | pass | pass | pass | pass | n/a |
| 360x640 before / after | pass | pass | pass | pass | pass | pass (top row one line) | n/a |
| 768x1024 tablet before / after | pass | pass | pass | pass | pass (Yanky clear) | pass | n/a |
| 390x844 picture courtyard (reduced motion) | pass | pass | pass | pass | pass | pass (dark band below the painting, as before) | n/a |

## CLEAR-1, the courtyard on a Chromebook (1366x768, real 3D), 2026-12-21 (session_01MRZDZKx58J3oEfVtFaoZaV)

Points 1-7 of the yardstick (P = pass). Played as a new boy (shut), through the grown-up's "Open every door today", and after a lesson.

| Screen | 1 | 2 | 3 | 4 | 5 | 6 | 7 | What changed |
|---|---|---|---|---|---|---|---|---|
| Courtyard, before the lesson | P | P | P | P | P | n/a | n/a | The king says "Tap the gold door": the gold plate (today's letters, the lesson name) now hangs ON the gold door, which glows and twinkles; it was over the fountain. The four side doors are painting (no plaque, lock, tap or tab stop). Top bar: his rank, For grown-ups, sound (The kingdom tour and Readers moved behind For grown-ups). 12 things on screen became 4. |
| Doors opening (first look after the lesson, or a grown-up opens them) | P | P | P | P | P | n/a | n/a | Each side plaque drops onto its door, one by one, with a burst of light and a chime. |
| Courtyard after the lesson | P | P | P | P | P | n/a | n/a | With CLEAR-2/4: the Garden is the one gold thing, the General says "The Garden is open. Come play!", the lesson door is quiet "Next time". |
| For grown-ups | P | P | P | P | P | P | n/a | New button "The kingdom tour" next to "The courtyard"; "Back to my boys" is the old Readers. |
