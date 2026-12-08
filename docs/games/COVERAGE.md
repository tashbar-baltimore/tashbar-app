# Games coverage map (master prompt 1.4, section 1b, step 1)

The school, 2026-12-03: "the game should be the drills, the game should be the repetition." A lesson teaches; a game practises. This map
says, skill by skill, which game is the practice, which doors already open it, and what old practice still has to move to the staff shelf.
**Keep it current:** every game pull request updates its rows. Newest facts win; cite `file:line` when you change a row.

Status words: **LIVE** (game on main, tested), **ROW** (a board row will build it, `docs/games/BOARD.md`), **NONE** (no game planned yet).

## 1. Live games and the skills they cover

| Game | Skill (lesson id) | Game levels | Masters it? |
|---|---|---|---|
| The Sky Bridges (`sky`, `src/GameSky.js:37`) | MATH.OPS.L03.03 addition and subtraction facts | A1-A6, S1, S2 | yes |
| | MATH.OPS.L04.04 times 0-2, 5, 10 | M1-M3 | yes |
| | MATH.OPS.L04.05 | M4-M6 | yes |
| | MATH.OPS.L04.06 | M7-M9 | yes |
| | MATH.OPS.L04.01 all times tables | MX | yes |
| | MATH.OPS.L04.02 division | D1, D2 | evidence only (the lesson teaches more than the facts, `src/GameSky.js:5`) |

| The Switch Yard (`switch`, `src/GameSwitch.js`, G-E3) | LANG.GRAM.L01.01, L01.02, L02.01, L02.02, L02.03, L03.01, L03.03, L03.05, L03.02, L04.04, L04.05, L04.06, L04.07 (one rung per level, ladder order) | N1; N2, N3; P1; D1, D2; T1; P2; G1, G2; A1, A2; T2, F1; J1, J2, J3; B1; T3; T4, F2 | evidence only (LANG.GRAM is BOTH: the lesson check decides) |

The Word Tower (G-E1W) is live too; no other game is registered in `GC_GAMES` yet. My Kingdom has 8 more regions waiting for games (`src/GameKingdom.js:12`).

## 2. The doors (version 1.4: every door a boy practises through opens the skill's game)

