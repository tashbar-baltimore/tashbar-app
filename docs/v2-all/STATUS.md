# Where everything stands: 1.0 → 2.0 (and the games)

> **NEW (HoS 2026-12-20): Teach, practice, deepen.** Fix list F1-F7 in `docs/TEACH-PRACTICE-DEEPEN.md` section 6: claim a line here (seat, session, F-number), oldest first. Prompt for builders already working: `docs/v2-all/UPGRADE-PROMPT-2026-12-20.md`. Starting a new subject: `docs/v2-all/START-NEXT-SUBJECT.md`. **Word Study and Spelling is the subject now in progress** (section H). Also new and IRONCLAD: "Khan Academy level, meaningful, never boring" and "Plain words" (CLAUDE.md; checks S1 and W1).

Written 2026-12-15 05:10 UTC from GitHub (every branch with work not yet on main since 2026-11-25: 146 open jobs, 67 with a pull request). The one spot keeps this page current: every builder updates its own line when it pushes.

**The plan (HoS):** what needs to be learned is learned in a lesson; everything else is played in a game. Every rung of the skill ladder = a lesson (first half) + its game level (second half). Review it all at once: `/all/` in the one spot, and the picture page (every screen, no playing).

**Kriyah (HoS 2026-12-20):** every 2.0 Kriyah piece (A3, A3b, B9 and anything new) follows `KRIYAH-PLAN.md`: 2.0's own Kriyah ladder, taught the mesorah way (aloud, whisper, think). Nothing is copied from any Kriyah book. Its turn comes after math, word study and spelling, grammar, and reading.

**Money (HoS 2026-12-20, later the same day): "We will be using money big time in 2.0 ... all lessons and games will have money attached to it, and attendance and accomplishments will also have money. It will be a very central part of the experience."** Money is central to 2.0. Keep every money place (the My Money door and its rooms, jars, rewards); remove none of it. Amounts are still set only by the server, and the new money system (store, canteen, staff sign-out sheets) is still to come.

**Words (HoS 2026-12-20): "Instead of it saying boy, it should always say student. It should be gender neutral."** Every 2.0 screen says student (never boy) and they/their (never he/his) about the person using it. Stories may still have boy characters.

**Status words:** MOVING = a commit in the last 2 days · QUIET = nothing for 3+ days, needs a builder (prompt in `RESTART-PROMPTS.md`) · WAITS = waits on something named · IN = already in the one spot.

## A. 2.0 lessons and pieces (in the one spot, `claude/v2-all`)

