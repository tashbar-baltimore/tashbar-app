# Games: where everything stands (Games Lead)

One page for the whole Games Sprint. `docs/games/BOARD.md` stays the claim list; this page is the picture and the plan. The Games Lead updates it every time it wakes (a docs-only pull request).

_Last updated: 2026-12-03 12:10 UTC (Games Lead, https://claude.ai/code/session_01HB2X6dju1k1d2KwyeKQtWZ)._01HB2X6dju1k1d2KwyeKQtWZ)._01HB2X6dju1k1d2KwyeKQtWZ)._01HB2X6dju1k1d2KwyeKQtWZ): moved to master prompt 2.0._01HB2X6dju1k1d2KwyeKQtWZ): the HoS's answers of 2026-12-03 (own guide per game; English first; Kodesh after the new rules; brachos waits)._01HB2X6dju1k1d2KwyeKQtWZ)._

## Games Lead handoff (master prompt 2.0, Part 6b)
ROW: none (Games Lead: the one picture and the plan; not a game row) · WORK BRANCH: claude/fervent-archimedes-ky8yto (docs-only pull requests, each merged) · GATE REACHED: n/a
DONE: STATUS.md (#1281, #1297, #1299); board cleanup and plan order on BOARD.md; HoS answers in HOS-QUESTIONS.md.
NEXT: at each check-in: fetch origin/main; check every lock and work branch and every open game pull request; mark rows quiet 2+ hours with no pull request as "TAKE OVER FIRST" (Part 6b); update this page and BOARD.md in one docs pull request; report to the HoS in plain lines.
DECIDED: plan order below (G-KIT first, then English: G-E3, G-E2, G-E4; then G-K2 Chumash words; G-K1 brachos on hold); every game has its own guide (HoS 2026-12-03); kriyah IS made, on its own track, row G-K3 (HoS 2026-12-03: "we definitely want to do Kriya ... very, very important"), with recordings, never holding up the other games.
OPEN: the HoS's questions below.
RUN: no code; docs only (quick lane).

## The plan, by master prompt 2.0 (HoS 2026-12-03: "This is final.")

**First: G-KIT** (gate 0, replaces G-3D): the shared director, 3D world, voice and checks (`tests/lib/gamecheck.js`), and the two 30-second look samples for the HoS to pick from. No game passes gate 2 (its 30-second sample) until he has picked the look, and none passes gate 3 before the kit is live. Until then, every builder does gate 1 (the design page) and the parts that do not depend on the look (server levels in the ladder's order, answer keys, their tests).

**Then English first** (HoS 2026-12-03), then Chumash words; brachos waits:

| # | Row | Game | Kind of play | Setting | Story shape | Skills (game half only) | Now |
|---|---|---|---|---|---|---|---|
| 0 | G-KIT | **The kit** | | | | (all games) | **OPEN: start first** |
| 1 | G-E3 | **The Switch Yard** | running a train yard: each word car is switched onto the right track | a railway station in the Golden City | keep the timetable; the station grows | grammar sorting, sentence parts, sound patterns (LANG.GRAM, READ.PHON) | building (gate 1) |
| 2 | G-E2 | **Snowline** | skiing: he hears a sound and carves through the gate whose letters make it | a winter ski slope | a race against his own best for the season's cup | English phonics: sounds, blends, reading the word fast (READ.PA, READ.PHON) | start |
| 3 | G-E4 | **The Case Files** | a mystery: every mistake he fixes in a note, sign or letter is a clue | a town: newspaper office, post office, market street | a case to solve | capitals, punctuation, usage (LANG.MECH, LANG.USE); writing itself stays a lesson | start |
| 4 | G-K2 | **The Star Chart** | aiming a telescope: the right meaning lights the star | an observatory roof at night | a full star chart, a constellation per chapter | shorashim, milim, prefixes and suffixes (LK.CHU); never the meaning of a pasuk | after English |
| own track | G-K3 | **Kriyah** | starts from Midbar Dash (running) | | | LK.KRI, with real recordings | **open: one builder, separate from the English games** |
| later | G-K1 | The Kiddush Kitchen | running a kitchen | a shul kitchen | get the kiddush ready | brachos, tefillah order | **on hold (HoS)** |

Every design must, by 2.0: take its levels from the ladder in `src/Placement.js` in order, none skipped (B11); have 8+ different scenes; make a boy want 400, not 40; pass the TASTE LIST (`docs/games/TASTE.md`); and its first pull request carries `hold` until the HoS says yes (gate 6).

**Start now:** 1 chat for G-KIT, then (a few minutes apart) 2 chats for Snowline and The Case Files. Kriyah (G-K3) gets its own chat when you are ready to plan the recordings. Each pastes the starter in `docs/games/START.md` and fills in "Your row:".

**Every game has its own guide** (HoS 2026-12-03): Reb Ezra in The Sky Bridges, Reb Shimon in The Word Tower; each new game names its own.

### The Torah games we already have (the start of the Kodesh map)
Before any new Kodesh game, each Kodesh skill is matched to what is already in the app:

| Game already in the app | Kodesh skills it practises | Saves his progress? | Where |
|---|---|---|---|
| **Chumash & Timeline Lab** (`src/ChumashLab.html`) | shorashim, milim, prefixes and suffixes, trop ("Stop Signs"), the Pasuk Workshop, the Timeline | on the Chromebook only; no mastery, no evidence for his rebbe, no money | its own door, Grade 3 and up |
| **Kodesh Quest** (`src/KinderKriyah.html`, `packs/KodeshQuestPage.html`) | 51 games, K-8: letters and kriyah, Kodesh words, and more, plus 7 Island Lessons | yes (his band, stars, lessons) | Kodesh |
| **Taryag Quest** (`src/TaryagQuest.html`) | the 613 mitzvos and their numbers (LK.TRY) | yes | Kodesh |
| **Midbar Dash** (#925, #958, on hold) | kriyah speed and accuracy | (not live) | will be: Game Pavilion |
| **2.0 Kindergarten Kriyah** (v2, Units 1-10, live on the 2.0 site) | the whole alef-beis and the final letters | 2.0 | the 2.0 site |

So shorashim and milim already have practice (the Chumash Lab); The Star Chart should do what it does not: run on the game core, count for mastery, give his rebbe the evidence. Kriyah has its own track, row G-K3 (HoS 2026-12-03): it starts from Midbar Dash and needs real recordings.

### Idea lines for the starters
Paste the starter in `docs/games/START.md` and set its last line, for example:
- `Your row: G-KIT`
- `Your row: G-E2. The idea: SNOWLINE, skiing down a winter slope; he hears a sound or word and carves through the gate whose letters make it; a race against his own best for the season's cup. English phonics only.`
- `Your row: G-E4. The idea: THE CASE FILES, a calm mystery in a town; every mistake he fixes in a note, sign or letter (capitals, punctuation, usage) is a clue.`
- `Your row: G-K2. The idea: THE STAR CHART, aiming a telescope on an observatory roof; the word stays still on a calm panel and he aims at the star that holds its meaning (shorashim, milim). Kodesh rules (L3).` (after the English games)

## Every game, one line each

| Game | What it is | Kind of play | Live? | Where a boy opens it | Owner | Waiting for |
|---|---|---|---|---|---|---|
| **The Sky Bridges** (G-CORE, G-E1G) | math facts: +, -, ×, ÷ in 6 chapters | building a path of stones up a mountain | **LIVE** | his Math line on today's list; the end of a facts lesson; Independent Study; the Game Pavilion | (done) | nothing |
| **The Word Tower** (G-E1W) | sight words, spelling, word parts, meanings, synonyms, roots | lock-and-key escape room in an old tower | **LIVE** (#1284, #1287, #1292); 2.0 doors #1321 open | the end of a word lesson; Independent Study; the Game Pavilion | (done) | nothing |
| **My Kingdom** (G-META) | every game's island, lit by mastery | a map he fills in | **LIVE** | inside the games | (done) | nothing |
| **The teacher's gap map** (G-GAPMAP) | who is stuck where, most-missed items | staff screen | **LIVE** | staff portal | (done) | nothing |
| **Staff: Curriculum › Games** | any game, every level open, nothing saved | | **LIVE** | staff portal | (done) | nothing |
| **Games on the ladder** (G-SWITCH) | each level shows on its ladder rung (#1291); review every 7 days (#1298) | | open: #1291, #1298 | | session 015qUdthhPzvE42bTnPu9xcT | main's red test (#1305) |
| **The kit** (G-KIT) | the shared director, 3D world, voice and checks on every game | | open: #1322, **on `hold` for the HoS** (no look page yet) | | session 012aQwkz9B1hYghUaQ3RKNTm | the HoS's yes (HoS question 5); no game can pass gate 3 before it is live |
| **Midbar Dash** (G-K3, kriyah) | the kriyah game: letters, nekudos, blending, tricky rules, siddur | running through the midbar | not live: **hold** for the HoS (#925) | will be: Game Pavilion, a teacher's game line, the end of a kriyah lesson | session 01HB2X6bqwLYos2DA3Q9ij6w | its own checks pass; the full run waits for main's fix (#1305); then **the recordings**, then the HoS's look and yes |
| **The Harbour Pilot** (G-E1X) | Grades 5-8 math gaps | steering a boat through a harbour | building | will be: Math line | session 01Ranvkmy5psGMsrkjXpFFHv | gate 2 waits for the look |
| **The Switch Yard** (G-E3) | grammar, sentence parts, sound patterns | running a train yard | building | | session 01L63dibSnxZk2GaHkQW2cSE | the look |
| **Snowline** (G-E2) | English phonics | skiing | building | | session 019CjfB6BY21wXNDRp | the look |
| **The Case Files** (G-E4) | capitals, punctuation, usage | a mystery in a town | building | | session 01Ngf5sWsqHV7Ec58M | the look |
| **The Star Chart** (G-K2) | shorashim, milim | aiming a telescope | building | | session 012aQwkz9B1hYghUaQ | the look; **overlaps Midbar Dash World 6** (Chumash words): HoS question 4 |
| **Build It** (G-E5), **Map and Timeline Flyer** (G-E6) | place value, fractions; maps, timelines | building; flying | building | | sessions 01BjE2DcufoH5vV8wo, 015qUdtiwmiKCRasRR | the look |
| **The Kiddush Kitchen** (G-K1) | brachos | running a kitchen | on hold | | | the HoS |
| **Science Sandbox** (G-E7), **Duel** (G-E8) | | | open | | none | a builder |
| **Chavrusa Arena, Taryag Quest, Chumash Lab, Kodesh Quest, K-1 math games** | games from before the sprint | | live | | | nothing |

## Stuck work, and the one thing that unsticks each

| What | Stuck because | The one thing |
|---|---|---|
| **7 game pull requests wait in line** (#1323, #1311, #1300 new answer kinds; #1321 Word Tower doors; #1291, #1298 ladder and review; #925 Midbar Dash) | main's Independent Study review test fails, and the full test run now often hits its 1-hour limit | #1305 fixes the test and splits the run into 3 parts; it is running now (started 11:42). When it is live, each owner merges main and re-runs once |
| **The kit** (#1322) and with it every new game's gate 3 | waits for the HoS's yes | the kit's builder publishes a look page; the HoS looks and says yes (HoS question 5) |
| Midbar Dash | the rebbe's recordings | Rabbi Khaver records the 272 clips (the list was emailed 2026-12-03) |
| The Harbour Pilot, The Switch Yard | quiet since 05:57 and 07:06, waiting for the kit | nothing to do until the kit is live |
| Any pull request's test run | flaky test `keser/tests/signin.js` | a one-line fix under `keser/` with a Keser approver: HoS question 2 |

## Questions only the HoS can answer

1. Midbar Dash: when can the kriyah clips be recorded (the list went to rabbikhaver@ today), or may another rebbe with the same havara record them?
2. A Keser test sometimes fails for no real reason and can stop any change from going live; may a Keser approver (M. Heinemann or you) approve a one-line fix?
3. (Older, in `docs/games/HOS-QUESTIONS.md`): My Kingdom as a stop under Learn; the arcade games that don't teach; "My Joke Book" in the Game Pavilion.
5. The shared game kit (#1322) is finished and waits for your yes before any new game can be completed. Its builder will send you a look page; may it go live once you have looked?
6. Context clues stay a lesson: keep them out of The Word Tower, or give them a door into it (#1321)?
4. Shorashim and milim now have two homes: World 6 of Midbar Dash (built) and The Star Chart (G-K2, being designed). Keep both, or one?

Answered 2026-12-03: every game has its own guide; English first; the Kiddush Kitchen waits; kriyah is made on its own track with recordings; Torah reading (the beat, the tune marks) stays a lesson.
