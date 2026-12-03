# Games: where everything stands (Games Lead)

One page for the whole Games Sprint. `docs/games/BOARD.md` stays the claim list; this page is the picture and the plan. The Games Lead updates it every time it wakes (a docs-only pull request).

_Last updated: 2026-12-03 04:15 UTC (Games Lead, https://claude.ai/code/session_01HB2X6dju1k1d2KwyeKQtWZ)._

## The plan: the next 5 games, in order

Live today: two learning games, **The Sky Bridges** (math facts; he builds a path of stones up a mountain) and **The Word Tower** (words; he opens locks in an old tower). Being built: **The Harbour Pilot** (Grades 5-8 math; steer a boat through a harbour) and **The Switch Yard** (plan #1, taken 03:53). Master prompt 1.5 (section 1c) adds: pick the next game from the skill ladder (the one that fills the most rungs boys are on with no game); the 5 below were chosen that way (grammar, phonics, brachos, mechanics, Chumash words have the most rungs with no game). The next 5 are picked by (a) what boys practise most after math facts: grammar and writing, reading sounds, brachos, Kodesh words; (b) a different KIND of play, setting and story shape every time (master prompt 3b f); (c) all on the one game core (`src/GameCore.js`, `src/GameCoreUI.html`), so none of them waits for the 3D kit.

| # | Row | Game | Kind of play | Setting | Story shape | Skills |
|---|---|---|---|---|---|---|
| 1 | G-E3 | **The Switch Yard** | running a train yard: each word car is switched onto the right track | a busy railway station and yard in the Golden City | keep the timetable: get every train out on time; the station grows platform by platform | nouns, verbs, describing words, sentence parts, then sound patterns (LANG.GRAM, READ.PHON) |
| 2 | G-E2 | **Snowline** | skiing: he hears a sound and carves through the gate with the letters that make it | a winter ski slope | a race against his own best, run by run, for the season's cup | English phonics: sounds, blends, reading the word fast (READ.PA, READ.PHON; never kriyah) |
| 3 | G-K1 | **The Kiddush Kitchen** | running a kitchen against the clock: each food goes onto the right bracha tray, then in the right order | a shul kitchen and simcha hall | a team to help: get the kiddush ready before davening ends; then plan the day's tefillos | which bracha, the order of brachos, the order of tefillos (LK.HAL, LK.TEF). REVIEW: Kodesh game (HoS) |
| 4 | G-E4 | **The Case Files** | a mystery: every mistake he fixes in a note, sign or letter is a clue | a town: the newspaper office, the post office, the market street | a case to solve, chapter by chapter, until the culprit is found | capitals, punctuation, usage, fragments, then worked math mistakes (LANG.MECH, LANG.USE, LANG.SENT) |
| 5 | G-K2 | **The Star Chart** | aiming a telescope: the right meaning lights the star, and stars join into a picture | an observatory roof under the night sky | build a full star chart, one constellation per chapter | shorashim, milim, prefixes and suffixes, then Aramaic key words (LK.CHU). REVIEW: Kodesh game (HoS) |

**Row 1 is taken (03:53). Start 2 builder chats now, a few minutes apart (rows 2 and 3), and the last 2 when those have a pull request open.** Every builder runs the master prompt in `docs/games/PROMPTS.md`; the board lists these rows first, so a builder that just takes "the first OPEN row" picks them in this order.

Two things every one of them needs from the core: answer **tiles** ("choices") and the world **taking the answer itself** ("custom"). Tiles are live (#1284); the Switch Yard builder adds "custom" in its own small core pull request if it is not there yet.

### Starters (paste one into a fresh Claude Code chat with tashbar-baltimore/tashbar-app selected)

**1. The Switch Yard (G-E3)**
```
You are a game builder for the Tashbar Learning app (Games Sprint). Follow the master prompt in docs/games/PROMPTS.md on a fresh origin/main of tashbar-baltimore/tashbar-app exactly (newest version wins); CLAUDE.md and CONTRIBUTING.md are binding.
Your row: G-E3 on docs/games/BOARD.md. Lock it first (claude/claim-game-G-E3); if it is taken, take the first OPEN row instead.
The game: THE SWITCH YARD. Kind of play: running a train yard; each word car rolls in and he throws the switch to send it onto the right track (noun, verb, describing word; later subject and predicate, then sound patterns), so sorting IS the move. Setting: a busy railway station and yard in the Golden City. Story shape: keep the timetable: every right switch gets a train out on time, and the station grows platform by platform; each chapter adds a new track or rule. Its island in My Kingdom is "The Sorting Market" (rename it in GK_REGIONS if the design calls for it).
Design page first (docs/games/designs/G-E3.md), then build, review and play it as a boy, one pull request.
```

**2. Snowline (G-E2)**
```
You are a game builder for the Tashbar Learning app (Games Sprint). Follow the master prompt in docs/games/PROMPTS.md on a fresh origin/main of tashbar-baltimore/tashbar-app exactly (newest version wins); CLAUDE.md and CONTRIBUTING.md are binding.
Your row: G-E2 on docs/games/BOARD.md. Lock it first (claude/claim-game-G-E2); if it is taken, take the first OPEN row instead.
The game: SNOWLINE. Kind of play: skiing down a slope; he hears a sound or a word and carves through the gate whose letters make it (single sounds, blends, digraphs, then reading whole words fast), so the answer IS the turn. Setting: a winter ski slope. Story shape: a race against his own best time, run by run, for the season's cup; each chapter opens a new run with a new twist. English phonics only (READ.PA, READ.PHON): never kriyah, which is the HoS's own lane; look at Midbar Dash (pull requests #925 and #958, on hold) so the two do not feel alike in play.
Design page first (docs/games/designs/G-E2.md), then build, review and play it as a boy, one pull request.
```

**3. The Kiddush Kitchen (G-K1)**
```
You are a game builder for the Tashbar Learning app (Games Sprint). Follow the master prompt in docs/games/PROMPTS.md on a fresh origin/main of tashbar-baltimore/tashbar-app exactly (newest version wins); CLAUDE.md and CONTRIBUTING.md are binding.
Your row: G-K1 on docs/games/BOARD.md. Lock it first (claude/claim-game-G-K1); if it is taken, take the first OPEN row instead.
The game: THE KIDDUSH KITCHEN. Kind of play: running a kitchen against the clock; each food comes out and he puts it on the right bracha tray, then lines the trays up in the right order of brachos; a later chapter plans the day's tefillos in order. Setting: a shul kitchen and simcha hall. Story shape: a team to help: get the kiddush ready before davening ends. Kodesh rules (master prompt section 5): no Divine Name, kosher food only, Hebrew words never thrown or dropped (the food moves, never the words), and the pull request says "REVIEW: Kodesh game (HoS)" with every word listed.
Design page first (docs/games/designs/G-K1.md), then build, review and play it as a boy, one pull request.
```

**4. The Case Files (G-E4)**
```
You are a game builder for the Tashbar Learning app (Games Sprint). Follow the master prompt in docs/games/PROMPTS.md on a fresh origin/main of tashbar-baltimore/tashbar-app exactly (newest version wins); CLAUDE.md and CONTRIBUTING.md are binding.
Your row: G-E4 on docs/games/BOARD.md. Lock it first (claude/claim-game-G-E4); if it is taken, take the first OPEN row instead.
The game: THE CASE FILES. Kind of play: a mystery; every mistake he finds and fixes in a note, a sign or a letter (capitals, punctuation, usage, fragments; later a worked math problem) is a clue in the case. Setting: a town: the newspaper office, the post office, the market street. Story shape: a case to solve, chapter by chapter, until the answer is found (calm and friendly, never crime or fear). It grows from the old Mistake Detective but is its own game.
Design page first (docs/games/designs/G-E4.md), then build, review and play it as a boy, one pull request.
```

**5. The Star Chart (G-K2)**
```
You are a game builder for the Tashbar Learning app (Games Sprint). Follow the master prompt in docs/games/PROMPTS.md on a fresh origin/main of tashbar-baltimore/tashbar-app exactly (newest version wins); CLAUDE.md and CONTRIBUTING.md are binding.
Your row: G-K2 on docs/games/BOARD.md. Lock it first (claude/claim-game-G-K2); if it is taken, take the first OPEN row instead.
The game: THE STAR CHART. Kind of play: aiming a telescope; the word stays still on a calm panel and he aims at the star that holds its meaning (shorashim, milim, prefixes and suffixes from the Chumash Lab word lists; later Aramaic key words); each right answer lights a star and the stars join into a picture. Setting: an observatory roof under the night sky. Story shape: build a full star chart, one constellation per chapter. Kodesh rules (master prompt section 5): no Divine Name, leave out any pasuk with one, holy words never moved roughly, and the pull request says "REVIEW: Kodesh game (HoS)" with every word listed.
Design page first (docs/games/designs/G-K2.md), then build, review and play it as a boy, one pull request.
```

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
| Plan #2-5 (Snowline, Kiddush Kitchen, Case Files, Star Chart) | | | not started | | | a builder chat each |
| **The shared 3D kit** (G-3D) | three.js from our own site for real 3D games | | **OPEN** | | none | a builder; needed before Build It, Map Flyer and Science Sandbox |

## Stuck work, and the one thing that unsticks each

| What | Stuck because | The one thing |
|---|---|---|
| Midbar Dash (#925, #958) | on `hold` since 2026-11-30; #925 also has `clash` | the HoS looks; then its builder merges main into it |
| 2.0 K game units (about 12 open) | waiting for a 2.0 approver | Mrs. Khaver or Esti look at the newest look links |
| Any pull request's test run | **flaky test:** `keser/tests/signin.js` deletes its temporary folder while a picture may still be loading (the file stream on line 16 has no error handler) | a one-line fix under `keser/`, which needs a Keser approver: HoS question 2 |
| G-3D (the 3D kit) | no builder | the next free builder after plan #2-3 |
| ART AND SOUND seat | its session stopped at its usage limit yesterday | start it again when a new game needs sounds or models |
| No game pull request is stuck now: #1289, #1291, #1292 are in tests, none failing. | | |

## Questions only the HoS can answer

1. Midbar Dash (the Kriah running game, #925 and #958) is ready and waiting for you to look: should it go live, or wait for your kriyah team?
2. A test in the Keser app sometimes fails for no real reason and can stop any change from going live; may a Keser approver (M. Heinemann or you) approve a one-line fix to it?
3. (Older, still open in `docs/games/HOS-QUESTIONS.md`): one guide character in every game (The Sky Bridges has Reb Ezra, The Word Tower has Reb Shimon: should every game share one?); My Kingdom as a stop under Learn; the arcade games that don't teach; "My Joke Book" in the Game Pavilion.
4. The plan above has two Kodesh games (The Kiddush Kitchen, The Star Chart): is the Kiddush Kitchen the right first Kodesh game, and who looks at it for you before boys see it?
