# Where everything stands: 1.0 → 2.0 (and the games)

Written 2026-12-15 05:10 UTC from GitHub (every branch with work not yet on main since 2026-11-25: 146 open jobs, 67 with a pull request). The one spot keeps this page current: every builder updates its own line when it pushes.

**The plan (HoS):** what needs to be learned is learned in a lesson; everything else is played in a game. Every rung of the skill ladder = a lesson (first half) + its game level (second half). Review it all at once: `/all/` in the one spot, and the picture page (every screen, no playing).

**Status words:** MOVING = a commit in the last 2 days · QUIET = nothing for 3+ days, needs a builder (prompt in `RESTART-PROMPTS.md`) · WAITS = waits on something named · IN = already in the one spot.

## A. 2.0 lessons and pieces (in the one spot, `claude/v2-all`)

| Job | What | State | Where | Next step |
|---|---|---|---|---|
| A1 | **Royal Road home** (boys, staff, parents) | MOVING, IN | `claude/sweet-euler-2m2yex` | keep landing in the one spot |
| A2 | **The lesson engine** (Math engine = every lesson's engine, decision 4) | MOVING, IN | `claude/intelligent-lovelace-7ril24` (Grade 2: 22 lessons, Grade 3: 16, building measurement) | move the player into `v2/app/stage/` with a README; then each piece moves onto it |
| A3 | **Kindergarten Kriyah** Units 1-10 | IN (live on the 2.0 site) | main | NOT YET IN: Unit 10 spoken lines (`v2-k-kriyah-unit10`), two new games Memory Match and Sound Hopscotch (`v2-k-kriyah-new-games`), clarity round 7 (`k-clarity-wip/review-kriyah`); then onto the engine |
| A3b | **Kriyah Kingdom** (new kriyah game site, recordings, checkup, rebbe sheet) | MOVING, NOT in 2.0 | `claude/lucid-gates-yf8of1`, own site `kriah-site/` | HOS QUESTION: part of 2.0 (the one spot) or its own site? |
| A4 | **Kindergarten Numbers** Units 1-15 + graduation | QUIET since 12-02, IN | PRs #253-#1233 (a stack of 16) | Units 9-15 were built on an OLDER Units 1-8: rebuild them on the live 1-8, then ONE pull request for the year |
| A5 | **Kindergarten ABC** Units 1-3, Review A, calm sample | QUIET since 11-30, IN | PRs #252, #317, #595, #603, #610, #612, #809 | NOT YET IN: Unit 4 (`v2-k-abc-unit4`), `v2-k-abc-calm`; then one pull request |
| A6 | **Kindergarten Shapes** (the year) | QUIET since 12-02, IN | PRs #257, #260, #293, #301 | one pull request with the graphics |
| A7 | **Grade 1 Math** map, Units 1-2 | QUIET since 11-27, IN | PRs #578, #601, #623 | NOT YET IN: Unit 3 (`v2-g1-math-unit3`); Units 4-15 not built |
| A8 | **Reading Grades 2-8** (Review Rooms = the plan) | MOVING, IN | `claude/focused-cerf-9arl4f`, `claude/funny-thompson-f34ryz` (8 lessons ready, 9 rooms) | apply the HoS's 8 reading notes (`reviews/reading-hos-notes.md`); move onto the engine |
| A8b | **Grade 2 "Why?" lesson** (the 6-step sample the HoS shaped) | sample page, NOT 2.0 code | `docs/curriculum-sampling/READING/` on `claude/inspiring-hawking-fi7rh0` | rebuild it on the engine inside the Review Rooms piece |
| A9 | **Kodesh: Chumash daily + Chumash & Timeline Lab** | QUIET since 11-26, IN | PRs #542, #532 | onto the engine; its game half is The Star Chart (paused) |
| A10 | **Math ladder sample, Block Builders workbook, Extras, Gallery** | IN | #438, #264, `gifted-darwin-v7advy`, `charming-shannon-e36b4o` | keep as reference pieces |

## B. Games (the second half of each lesson; built on the 1.0 game core, server pays)

| Job | Game | Skills (its rungs) | State | Next step |
|---|---|---|---|---|
| B1 | **The Sky Bridges** | Math facts | LIVE, MOVING (`work-game-G-E1G-4`) | more chapters for every fact rung |
| B2 | **The Word Tower** | vocabulary; key words of every reading lesson | LIVE, MOVING (`work-game-G-E1W-4`) | the key-word round for each reading lesson |
| B3 | **The handoff** (lesson opens its game by itself) | every rung with a game | MOVING (`work-flow-C-FLOW-2`, 12-14) | also in the 2.0 lesson player (see the HOS QUESTION below) |
| B4 | **Snowline** | phonics (READ.PA, READ.PHON) | QUIET since 12-09, WAITS (art) | check the art inbox; build everything that does not wait on art |
| B5 | **The Builders' Yard** | place value, trading, fractions | QUIET since 12-09, WAITS (art) | same |
| B6 | **The Case Files** | capitals, punctuation, usage | QUIET since 12-10, WAITS (people pictures) | same |
| B7 | **The Switch Yard** | grammar | QUIET since 12-09, WAITS (art) | same |
| B8 | **The Harbour Pilot** | number line, decimals | QUIET since 12-14 | sample, chapter 1 |
| B9 | **Midbar Dash** (kriyah speed) | kriyah | WAITS on the HoS since 12-08 (#925, clashes with main) | the HoS's answer; then main merged in |
| B10 | Game kit (look, voice, checks) | all games | QUIET since 12-08 (`work-game-G-KIT-3`) | only what a game asks for |
| — | Paused by the HoS: The Star Chart, The Map Tower, The Sky Garden, The Kiddush Kitchen | | PAUSED | nothing |
| — | Not started: Measurement game, Shapes and graphs game, Fluency game, Balance game | | OPEN | after B4-B8 |

## C. 1.0 work that is stuck (blocks a clean move to 2.0)

| Job | What | State | Next step |
|---|---|---|---|
| C1 | **13 line-edit pull requests** (#1208-#1226, plain words in Grades 3-7) | tests fail + clash with main since 12-02 | merge main into each, fix, get them green (they go live by themselves) |
| C2 | #1411, #1336 (Chromebook controls), #1334 (Music Pavilion), #726 (blocks to 999), #1480 (parent replies) | tests fail | same: find the cause, fix, green, or close with a reason |
| C3 | ~25 lesson batch branches from 11-28 to 12-01 (`newlessons-*`, `work-G*-*`) with no pull request | QUIET 2 weeks | the lesson coordinator checks each against master prompt 5: finish, or mark "superseded" on the board |
| C4 | Staff portal pieces with no pull request (`hopeful-ride-zzon4y-*`: Class Chidon door, lessons as a spreadsheet, skill flow chart, subject for one boy, Teach it together) | QUIET since 12-02 | open their pull requests (or fold them into one) |
| C5 | Old docs pull requests (#491, #517, #535, #548) | QUIET since 11-26 | close as done |
| C6 | Keser (#1193, #1333, #1415, #1422) | wait for a Keser approver | not ours: Mrs. Heinemann's |

## D. How 2.0 goes live (unchanged rule, new approver)

A piece goes live from its OWN pull request to main once an approver (now including Rabbi Khaver) looks at its look link and says yes. Most 2.0 pull requests today are old stacks that no longer match the one spot. So for each piece: one fresh pull request made from its folders in the one spot, its look link to the HoS, his yes, and it is live. Order: A3 (K Kriyah extras), A4, A5, A6 (Kindergarten first: those boys use 2.0 already), then A2's Math, then A8 Reading.

## HOS QUESTIONS
1. Kriyah Kingdom: part of 2.0 (the one spot) or its own site?
2. The games are built on the 1.0 game core (it pays and records on the server). Recommendation: keep them there, and let the 2.0 lesson player open the game level as its second half, the same way the handoff (B3) does in 1.0. No game gets rebuilt. Yes?
3. Midbar Dash (#925), waiting since 12-08: go on with it?
