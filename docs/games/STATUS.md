# Games: where everything stands (Games Lead)

One page for the whole Games Sprint. `docs/games/BOARD.md` stays the claim list; this page is the picture and the plan. The Games Lead updates it every time it wakes (a docs-only pull request).

_Last updated: 2026-12-03 04:40 UTC (Games Lead, https://claude.ai/code/session_01HB2X6dju1k1d2KwyeKQtWZ): the HoS's answers of 2026-12-03 (own guide per game; English first; Kodesh after the new rules; brachos waits)._01HB2X6dju1k1d2KwyeKQtWZ)._

## The plan: the next 5 games, in order

Live today: two learning games, **The Sky Bridges** (math facts; he builds a path of stones up a mountain) and **The Word Tower** (words; he opens locks in an old tower). Being built: **The Harbour Pilot** (Grades 5-8 math; steer a boat through a harbour) and **The Switch Yard** (plan #1, taken 03:53). Master prompt 1.5 (section 1c) adds: pick the next game from the skill ladder (the one that fills the most rungs boys are on with no game); English first (grammar, phonics, mechanics have the most rungs with no game), then Kodesh (HoS 2026-12-03, below). The next 5 are picked by (a) what boys practise most after math facts: grammar and writing, reading sounds, brachos, Kodesh words; (b) a different KIND of play, setting and story shape every time (master prompt 3b f); (c) all on the one game core (`src/GameCore.js`, `src/GameCoreUI.html`), so none of them waits for the 3D kit.

**The HoS, 2026-12-03:** "every game should have their own guide. I wouldn't run to the kiddish kitchen yet. Let's first focus on English, and we'll do Kriya alphabets, Shirashim, Milim, things like that. Before we go to Brachos, we could map it based on those games that we have, the Torah games that we have in the app ... we're making new rules in another chat that everyone's gonna have to follow."

So the order is: **English first** (games 1-3 now), then **Kodesh: the alef-beis (kriyah), shorashim and milim** once the new rules from the HoS's other chat are in (and after mapping the Torah games we already have, below). **Brachos (The Kiddush Kitchen) waits.**

| # | Row | Game | Kind of play | Setting | Story shape | Skills | When |
|---|---|---|---|---|---|---|---|
| 1 | G-E3 | **The Switch Yard** | running a train yard: each word car is switched onto the right track | a busy railway station and yard in the Golden City | keep the timetable: get every train out on time; the station grows platform by platform | nouns, verbs, describing words, sentence parts, then sound patterns (LANG.GRAM, READ.PHON) | building now |
| 2 | G-E2 | **Snowline** | skiing: he hears a sound and carves through the gate with the letters that make it | a winter ski slope | a race against his own best, run by run, for the season's cup | English phonics: sounds, blends, reading the word fast (READ.PA, READ.PHON) | start now |
| 3 | G-E4 | **The Case Files** | a mystery: every mistake he fixes in a note, sign or letter is a clue | a town: the newspaper office, the post office, the market street | a case to solve, chapter by chapter | capitals, punctuation, usage, fragments (LANG.MECH, LANG.USE, LANG.SENT) | start now |
| 4 | G-K2 | **The Star Chart** | aiming a telescope: the right meaning lights the star | an observatory roof under the night sky | build a full star chart, one constellation per chapter | shorashim and milim, then prefixes and suffixes (LK.CHU) | **waits for the HoS's new rules** |
| 5 | G-K3 | **Kriyah: the alef-beis** (a new row; its kind of play is set by the new rules) | | | | the letters and nekudos | **waits for the HoS's new rules** |
| later | G-K1 | The Kiddush Kitchen | running a kitchen | shul kitchen | get the kiddush ready | brachos, tefillos | **on hold (HoS 2026-12-03)** |

**Start 2 builder chats now, a few minutes apart: Snowline and The Case Files** (The Switch Yard has a builder). No Kodesh game starts until the HoS's new rules are in.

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

So shorashim and milim already have practice (the Chumash Lab) and the alef-beis has several (Kodesh Quest, 2.0 K Kriyah, Midbar Dash). A new Kodesh game should do what they do not: run on the game core so it counts for mastery, gives his rebbe the evidence and pays like every game. The skill-by-skill map goes into `docs/games/COVERAGE.md` once the new rules say how.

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

**3. The Case Files (G-E4)**
```
You are a game builder for the Tashbar Learning app (Games Sprint). Follow the master prompt in docs/games/PROMPTS.md on a fresh origin/main of tashbar-baltimore/tashbar-app exactly (newest version wins); CLAUDE.md and CONTRIBUTING.md are binding.
Your row: G-E4 on docs/games/BOARD.md. Lock it first (claude/claim-game-G-E4); if it is taken, take the first OPEN row instead.
The game: THE CASE FILES. Kind of play: a mystery; every mistake he finds and fixes in a note, a sign or a letter (capitals, punctuation, usage, fragments; later a worked math problem) is a clue in the case. Setting: a town: the newspaper office, the post office, the market street. Story shape: a case to solve, chapter by chapter, until the answer is found (calm and friendly, never crime or fear). It grows from the old Mistake Detective but is its own game.
Design page first (docs/games/designs/G-E4.md), then build, review and play it as a boy, one pull request.
```

**Later (on hold, HoS 2026-12-03): The Kiddush Kitchen (G-K1)**
```
You are a game builder for the Tashbar Learning app (Games Sprint). Follow the master prompt in docs/games/PROMPTS.md on a fresh origin/main of tashbar-baltimore/tashbar-app exactly (newest version wins); CLAUDE.md and CONTRIBUTING.md are binding.
Your row: G-K1 on docs/games/BOARD.md. Lock it first (claude/claim-game-G-K1); if it is taken, take the first OPEN row instead.
The game: THE KIDDUSH KITCHEN. Kind of play: running a kitchen against the clock; each food comes out and he puts it on the right bracha tray, then lines the trays up in the right order of brachos; a later chapter plans the day's tefillos in order. Setting: a shul kitchen and simcha hall. Story shape: a team to help: get the kiddush ready before davening ends. Kodesh rules (master prompt section 5): no Divine Name, kosher food only, Hebrew words never thrown or dropped (the food moves, never the words), and the pull request says "REVIEW: Kodesh game (HoS)" with every word listed.
Design page first (docs/games/designs/G-K1.md), then build, review and play it as a boy, one pull request.
```

**4. The Star Chart (G-K2): do not start until the HoS's new rules are in**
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
| Snowline, The Case Files | | | not started | | | a builder chat each |
| The Star Chart, Kriyah alef-beis | | | not started | | | the HoS's new rules |
| The Kiddush Kitchen | | | on hold | | | the HoS |
| **The shared 3D kit** (G-3D) | three.js from our own site for real 3D games | | **OPEN** | | none | a builder; needed before Build It, Map Flyer and Science Sandbox |

## Stuck work, and the one thing that unsticks each

| What | Stuck because | The one thing |
|---|---|---|
| Midbar Dash (#925, #958) | on `hold` since 2026-11-30; #925 also has `clash` | the HoS looks; then its builder merges main into it |
| 2.0 K game units (about 12 open) | waiting for a 2.0 approver | Mrs. Khaver or Esti look at the newest look links |
| Any pull request's test run | **flaky test:** `keser/tests/signin.js` deletes its temporary folder while a picture may still be loading (the file stream on line 16 has no error handler) | a one-line fix under `keser/`, which needs a Keser approver: HoS question 2 |
| G-3D (the 3D kit) | no builder | the next free builder after Snowline and The Case Files |
| ART AND SOUND seat | its session stopped at its usage limit yesterday | start it again when a new game needs sounds or models |
| No game pull request is stuck now: #1289, #1291, #1292 are in tests, none failing. | | |

## Questions only the HoS can answer

1. Midbar Dash (the Kriah running game, #925 and #958) is ready and waiting for you to look: should it go live, or wait for your kriyah team?
2. A test in the Keser app sometimes fails for no real reason and can stop any change from going live; may a Keser approver (M. Heinemann or you) approve a one-line fix to it?
3. (Older, still open in `docs/games/HOS-QUESTIONS.md`): My Kingdom as a stop under Learn; the arcade games that don't teach; "My Joke Book" in the Game Pavilion.

Answered 2026-12-03: every game has its own guide; English first; the Kiddush Kitchen waits; Kodesh games (alef-beis, shorashim, milim) after the new rules.
