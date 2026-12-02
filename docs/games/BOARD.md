# Games Sprint board (HoS 2026-12-02)

Prompt: `docs/games/PROMPTS.md`. Plan: `docs/GAME-PLAN.md`. Core: `docs/games/CORE-API.md`.

_Coordinator pass 2026-12-02 12:40 UTC: G-CORE is live, so every row that needs it can start now. No other game rows are claimed yet._

**Every row is its own game** (`docs/games/PROMPTS.md` section 3b): its own mechanic, story, goals and place in the kingdom, growing chapter by chapter. Never a new skin on a live game.

**Claim a row** with the lock branch `claude/claim-game-<row>` (empty commit "claim game <row> <your session link>" on origin/main). Do not edit this board to claim; the coordinator updates it from the lock branches. Order: top to bottom. "Needs" lists rows that must be live first. Until then, build everything that does not depend on them.

| Row | What | Skills (ids) | Needs | Status | Owner (session link) | Pull requests |
|---|---|---|---|---|---|---|
| G-CORE | **The game core** (client + server: placement, item picker, rounds, stars, bests, server pay and cap, mastery, evidence) **and E1 The Sky Bridges** (math facts, 3D, the first game on it) | MATH.OPS.L03.03, L04.01, L04.04, L04.05, L04.06; division facts (evidence only) | | LIVE | https://claude.ai/code/session_01HB2X6eA5ocCPjGCZiPyJ39 | #1234 (live 2026-12-02) |
| G-E1G | **The Sky Bridges grows** (HoS 2026-12-02: "the game builds on itself ... different levels, different stories, different goals"): each chapter gets its own twist and goal on top of the facts: Meadow Valley (build; learn the rules), River Gorge (the river rises: a short streak lifts each stone above the water), Pine Cliffs (fog: the far stones show only for a moment, so he remembers the pattern), High Falls (wind: every 10th stone needs a streak of 5 to steady), Eagle Peaks (the eagle carries him to a new peak when he beats his pace), Summit Road (the whole last bridge in one go = the chapter test). A short story moment between chapters; "Next time" at the end of every visit; the trail map that fills in. | MATH.OPS facts | G-CORE (live) | OPEN | | |
| G-META | **The Kingdom map that ties every game together**: each game restores one region of the Mountain Kingdom (the bridges, the city, the library, the observatory ...); mastering skills in any game brings that region back to life on his own map; new regions open as games go live. One place he can see everything he has built. Never paid in money: built by mastery. | (all) | G-CORE | OPEN | | |
| G-3D | **The shared 3D kit**: three.js served from our own site (`web/vendor/`, licence file), a `TLG3D` helper (scene, camera, light, model loading from `art/models`, a frame budget that drops to the flat version on a slow Chromebook, reduce motion), one sample scene in the Mountain Kingdom look, tests | (all 3D games) | | OPEN | | |
| G-DOORS | **Where games live**. Done in G-CORE: the quiet "Practice game" button on the Done screen of MATH.OPS lessons, the game line on Independent Study and the standard list. Left: the same door for every other GAME and BOTH skill's game, the Game Pavilion door, the teacher's bucket editor offering games, his daily list (`src/DailyPlan.js`) | | G-CORE | OPEN | | |
| G-GAPMAP | **The teacher's gap map** (staff portal): each boy's levels in every game (mastered, working, stuck), the class's three most-missed items, answers and minutes this week. No money on staff screens. | | G-CORE | OPEN | | |
| G-E1X | **The Sky Bridges, regions 2-3** for Grades 5-8 gaps: mental math (2-digit), multiplying and dividing by 10/100/1000, integer facts, fraction-decimal-percent facts | MATH.OPS.L05.*, MATH.NUM.L07-L09, MATH.FRAC | G-CORE | OPEN | | |
| G-E1W | **Word game on the fast core** (a new world and story): vocabulary meanings, roots and affixes, synonyms and antonyms, sight words, spelling patterns | READ.VOC.*, READ.PHON.L03-L05 (word level) | G-CORE | OPEN | | |
| G-E5 | **Build It (3D)**: build numbers from blocks and trade tens; cut, stack and compare fractions; find equal fractions; area and volume by building | MATH.PV.*, MATH.FRAC.*, MATH.GEO (area, volume) | G-3D, G-CORE | OPEN | | |
| G-E6 | **Map and Timeline Flyer (3D)**: fly to places on a real globe and map (continents, states, directions, Eretz Yisroel); put events in order on a timeline you fly along; person to event | SS.GEO.*, SS.HIST.*, SS.JHIST.*, LK.NAV | G-3D, G-CORE | OPEN | | |
| G-E3 | **Sort It**: sort fast into the right place (noun, verb or describing word; sentence parts; sound patterns; which bracha; trop); a world and a mechanic where sorting IS the move | LANG.GRAM.*, READ.PHON.*, LK.HAL (brachos) | G-CORE | OPEN | | |
| G-E4 | **Fix-It Detective** (grows from Mistake Detective): find and fix the mistake in sentences (capitals, punctuation, usage, fragments) and in worked math | LANG.MECH.*, LANG.USE.*, LANG.SENT.*, math mistakes | G-CORE | OPEN | | |
| G-E7 | **Science Sandbox (3D)**: orbit the sun and moon, build landforms with water and wind, grow a plant, heat and cool matter; "what happens if" with a prediction first | SCI.SKY, SCI.LAND, SCI.PLANT, SCI.MATT | G-3D, G-CORE | OPEN | | |
| G-K1 | **Kodesh: brachos and tefillah**: which bracha on which food and in what order; the order of the tefillos; which tefillah when; key words of davening. REVIEW: Kodesh game (HoS) | LK.HAL, LK.TEF | G-CORE | OPEN | | |
| G-K2 | **Kodesh: Chumash and Gemara words**: shorashim, milim, prefixes and suffixes (from the Chumash Lab word lists), building the pasuk in order, Aramaic key words. REVIEW: Kodesh game (HoS) | LK.CHU, Mishnah and Gemara words | G-CORE | OPEN | | |
| G-E8 | **Duel**: the Chavrusa Arena (`src/Arena.js`) uses every game's items, so two boys can duel on any game skill | (all) | G-CORE | OPEN | | |
| G-E2 | **Sound Runner** for English phonics (hear it, tap it; blend; read the word fast). Work with the HoS's kriyah lane so the two feel alike; never build kriyah games | READ.PA.*, READ.PHON.* | G-CORE | OPEN | | |

**Seats** (`claude/seat-game-<seat>`): GAMES COORDINATOR, PLAYTEST LEAD, ART AND SOUND (`docs/games/PROMPTS.md` section 8).