| Door | Sky Bridges | Every future game | Notes |
|---|---|---|---|
| Today's list | LIVE (#1272) | automatic | A MATH/READ/LANG line whose next step is in a game's `masters` IS the game (`src/DailyPlan.js:79`). Other subjects (KODESH, KNOW) need the same when they get games. |
| Staff skill ladder | LIVE: each game level shows on its rung ("Practise: The Sky Bridges (Times 3, Times 4, Times 6)") | automatic | `gcLadder` (src/GameCore.js) from each level's `skill`; drawn in `src/StaffHub.html` `glLine`. |
| Game Pavilion | LIVE (#1274) | automatic | Every `TLGAME.list()` game is a tile (`src/ShCity.html`). |
| Lesson Done screen | LIVE for MATH.OPS L03-L06, grade 2+ | automatic | The core offers "Practice game: <name>" on the Done screen of any lesson a game `covers` (`src/GameCoreUI.html`, `TLGAME.gameFor`). It opens straight into a round on that lesson's rung (the level he works on, else one he finished; `TLGAME.rungLevel`, master prompt 1.5). |
| Independent Study, standard list | LIVE: the autopilot list includes `sky` (`src/ClassesBucket.js:274`) | automatic | The boy's card names the game's subject ("Math game", `src/ClassMode.html:307`, #1280). |
| Teacher assigns | LIVE (#1280): Change his list has a Games row | automatic | Every game on the core (`ycGamesFor_`, `src/ClassesBucket.js`) with its subject; the boy gets the game itself. |
| Review (Daily Mix, Quick review) | LIVE: a skill a game masters is kept strong inside the game | automatic | The Daily Mix (`src/Review.html`), Quick review and the review inside lessons (`src/MasteryReview.html`) and the Quick review line's count (`ycReviewDue_`) leave out every skill in a game's `skills` / `masters` (`TLGAME.practises`). The game's item picker brings mastered levels back; once every level is done, the game comes back on his Independent Study list for one short review round when he has played none in 7 days (`gcBucketLine_`, `GC.REVIEW_GAP`). |

## 3. Old practice for covered skills (moves to the staff shelf, never deleted)

The staff shelf (one staff-only place under Curriculum, by skill) does not exist yet; building it is part of step 3.

| Covered skill | Old practice a boy is still offered | Where | Move when |
|---|---|---|---|
| MATH.OPS.L03.03, L04.01, L04.04-06 | Daily Mix and Quick review questions for these lessons | `src/Review.html`, `src/MasteryReview.html` | done: no boy is offered them; the game keeps them strong |
| same | Times Tables land in Kodesh Quest | `src/KinderKriyah.html`, `packs/KodeshQuestPage.html` | check its items first; if it is the same facts, Sky Bridges takes its place |

The teaching lessons themselves (the unit opener and each lesson's I do, we do, you do, check) stay on the boys' path: only practice moves.

## 4. Practice with no game yet (the gaps, biggest first)

| Practice a boy does now | Skills | Game |
|---|---|---|
| Lesson practice phases and review for reading words, phonics, sight words, vocabulary | READ.PHON, READ.VOC, READ.PA | ROW G-E1W (word game), G-E2 (Sound Runner) |
| Grammar beyond the Switch Yard's lines (adverbs, abstract nouns, sentence parts), mechanics, usage, sentences | LANG.GRAM, LANG.MECH, LANG.USE, LANG.SENT | ROW G-E3 later chapters (The Switch Yard), G-E4 (Fix-It Detective) |
| Place value, fractions, area and volume | MATH.PV, MATH.FRAC, MATH.GEO | ROW G-E5 (Build It) |
| Mental math, x10/100/1000, integers, fraction-decimal-percent facts | MATH.OPS.L05, MATH.NUM.L07-L09 | ROW G-E1X |
| Multi-digit carry and borrow (Block Builders workbook, `src/BlockBuilders.js`) | MATH.OPS (multi-digit) | NONE yet: name a row |
| Maps, timelines, people and events | SS.GEO, SS.HIST, SS.JHIST | ROW G-E6 |
| Science | SCI.* | ROW G-E7 |
| Brachos, tefillah; Chumash and Gemara words | LK.HAL, LK.TEF, LK.CHU | ROW G-K1, G-K2 (Kodesh Quest stays until then) |
| Worksheets a teacher hands out (`{t:'sheet'}`) | not tied to a skill | teacher's tool: stays |

Not practice, so not on this map: Chavrusa Arena (a duel; row G-E8 feeds it game items), Mistake Detective (error spotting; row G-E4 grows it),
Torah Games (outside games, pays and saves nothing), the K-1 games path (already games), Pathfinder and level checks (assessment).

## 5. Next pull requests (in order)

1. (done in #1280) Teacher's list editor offers games; the card names the game's subject.
2. (done) The Done-screen door is in the game core for every game (`covers`).
3. (done) Review leaves game skills to the game; a boy who finished every level gets a review round every 7 days.
4. The staff shelf, then the old practice for MATH.OPS facts moves there (with a test that no boy is offered it).

## 6. The ladder inventory (master prompt 1.5, section 1c)

Every rung of the ladder (`src/Placement.js` MATH_K8, READ_K8 and the other subject ladders, in teaching order) gets two marks, one per track:
**Teach** (the lesson that teaches the rung: `live` Round 2 shape, `old` shape needs work, `missing`) and **Practise** (`game: <game> <levels>`, `row <board row>`, or `old` practice still waiting).
Games sessions fill the Practise column and build games; lesson sessions fill the Teach column and strengthen lessons. Each names the gap it sees on the other track here.
Rows start with the rungs a game already covers; add every other rung, subject by subject, rungs most boys are on first.

### Math, operations (MATH.OPS, Grades 2-4)

| Rung (teaching order) | Skill | Teach | Practise |
|---|---|---|---|
| MATH.OPS.L02.02 Block Quest | Subtract within 20 | see lesson board | early practice for Sky Bridges S1-S2 (they record under L03.03, the fluency rung) |
| MATH.OPS.L02.04 Doubles | Doubles and near doubles | see lesson board | early practice for Sky Bridges A2, A4 (record under L03.03) |
| MATH.OPS.L02.05 Make Ten | Make ten to add | see lesson board | early practice for Sky Bridges A3 (records under L03.03) |
| MATH.OPS.L03.03 Fact Flash | Add and subtract within 20 from memory | see lesson board | **game: The Sky Bridges A1-A6, S1, S2** (masters it) |
| MATH.OPS.L04.04 Easy Times | Multiply by 0, 1, 2, 5 and 10 | see lesson board | **game: The Sky Bridges M1-M3** (masters it) |
| MATH.OPS.L04.05 Times Tower 3-4-6 | Multiply by 3, 4 and 6 | see lesson board | **game: The Sky Bridges M4-M6** (masters it) |
| MATH.OPS.L04.06 Times Tower 7-8-9 | Multiply by 7, 8 and 9 | see lesson board | **game: The Sky Bridges M7-M9** (masters it) |
| MATH.OPS.L04.01 Times Table Champion | Multiplication facts to 10 x 10 | see lesson board | **game: The Sky Bridges MX** (masters it) |
| MATH.OPS.L04.02 Missing Factor | Division facts as missing factors | see lesson board | game: The Sky Bridges D1-D2 (evidence only; the lesson teaches more than the facts) |

The L02 rungs are Grade 1 (the K-1 games path, `tests/lib/k1home.js`); Sky Bridges is Grade 2 and up, so those rows say where the facts are first met, not a door.

### Language, grammar (LANG.GRAM, Grades K-3, the GRAM lane in teaching order)

| Rung (teaching order) | Skill | Teach | Practise |
|---|---|---|---|
| LANG.GRAM.L01.01 Naming Words | Nouns | see lesson board | game: The Switch Yard N1 |
| LANG.GRAM.L01.02 Action Words | Verbs | see lesson board | game: The Switch Yard N2, N3 |
| LANG.GRAM.L02.01 One or Many | Plurals with -s and -es | see lesson board | game: The Switch Yard P1 |
| LANG.GRAM.L02.02 Describing Words | Adjectives | see lesson board | game: The Switch Yard D1, D2 |
| LANG.GRAM.L02.03 Then and Now | Past, present, future verbs | see lesson board | game: The Switch Yard T1 |
| LANG.GRAM.L03.01 Irregular Plurals | Feet, mice, children | see lesson board | game: The Switch Yard P2 |
| LANG.GRAM.L03.03 A Flock of Words | Collective nouns | see lesson board | game: The Switch Yard G1, G2 (G2: is / are with group words) |
| LANG.GRAM.L03.04 Myself, Himself | Reflexive pronouns | see lesson board | taught only in this game (a word choice, not a sort): needs a word game |
| LANG.GRAM.L03.05 How Did He Do It? | Adjective or adverb | see lesson board | game: The Switch Yard A1, A2 (A2: choose soft or softly) |
| LANG.GRAM.L03.06 Best Describer | The strongest describing word | see lesson board | taught only (judgement, not a sort) |
| LANG.GRAM.L03.02 Irregular Past | Went, saw, told | see lesson board | game: The Switch Yard T2, F1 |
| LANG.GRAM.L04.04 What Job Does It Do? | The job in the sentence | see lesson board | game: The Switch Yard J1, J2, J3 (J3: the adverb job) |
| LANG.GRAM.L04.05 Kindness and Courage | Abstract nouns | see lesson board | game: The Switch Yard B1 |
| LANG.GRAM.L04.06 Walked, Walk, Will Walk | Past, present, future tense | see lesson board | game: The Switch Yard T3 |
| LANG.GRAM.L04.07 Sang, Brought, Thought | Irregular past | see lesson board | game: The Switch Yard T4, F2 |

LANG.GRAM is a BOTH unit, so The Switch Yard never masters a lesson and does not replace the lesson line on today's list (that door is keyed on `masters`); its doors are the Done screen (`covers`), the Game Pavilion, Independent Study and a teacher's list.
