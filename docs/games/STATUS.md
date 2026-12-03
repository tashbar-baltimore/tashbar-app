# Games: where everything stands (Games Lead)

One page for the whole Games Sprint. `docs/games/BOARD.md` stays the claim list; this page is the picture and the plan. The Games Lead updates it every time it wakes (a docs-only pull request).

_Last updated: 2026-12-03 (Games Lead, https://claude.ai/code/session_01HB2X6dju1k1d2KwyeKQtWZ): moved to master prompt 2.0._01HB2X6dju1k1d2KwyeKQtWZ): the HoS's answers of 2026-12-03 (own guide per game; English first; Kodesh after the new rules; brachos waits)._01HB2X6dju1k1d2KwyeKQtWZ)._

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
| **The Sky Bridges** (G-CORE, G-E1G) | math facts: +, -, ×, ÷ in 6 chapters (river, fog, wind, eagle, summit) | building a path of stones up a mountain | **LIVE** | his Math line on today's list (the game IS his Math when his next step is facts); the end of a facts lesson; Independent Study (a teacher can put a game on his list, #1280); the Game Pavilion | (done) | nothing |
| **The Word Tower** (G-E1W) | sight words, spelling, word parts, meanings, synonyms and opposites, roots | lock-and-key escape room in an old tower | **LIVE** (#1284, #1287) | the Game Pavilion; the end of a word lesson once #1292 is live | session 01RanvkndaMdRjvBzwJ9Yywk (now also Playtest Lead) | #1292 (its Done-screen door) in tests |
| **My Kingdom** (G-META) | the map of every game: each mastered level lights a lantern on that game's island | a map he fills in | **LIVE** | a quiet "My Kingdom" on a game's map screen and after a round that mastered something | (done) | HoS question 3 |
| **The teacher's gap map** (G-GAPMAP) | each boy's levels in every game, most-missed items, answers and minutes | staff screen | **LIVE** (#1277) | staff portal | (done) | nothing |
| **Staff: Curriculum › Games** | any game as a made-up boy, every level open, nothing saved, no money | | **LIVE** | staff portal, Curriculum › Games | (done) | nothing |
| **Games on the ladder, games as review** (G-SWITCH, master prompt 1.4-1.5) | each game level shows on the ladder rung it practises (#1291); the game is the review for the skills it masters (#1289); a short review round every 7 days for a boy who finished (branch only) | | open, in tests | | session 015qUdthhPzvE42bTnPu9xcT | #1289, #1291 tests |
| **The Harbour Pilot** (G-E1X) | Grades 5-8: mental math, × ÷ by 10/100/1000, integers, fraction-decimal-percent | steering a boat through a harbour to deliver for Shabbos | building: server side and its tests done (12 levels), the world next | will be: Math line, Pavilion | session 01Ranvkmy5psGMsrkjXpFFHv | its build (last push 03:24) |
| **The Switch Yard** (G-E3, plan #1) | grammar, sentence parts, sound patterns | running a train yard | building (claimed 03:53) | will be: Writing/Reading line, Pavilion | session 01L63dibSnxZk2GaHkQW2cSE | its build |
| **Midbar Dash** (#925, #958) | Kriah running game, Worlds 1-2 and the high-end look | running | not live: tests pass, on **hold** for the HoS | will be: Game Pavilion | the HoS's kriyah lane | the HoS to look (HoS question 1) |
| **2.0 Kindergarten game units** | the 2.0 app's K-1 games | | K Kriyah 1-10 and K Numbers 1-8 went live today (approved); about 12 more wait | the 2.0 site | Mrs. Khaver / Esti | a 2.0 approver |
| **Chavrusa Arena, Taryag Quest, Chumash Lab games, K-1 math games** | games from before the sprint | | live | Arena, Game Pavilion; K-1 path | | nothing |
| Snowline, The Case Files | | | not started | | | a builder chat each |
| The Star Chart | | | not started | | | the English games first |
| The Kiddush Kitchen | | | on hold | | | the HoS |
| **The kit** (G-KIT, replaces G-3D) | the shared director, 3D world, voice and checks; two look samples for the HoS | | **OPEN** | | none | a builder, first |

## Stuck work, and the one thing that unsticks each

| What | Stuck because | The one thing |
|---|---|---|
| Midbar Dash (#925, #958) | on `hold` since 2026-11-30; #925 also has `clash` | the HoS looks; then its builder merges main into it |
| 2.0 K game units (about 12 open) | waiting for a 2.0 approver | Mrs. Khaver or Esti look at the newest look links |
| Any pull request's test run | **flaky test:** `keser/tests/signin.js` deletes its temporary folder while a picture may still be loading (the file stream on line 16 has no error handler) | a one-line fix under `keser/`, which needs a Keser approver: HoS question 2 |
| G-KIT (the kit) | no builder yet; every game's gate 2 and 3 wait for it | start one builder chat on G-KIT first |
| ART AND SOUND seat | its session stopped at its usage limit yesterday | start it again when a new game needs sounds or models |
| No game pull request is stuck now: #1289, #1291, #1292 are in tests, none failing. | | |

## Questions only the HoS can answer

1. Midbar Dash (the Kriah running game, #925 and #958) is ready and waiting for you to look: should it go live, or wait for your kriyah team?
2. A test in the Keser app sometimes fails for no real reason and can stop any change from going live; may a Keser approver (M. Heinemann or you) approve a one-line fix to it?
3. (Older, still open in `docs/games/HOS-QUESTIONS.md`): My Kingdom as a stop under Learn; the arcade games that don't teach; "My Joke Book" in the Game Pavilion.

Answered 2026-12-03: every game has its own guide; English first; the Kiddush Kitchen waits; Kodesh games (alef-beis, shorashim, milim) after the new rules.