| Job | What | State | Where | Next step |
|---|---|---|---|---|
| A1 | **Royal Road home** (boys, staff, parents) | MOVING, IN | `claude/sweet-euler-2m2yex` | keep landing in the one spot |
| A2 | **The lesson engine** (Math engine = every lesson's engine, decision 4) | MOVING, IN | `claude/intelligent-lovelace-7ril24` (Grade 2: 22 lessons, Grade 3: 16, building measurement) | move the player into `v2/app/stage/` with a README; then each piece moves onto it |
| A3 | **Kindergarten Kriyah** Units 1-10 | LEFT FOR LATER (HoS 12-15); IN (live on the 2.0 site) | main | NOT YET IN: Unit 10 spoken lines (`v2-k-kriyah-unit10`), two new games Memory Match and Sound Hopscotch (`v2-k-kriyah-new-games`), clarity round 7 (`k-clarity-wip/review-kriyah`); then onto the engine |
| A3b | **Kriyah Kingdom** (new kriyah game site, recordings, checkup, rebbe sheet) | MOVING, its own site (HoS 12-15: stays its own site for now) | `claude/lucid-gates-yf8of1`, `kriah-site/` | nothing for the one spot now |
| A4 | **Kindergarten Numbers** Units 1-15 + graduation | **TIDY 12-18: FINISH** in K1M (Prompt F, HoS 12-18 "all K-1 moves to 2.0"): K1-MOVE.md makes K Numbers Units 1-15 the game halves of the K-M rungs; LEFT FOR LATER (HoS 12-15: K-2 another time); was QUIET since 12-02, IN | PRs #253-#1233 (a stack of 16) | Units 9-15 were built on an OLDER Units 1-8: rebuild them on the live 1-8, then ONE pull request for the year |
| A5 | **Kindergarten ABC** Units 1-3, Review A, calm sample | **TIDY 12-18: FINISH** in K1M (Prompt F): K1-MOVE.md 1.3 and 2.3 make the K ABC units the game halves of the K English rungs (K-R); LEFT FOR LATER (HoS 12-15: K-2 another time); was QUIET since 11-30, IN | PRs #252, #317, #595, #603, #610, #612, #809 | NOT YET IN: Unit 4 (`v2-k-abc-unit4`), `v2-k-abc-calm`; then one pull request |
| A6 | **Kindergarten Shapes** (the year) | **TIDY 12-18: FINISH** in K1M (Prompt F): the K Shapes games are the game halves of Shapes K-S1..S14 (K1-MOVE.md 2.2); LEFT FOR LATER (HoS 12-15: K-2 another time); was QUIET since 12-02, IN | PRs #257, #260, #293, #301 | one pull request with the graphics |
| A7 | **Grade 1 Math** map, Units 1-2 | **TIDY 12-18: FINISH** in K1M (Prompt F): Grade 1 Math is the 25 engine lessons in `g1-math/` (seat 2L0) plus Units 1-2 as games (K1-MOVE.md); LEFT FOR LATER (HoS 12-15: K-2 another time); was QUIET since 11-27, IN | PRs #578, #601, #623 | NOT YET IN: Unit 3 (`v2-g1-math-unit3`); Units 4-15 not built |
| A8 | **Reading Grades 2-8** (Review Rooms = the plan) | MOVING, IN; J3 (session_01WBvMWymsziSWuQW6gMYBVh, branch `claude/happy-keller-38a0vn`) 2026-12-18: **51 of 52 lessons PREVIEW READY** by check-all (new odd-shape and pictures-missing rules, MISTAKES 111-114; fresh delta reviews, played at 1366x768 and phone); only T-0002 (Grade 1, outside 2-8) is draft; all 8 HoS reading notes in the player. Review pages: part 1 https://claude.ai/artifact/QcqcWAQF8gK4uX9H3QYgfT , part 2 https://claude.ai/artifact/2yiQyJdFkHHVnLdtLgppQZ | `claude/focused-cerf-9arl4f`, `claude/funny-thompson-f34ryz` (47 of 48 lessons ready by the checks, 9 rooms; card `pieces/reading-review-rooms.md`) | finish the fresh-review rounds; apply the HoS's 8 reading notes (`reviews/reading-hos-notes.md`) in the player; move onto the engine; each lesson's game half (key-word round in The Word Tower) |
| A8b | **Grade 2 "Why?" lesson** (the 6-step sample the HoS shaped) | sample page, NOT 2.0 code | `docs/curriculum-sampling/READING/` on `claude/inspiring-hawking-fi7rh0` | rebuild it on the engine inside the Review Rooms piece |
| A9 | **Kodesh: Chumash daily + Chumash & Timeline Lab** | **TIDY 12-18: FINISH**: no other 2.0 piece teaches Chumash daily (Kriyah Kingdom ends at reading Chumash, not learning it); next: onto the engine; QUIET since 11-26, IN | PRs #542, #532 | onto the engine; its game half is The Star Chart (paused) |
| A10 | **Math ladder sample, Block Builders workbook, Extras, Gallery** | IN | #438, #264, `gifted-darwin-v7advy`, `charming-shannon-e36b4o` | keep as reference pieces |
| J1 | **MISTAKES.md as checks** | J1 ready for the HoS to look at: https://github.com/tashbar-baltimore/tashbar-app/blob/claude/v2-all/docs/v2-all/MISTAKE-CHECKS.md (2026-12-18, session_01BjtXCSUdUnmMw86uCQ6vpm, lock `claude/claim-next-J1`, branch `claude/adoring-pascal-wrpfyi`; card `pieces/j1-mistake-checks.md`) | `docs/v2-all/program/mistakes.js`, kit test `v2/tests/mistakes.js` | **What fails today (500 lessons, 166 findings in 80 lessons; full list `MISTAKE-CHECKS.md`):** answer always in one place 72 (most in grammar: 44 lessons whose picks are written right-second and not shuffled, e.g. g2-1, g2-13, g2-23, g2-27, g2-29, g2-31); answer always the middle number 43 (g0-math miss, g3-math col3, frac3a, pv10k, g1-math takt and more); right choice too often the longest 20 (g5-math dfr6 8 of 10, reading r3-1, r3-7, r3-8, grammar g3-19, g3-44); answer never changes 26 (g1-math eqs 'Is it true?' always True, coins, g2-math fact1, fact2, len2, pv3, g8-math solve9, sys9); today's skill missing from the mixed review 2 (g4-math pv5a, pv5c); same question twice in a row 3 (mixed review into the check: g2-math share0, g3-math word3, g6-math fdp7); a wrong choice also right 0; keypad cannot type 0; words not taught (Word Study Level 2) 0. NEXT: fix the makers in a shared way (grammar: shufPicks for every lesson in gr-unit.js), lower the baseline; then the same checks on the game banks |
| V2FIX-1 | **MISTAKES.md as checks on the game banks** (Prompt A step 1) | MOVING (2026-12-18 18:55 UTC, session_01JPKZXGJnQ59BzEAjkVWuiZ): 10 game banks checked in the kit (`v2/tests/game-mistakes.js`); 23 left for owners (Case Files 2, Word Tower 1, Builders' Yard 19, Quiz Show 1: right answer said first in 739 of 862), list `GAME-MISTAKE-CHECKS.md` | `claude/claim-v2fix-1` (work on `claude/v2-all`) | HANDOFF `program/V2FIX1-HANDOFF.md`: steps 1 and 6 done; next step 4 (engine) with the Reading owner |

## B. Games (the second half of each lesson)

**HoS 12-15: every game moves into 2.0, into the one spot, next to its lessons. The 1.0 games stay as they are.** Job **B0 · Move the games into 2.0**: first Snowline, The Builders' Yard, The Case Files, The Switch Yard (each into `v2/app/games/<game>/`, on the 2.0 stage, preview money only), then The Sky Bridges, The Word Tower, The Harbour Pilot. Until a game is moved, its pictures are on the review page.


| Job | Game | Skills (its rungs) | State | Next step |
|---|---|---|---|---|
| B1 | **The Sky Bridges** | Math facts (Grade 2 add and take away to 20, Grade 3 times and divide) | DRAFT, not reviewed: rebuilt in 2.0 (`v2-sky-bridges`, `v2/app/games/sky-bridges/`); part two of g3-math times1-4 and div2 | a fresh review (G8); the Grade 2 fact lessons in 2.0 so A1-FX get their lesson |
| B2 | **The Word Tower** | vocabulary; key words of every reading lesson | LIVE, MOVING (`work-game-G-E1W-4`) | the key-word round for each reading lesson |
| B3 | **The handoff** (lesson opens its game by itself) | every rung with a game | MOVING (`work-flow-C-FLOW-2`, 12-14). 2.0: IN (2026-12-15, `claude/v2-handoff`): `v2/app/games/half.js` maps each lesson to its game level; g2-math pv1-pv4 → The Builders' Yard (`node v2/tests/half.js`) | next: every other game as its lessons and levels exist; "one line on his list" when 2.0 has a home list |
| B4 | **Snowline** | phonics (READ.PA, READ.PHON) | **J4 taken 2026-12-18 13:40 UTC by session_01NmKrThbgXUk5dK447PuD5S (lock `claude/claim-next-J4`): fresh review, fix every note, repeat to all 4+, G6 random tapping.** MOVING, IN (2026-12-15): rebuilt in 2.0, `v2/app/games/snowline/` (3D slope on the shared painted models, the painted skier, 68 levels, the judge, review + reinforce, gear he keeps); DRAFT, not reviewed: fresh review 1 said not ready (freeze, wrong sound lines, flat feel); its fixes 1-8 are in (`reviews/snowline.md`). Card `pieces/snowline.md`, branch `claude/v2-snowline` | excitement and feel (obstacles, a challenge per slope), second fresh review (G8), G6 tapping test, panorama pictures (ordered) |
| B5 | **The Builders' Yard** | place value, trading, fractions | MOVING, IN (taken over 2026-12-15 by session_0185JPkxckPduQExa89L85RN): `v2/app/games/yard/`, 13 levels = part two of g2-math pv1-pv4; the skill is the move in 11 of 13 levels (loading, trading across 9 and 0, tapping the wagons); rush orders, gold stones, the quarter rises; DRAFT, not reviewed (fresh review: G8 2, no wrong items, `reviews/builders-yard.md`). Pictures wait on order GAME-E5-2. | next: E1 and J4 as moves; fewer words; painted textures; then art and a new review (card `pieces/builders-yard.md`) |
| B6 | **The Case Files** | capitals, punctuation, usage | **J5 taken 2026-12-18 15:35 UTC by session_01WBvMWymsziSWuQW6gMYBVh (lock `claude/claim-next-J5`, branch `claude/happy-keller-38a0vn`): fresh review, fix every note, repeat to all 4+, G6 random tapping.** J5 so far: G6 PASSED (`v2/tests/case-monkey.js`, 5 min at both sizes, 0 errors); REV1 (`reviews/case-files-j5-rev1.md`): ingredients 3 3 3 3 4 4 3 4 4 3, G8 look 3 correct 3 excite 3 fun 3 feel 4; all 6 MUST FIX done (one list-comma rule, 14 wrong notes fixed); story/graphics/movement wait on 3G2's GDIR round, then REV2. MOVING, IN (2026-12-15): rebuilt in 2.0, `v2/app/games/case/` (3D Lanternford at dusk, a lantern lit per document, 21 levels = 536 documents from 1.0, the judge, review + reinforce, chapter tests pin the clues); DRAFT, not reviewed. Card `pieces/case-files.md`, branch `claude/v2-case-files` | fresh review; G6 random tapping; the handoff from the writing lessons once they are in 2.0 |
| B7 | **The Switch Yard** | **TIDY 12-18: not quiet** (last commit 2026-12-18 17:27; SW-GDIR-4 passed 12-17, card `pieces/switch-yard.md`), finish: waits on art GAME-E3-2; grammar | QUIET since 12-09, WAITS (art) | same |
| B8 | **The Harbour Pilot** | **TIDY 12-18: FINISH**: no other 2.0 game teaches decimals on a number line; next: its sample, chapter 1; number line, decimals | QUIET since 12-14 | sample, chapter 1 |
| B9 | **Midbar Dash** (kriyah speed) | kriyah | IN 2.0, DRAFT, in rebuild (12-16): `v2/app/games/midbar-dash/`, card `pieces/midbar-dash.md`; review 2: 3/4/3/3/3 | review 2 fixes under way (stars, end card, phone, words); then review 3 (all 5s) |
| B10 | Game kit (look, voice, checks) | **TIDY 12-18: SUPERSEDED** by the shared kit in `v2/app/stage/game-kit.js` (GSHARED, used by Case Files, Sky Bridges, Yard, Snowline, Market, Bakery, Word Tower); branch kept; all games | QUIET since 12-08 (`work-game-G-KIT-3`) | only what a game asks for |
| — | Paused by the HoS: The Star Chart, The Map Tower, The Sky Garden, The Kiddush Kitchen | | PAUSED | nothing |
| — | Not started: Measurement game, Shapes and graphs game, Fluency game, Balance game | | OPEN | after B4-B8 |

## C. 1.0 work that is stuck (blocks a clean move to 2.0)

| Job | What | State | Next step |
|---|---|---|---|
| C1 | **13 line-edit pull requests** (#1208-#1226, plain words in Grades 3-7) | tests fail + clash with main since 12-02 | merge main into each, fix, get them green (they go live by themselves) |
| C2 | #1411, #1336 (Chromebook controls), #1334 (Music Pavilion), #726 (blocks to 999), #1480 (parent replies) | tests fail | same: find the cause, fix, green, or close with a reason |
| C3 | ~25 lesson batch branches from 11-28 to 12-01 (`newlessons-*`, `work-G*-*`) with no pull request | **TIDY 12-18: SUPERSEDED**: all 23 branches (11-28 to 12-02 17:10) were built in the Round 2 shape before master prompt 5's gate (12-02 12:00 UTC: I can, builds on, review, proven order), so none passes the quality gate as it is; their units are rebuilt to prompt 5 by their unit's builder, never merged as they are; branches kept; QUIET 2 weeks | the lesson coordinator checks each against master prompt 5: finish, or mark "superseded" on the board |
| C4 | Staff portal pieces with no pull request (`hopeful-ride-zzon4y-*`: Class Chidon door, lessons as a spreadsheet, skill flow chart, subject for one boy, Teach it together) | **TIDY 12-18: SUPERSEDED**: the pieces are on main by other pull requests (src/PortalChidon.html, src/PortalFlow.html, Teach it together in src/PortalWeek.html, the CSV download; STAFF-FEATURES rows 17 and 31 built); branches kept; QUIET since 12-02 | open their pull requests (or fold them into one) |
| C5 | Old docs pull requests (#491, #517, #535, #548) | **TIDY 12-18: SUPERSEDED**: the gap board those 4 pull requests edit is replaced by STATUS.md and LANES.md (the one spot); they can be closed; QUIET since 11-26 | close as done |
| C6 | Keser (#1193, #1333, #1415, #1422) | wait for a Keser approver | not ours: Mrs. Heinemann's |

## D. Going live: not now (HoS 2026-12-15)

Nothing from 2.0 goes live for now. This one spot is the board where the HoS sees, for Grades 2-8, what each lesson and game looks like for a boy, what each lesson contains, and whether it is ready to launch. Launching comes later, piece by piece, each with his yes (he is a 2.0 approver).

**Focus now: Grades 2-8** (A2 Math, A8 Reading, A8b, A9 Kodesh; the games B0-B9). K-1 pieces (A3-A7) wait for later.

## Answered by the HoS (2026-12-15)
1. Kriyah Kingdom stays its own site for now.
2. The 2.0 lesson opens its game as the second half: yes. And the games themselves move into 2.0 (the 1.0 games stay).
3. Midbar Dash goes on.

## E. Jobs J1-J11 (claimed by lock branches `claude/claim-next-J<n>`)
| Job | Who | State | Next step |
|---|---|---|---|
| J2 | session_011PPoh7dQTVdUjpbgqAYbC3 | MOVING (17:45 UTC): **g2-math pv1-pv4 PREVIEW READY** (all 4s and 5s). **Yard B1-J4: every score 4+ except graphics 3** (0 wrong of 16,606; `reviews/yard-pv-j2-fix.json`). Handoff `docs/v2-all/pieces/J2-HANDOFF.md` | WAITS on paintings: Yard order GAME-E5-4 and lesson order J2-PV (both drafted, not sent: need the image account's address); then the ready line |

J3 ready for the HoS to look at: https://claude.ai/artifact/QcqcWAQF8gK4uX9H3QYgfT (part 1, T-0001 to T-0026; part 2: https://claude.ai/artifact/2yiQyJdFkHHVnLdtLgppQZ)

## G. Sign-up (HoS 2026-12-20)
| Job | What | State |
|---|---|---|
| SIGNUP | **Sign up a new boy for 2.0** (one at a time; HoS 2026-12-20) | MOVING (session_01JPKZXFr3ZXoSNG8nCrq5JK): server done and tested (branch `claude/v2-signup-server`); Royal Road doors next. HANDOFF `docs/v2-all/pieces/signup.md` |

## F. Math seats (HoS 2026-12-20: "We'll 100% finish math")

> **NEW (HoS 2026-12-20, later): `docs/v2-all/MATH-FINISH-PROMPT.md` takes math to the finish line.** Lessons to "Teach, practice, deepen" (seats L-K1, L-23, L-45, L-68), three action games carry the practice (G-SKI ski race, G-WATER water race, G-MOTO dirt-bike trail), F-LOOP does F4/F5/F7. No new work on The Builders' Yard, The Bakery, Market Street or the lock-filling Harbour Pilot (they keep serving their lessons until the action game has the level). Seats M1-M6 below finish their current step and move to the new seat that holds their work. Claim: lock branch `claude/claim-math-finish-<SEAT>`, then a line here.

| Seat | Who | State |
|---|---|---|
| G-SKI | session_01Ub8m75wP8Bo44KhBCJA47o, lock `claude/claim-math-finish-G-SKI`, 2026-12-20 | CLAIMED: reading Snowline, GREAT-GAMES, FOCUS-TRAINING; next: chapter 1 plan and the Builders' Yard lessons it takes. HANDOFF `docs/v2-all/pieces/G-SKI-HANDOFF.md` |
| G-WATER | session_01XZmJ1bEH2v8bRuYzH2NKJY, lock `claude/claim-math-finish-G-WATER`, 2026-12-20 | CLAIMED: reading Snowline, GREAT-GAMES, FOCUS-TRAINING, the Harbour item bank; next: chapter 1 plan (river, boat, buoys on a number line) and the Bakery/decimal lessons it takes. HANDOFF `docs/v2-all/pieces/G-WATER-HANDOFF.md` |
| G-MOTO | session_01Ub8m74rdbD4AdrvAk2kRrp, lock `claude/claim-math-finish-G-MOTO`, 2026-12-20 | CLAIMED: next: read Snowline, GREAT-GAMES, FOCUS-TRAINING; chapter 1 plan (trail, bike, jumps from his answer) and the lessons it takes. HANDOFF `docs/v2-all/pieces/G-MOTO-HANDOFF.md` |
| L-K1 | session_01XZmJ1f9wT8uuWy1pRr3bZT, lock `claude/claim-math-finish-L-K1`, 2026-12-20 | CLAIMED: reading the lesson shape and `g1-math/frev`; next: pick the first K-1 unit (Sky Bridges units first). HANDOFF `docs/v2-all/pieces/L-K1-HANDOFF.md` |
| L-23 | free | - |
| L-45 | free | - |
| L-68 | free | - |
| F-LOOP | free | - |

Old math seats (before the finish prompt):
| Seat | What | Who | State |
|---|---|---|---|
| M1 | Math K-2 lessons | session_01WBvMWzA3VnZy6ERdhw9c1x, lock `claude/claim-math-M1`, 2026-12-20 | **76 of 76 K-2 lessons meet every rule** (audit.py, mistakes.js 0, fresh reviews k1m-c/d/e, m1-relook-g12; new frev and cap1). WAITS: cap1 game half (M5). Proof on the math card, HANDOFF `docs/v2-all/pieces/math-M1-HANDOFF.md` |
| M2 | Math 5-8 lessons: build the missing (G5 2, G6 3, G7 1, G8 8), fix the 3 failing G8 | session_01Ub8m78pXi2xXNNvttUtgyX, lock `claude/claim-math-M2`, 2026-12-20 | MOVING: 12 lessons built and passed review (G6 vol7 prob7 quad7, G7 int8, G8 est9 rep9 pyth9 tran9 ang9 vol9 data9 table9; ribbis + heter iska taught in int8 per HoS); their 9 Sky levels (CH QU SI RD MV PA CS BP TW, each with a climbing rung 2) at 4 on ingredient 11 and plain words (sky-m2-levels-rev.json rev4). NOW (2026-12-20, M1's session is gone, so M2 took it): **the shared scene mode in pv.js** (`PV.run({ scene })`, the 'scene' kind, the grower inside the scene) with g1-math/frev as the sample (its kit is in art/), then the 12 lessons onto their scenes with the short try (F6). Pictures for the 12: ordered 2026-12-20 (M2-MATH-KITS.md). HANDOFF `docs/v2-all/pieces/M2-HANDOFF.md`
| M3 | The Builders' Yard: every level to GREAT-GAMES 4+, its picture orders | session_01RHWB46NiU4vYH19YunJa2r, lock `claude/claim-math-M3`, 2026-12-20 | MOVING (2026-12-20, upgrade prompt, games first): review 2 fixes (Q2 four places, board misses keep the board, commas); ingredient 11 review 1 = 3, then: each lesson its own level (half.js lv), K6 Put together, K7 Take away, R4 Is it about right?, re-teach on the same mistake twice with the picture, mixed review of earlier steps, plain words, bigger banks. Ingredient 11 re-review running. Open: conv6 line plot, pv5c compare, pv1 digit worth; graphics wait on art order GAME-E5-4 (HOS QUESTION: send it from the image account). HANDOFF: docs/v2-all/pieces/M3-HANDOFF.md |
| M4 | The Sky Bridges: every level to GREAT-GAMES (every score 4+), storm and fuse rules, its pictures | session_01Ub8m74rdbD4AdrvAk2kRrp, lock `claude/claim-math-M4`, 2026-12-20 | **MATH SEAT M4 DONE (2026-12-20, session_01Ub8m74rdbD4AdrvAk2kRrp). Proof: Sky test (v2/tests/sky-bridges.js) FAILS 0, OKS 15; game-mistakes: sky-bridges 98 levels, 3043 items, clean; fresh reviews rev4 + rev5 (docs/v2-gallery/reviews/sky-m4-rev4.json, sky-m4-rev5.json): all 11 GREAT-GAMES ingredients at 4, ingredient 11 It teaches 4, pairs EQ OE PT EL AZ PU PY 4, every card checked right; rev5 notes fixed after (phone crop of the chapter paintings, end card said once). Pictures: 11 chapter paintings GAMES-SKY-7 from art/ with catalog rows; nothing in play drawn in code; money only from the server (GameCore). Screens looked at: every chapter payoff at 390, c1 payoff at 1366, c10 at 390, the end card at 1366 and 390 (played EQ2 to the end), c7 and c9 places, the opening at 390 and 1366, the teach-again card (PU 1366, A3 390); 0 page errors.** HANDOFF `docs/v2-all/pieces/M4-HANDOFF.md` |
| M5 | The Bakery and Market Street: every level to GREAT-GAMES (every score 4+), their pictures | session_01RHWB4AFs5HA836FPH2kbsP, lock `claude/claim-math-M5`, 2026-12-20 | MOVING (2026-12-20, UPGRADE F1/F2): Market 17 levels, Bakery 8 (B4 Erev Shabbos rush); every pair matched to its lesson (m5-f1f2 fixes), earlier shops come back, same mistake twice sends him back to the teaching (posts half-teach), plain words; bakery.js 0 fails, game-mistakes clean; REV4 running. WAITS: pictures ordered 2026-12-20 (GAME7-BAKERY 1-10, GAME8-MARKET 9-11). HANDOFF `docs/v2-all/pieces/M5-HANDOFF.md` |
| M6 | Lesson to game: every math lesson K-8 opens its game level (half.js); Harbour Pilot for decimals | session_01Ub8m74rdbD4AdrvAk2kRrp (also M4), lock `claude/claim-math-M6`, 2026-12-20 | Harbour Pilot built in 2.0 for the 7 decimal lessons (test FAILS 0, game-mistakes clean), then STOPPED by MATH-FINISH-PROMPT (no new lock-filling work); it serves those lessons until G-WATER has levels; its bank.js/help.js are for G-WATER to reuse (M6-HANDOFF). Seat replaced by the MATH-FINISH seats. |

ANSWERED (M2, HoS 2026-12-20): "Interest is perfectly acceptable to teach about, but it should be noted that Jews cannot charge interest without doing a heter iska ... teach about a heter iska also for a moment in the lesson, and ... the Isser of Ribis for a moment." Done in int8 (teach1b). A rebbe looks at the kodesh line after it is live, as for all kodesh.

## H. Word Study and Spelling seats (2026-12-20: the next subject after math; card `docs/v2-all/pieces/word-study.md`, prompt `docs/v2-all/WORD-STUDY-PROMPT.md`)
| Seat | What | Who | State |
|---|---|---|---|
| WS1 | Maker upgrade (`ws-unit.js`: scene, acts, short try, reteach), then Levels K-1 | session_016N866vVn9ddNo1i3zy2wkE, lock `claude/claim-word-study-WS1`, 2026-12-20 | MOVING: maker upgrade LANDED (CHANGES.md 2026-12-20); picture order WS1-1 sent (22, Level 1 scenes); next: Level 1 maker (l1-unit.js) |
| WS2 | Level 2 (30 units) to the bar | session_01MRZDZLtJgZ9PoWfU6i9Kno, lock `claude/claim-word-study-WS2`, 2026-12-20 | MOVING: scenes and acts per unit, picture orders; lessons wait on WS1 maker |
| WS3 | Level 3: write 28 rows, build them | session_01MRZDZMAPpXnwDoENcex7qi, lock `claude/claim-word-study-WS3`, 2026-12-20 | MOVING: 28 rows written; picture orders WS3-1, WS3-2 sent; lessons wait on WS1 maker |
| WS4 | Level 4 (28) to the bar | session_016N866ut7J4quBHRzngUeSC, lock `claude/claim-word-study-WS4`, 2026-12-20 | MOVING: design for all 28 units and orders WS4-1..3 (sent by 01T5wrck) adopted; W1 lines fixed; ws1 on the new maker with a stand-in picture (waiting for art); next ws2. HANDOFF `pieces/word-study-WS4-HANDOFF.md` |
| WS5 | Level 5 (28) to the bar | session_01T5wrcjgr9cy41TZCzVnzJU, lock `claude/claim-word-study-WS5`, 2026-12-20 | MOVING: 28 scenes and acts designed, picture orders WS5-1 and WS5-2 sent (56); waiting on the maker upgrade (WS1) for ws1 |
| WS6 | Levels 6-8 (30) to the bar, build Level 8 (12) | session_01T5wrckMiz7NRSEWdjMijBZ, lock `claude/claim-word-study-WS6`, 2026-12-20 | MOVING: reading Levels 6-8; scenes and orders while the maker upgrade lands |
| WS7 | The Snowline as Word Study's game: GREAT-GAMES 4+, lesson-level pairs, send-back, comeback | free | - |
