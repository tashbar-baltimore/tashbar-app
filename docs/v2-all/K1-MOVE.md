# All K-1 learning and games: from 1.0 into 2.0 (Prompt F)

HoS 2026-12-18 (`docs/ASSESSMENT-2026-12-18.md` section 5, answer 4): "All of K-1 learning and games moves from 1.0 to 2.0", rebuilt the 2.0 way (the one spot, the lesson engine and `docs/LESSON-STAGE.md`, the Royal Road K-1 castle path). This replaces "K-2 another time".
**What he asked, in one line:** every lesson and game a K or Grade 1 boy has in 1.0 lives in 2.0, each skill as a lesson (first half) and its game level (second half), one ladder per subject in skill order, as stones on his castle's garden path; Kriyah is Kriyah Kingdom's (Prompt E), it only gets its stones here.

Seat: **K1M** on `docs/v2-all/program/LANES.md` (claim branch `claude/claim-v2-k1-move`). Work branch `claude/v2-all`.

---------------------------------------------------------------------------------------------------
## HANDOFF (keep current; newest first)
- **2026-12-18 (session_01RHWB49rnVv6aGdBmyKUErh):** claimed; inventory (section 1) and the ladders (section 2) written. Took over seat 2L0 (K-1 math lessons, quiet since 12-17 05:24) for Level K Math, since the K Math ladder is this job.
- **2026-12-18 later:** K-M1 built: `g0-math/look5` (+ K Numbers Peek as its game half; `half.js` `page` and the K Numbers kit's hand-back, CHANGES line). Played to Done at 1366 (3 stars) and 390 with misses (2 stars), 0 fails; mistakes.js 0; screens looked at (point box and dot cards fixed). Review asked: LANES row K1M-A.
- **2026-12-18 later 2:** K-M2 built (`g0-math/say10`, game half K Numbers Count and jump). Stage: `hear: true` (speaker on word choices) on in all 15 Level K lessons; all replayed 0 fails at 1366 and 390. `/k1/` review page and `v2/app/k1/ladder.js` (the castle path's data), on /all/; card `pieces/k1-move.md`. K1M-A now asks review of look5 + say10.
- **2026-12-18 later 3:** K1M-A PASSED (3G, `docs/v2-gallery/reviews/k1m-a-3g.json`); its notes done in look5. K-M3 built (`g0-math/count10`, game half K Numbers Give me); the put items no longer show '0 + n' (adding not taught yet). 0 fails at 1366 and 390; mistakes.js 0. K1M-B (say10 + hear buttons) in the queue.
- **2026-12-18 later 4:** K-M4 built (`g0-math/num05`: hear a number's name and tap it on big number cards (`compare` kind), write how many, which plate, zero; game half K Numbers Match the number). 0 fails at 1366 and 390; mistakes.js 0.
- **2026-12-18 later 5:** K-M5 built (`g0-math/num610`: 5 and some more on the ten frame, number names to tap, 6 and 9; game half K Numbers Bead push). 0 fails at 1366 and 390; mistakes.js 0.
- **2026-12-18 later 6:** K-M6 built (`g0-math/order10`: rank with commas (`it.sep`, CHANGES), just before, which comes first, hop back one; game half K Numbers Path race). 0 fails; mistakes.js 0.
- **Done (later 7):** K-M7 `g0-math/more10` (more, fewer, the same, one more, one less; Abba's bakery; rows spaced at random so long is not more; game half `more7.html`): replayed 1366 and 390 with misses, 0 FAIL; mistakes.js 0.
- **Done (later 8):** K-M8 `g0-math/parts5` (two parts make 3, 4, 5; Zeidy's red and yellow apples; put the rest, under the cup, tap every basket of 5; game half `shake8.html`): replayed 1366 and 390 with misses, 0 FAIL; mistakes.js 0. Numbers to 10 (K-M1..K-M8) are all built.
- **Done (later 9):** K-M22 `g0-math/sort` (sort blocks by color or by shape, count each box, the most and the fewest; game half K Shapes Clean-up boxes `/k-shapes/sort-colors.html`; the K Shapes kit now hands back to the lesson with ?from=lesson): replayed 1366 and 390, 0 FAIL; mistakes.js 0.
- **Done (later 10):** K-M23 `g0-math/kreview` (the Level K review: count, order, more, parts of 5, teen numbers; new idea: first find the job; game half K Numbers Graduation `grad-mixed.html`): replayed 1366 and 390, 0 FAIL; mistakes.js 0. **Every Level K Math rung K-M1..K-M23 now has an engine lesson.**
- **Exact next step:** Shapes lessons K-S1.. on the engine (game halves = K Shapes games, which now hand back with ?from=lesson). Then: when K1M-B (say10) passes in LANES, apply its notes to all K-M lessons and ask review of K-M3..K-M8 as K1M-C (MISTAKES 18: one review at a time). Meanwhile build K-M22 (sort and count) and K-M23 (K review), then the Shapes lessons (K-S1..) on the engine, then K English (K-R) in `v2/app/k-read/`.
- **(older)** **Exact next step:** K-M8 (`parts5`, two parts make 5; `shake8.html`). Then ask review of K-M3..K-M8 as K1M-C (after K1M-B passes). (older:) K-M6 (`num610`, `beads.html`), K-M6 (`order10`, `race6.html`), K-M7 (`more10`, `more7.html`), K-M8 (`parts5`, `shake8.html`); queue K-M3..K-M8 as K1M-C after K1M-B passes. Then the Shapes lessons (K-S), then K English (K-R) in `v2/app/k-read/`.
- **Exact next step (older 2):** K-M3 (`g0-math/count10`, count things to 10, one touch each; game half K Numbers Unit 3), then K-M4..K-M8; queue them as K1M-B only after K1M-A passes (MISTAKES 18).
- **Exact next step (older):** build rung **K-M1** (section 2.1): the first Level K Math lesson on the engine, `v2/app/g0-math/look5.js` (how many? see 1-5 at a glance) with K Numbers Unit 1 as its game half, every line spoken; then K-M2 to K-M8 (numbers to 10), one at a time, each reviewed. Then the ladder file `v2/app/k1/ladder.js` that the castle path reads (section 3).
- **What waits on what:**
  - The castle path code (`v2/app/royal/k1.js`) is on `claude/royal-road` / `claude/royal-lane4-k1`, **not yet in `claude/v2-all`**: wiring the stones (section 3) waits on the Royal Road builder bringing it in (BUILDER-PROMPT step 1). Until then the ladder file is built and tested on its own; the k1.js change is one function (`k1Packs`) written in section 3.
  - Kriyah stones wait on Prompt E's plan (`docs/kriah/INTO-2.0.md`) for the Kriyah Kingdom address of "his lesson for today".
  - Game halves marked "none yet" wait on the game seats (2G Builders' Yard, 2G2 Sky Bridges, GAME8 Market Street, 1G Snowline). Ask them by a LANES note; never build a second copy of a game.
  - Pictures: K world kit order (section 5) waits on the image account; build with library art first (`art/CATALOG.md`: g1-*, core-f-cast-*, kn-*, ks-*, kabc-*).

---------------------------------------------------------------------------------------------------
## 1. Inventory: everything a K or Grade 1 boy has in 1.0, and its 2.0 home

### 1.0, how a K-1 boy gets it today
`src/K1Only.html` (rows K1-K5 in `docs/one-door/STUDENT-FEATURES.md`): roster grade 0 or 1 (server `klMe`) gets ONE full-screen game path, his grade only, subject tabs, the next game unlocks when the one before is passed (best check score 2+), no pop-ups, no menus, no money bar. Packs (each has `LIST`, the skill order):

| Pack (1.0) | Grade | Games | Where | Built from |
|---|---|---|---|---|
| KL "Numbers" (`window.KL`) | K | 17 | `packs/KLessons.html` | One Bite K lessons |
| KR "ABC" (`window.KR`) | K | 14 | `packs/KReading.html` | `kread/` (reading-lessons.js, build_read.py) |
| KK "Kriyah" (`window.KK`) | K (L01), Grade 1 (L02) | 47 (20 L01, 8 L02, rest later) | `packs/KKriyah.html` | `kkriyah/` |
| G1M "Numbers" | 1 | 22 | `packs/G1Math.html` | One Bite Level 2 |
| G1R "Reading" | 1 | 13 | `packs/G1Reading.html` | One Bite Level 2 |
| Not on the K-1 path (One Bite lesson data only): KWR K Writing 9, G1W Grade 1 Writing 9, KSC K Science and Social Studies 18, G1S Grade 1 Science 30, KEL Electives (logic, speaking, music, art; L01-L04) 40 | K, 1 | 106 | `packs/KWriting.html`, `G1Writing.html`, `KScience.html`, `G1Science.html`, `KElectives.html` | One Bite |

### 1.1 K Math (1.0 KL, 17 games) → 2.0
| 1.0 id | 1.0 game | Skill | 2.0 already | Missing | 2.0 home (rung, section 2.1) |
|---|---|---|---|---|---|
| MATH.NUM.L01.01 | Hat Match | see and match how many, 0-10 | k-numbers U1 (games, live), U4-U5 | engine lesson | K-M1, K-M4, K-M5 |
| MATH.NUM.L01.02 | Count the Stars | count each one once | k-numbers U3 (live); g0-math/count (to 20, engine) | engine lesson to 10 | K-M3, K-M15 |
| MATH.NUM.L01.03 | Number Names | read and write numbers 0-20 | k-numbers U4, U5, U13; g0-math/teen | engine lesson 0-10 | K-M4, K-M5, K-M14 |
| MATH.NUM.L01.04 | Which Is More? | more, less, same | k-numbers U7 (live); g0-math/more (to 20) | engine lesson to 10; game for to-20 | K-M7, K-M18 |
| MATH.NUM.L01.05 | Count to 100 | count by ones and tens to 100 | k-numbers U14 (PR stack); g0-math/tens; Yard K5 | U14 rebuilt on live 1-8 | K-M19 |
| MATH.NUM.L01.06 | Start Anywhere | count on, after and before | k-numbers U2, U6 (live); g0-math/next, miss | engine lesson to 10; games for to-20 | K-M2, K-M6, K-M16, K-M17 |
| MATH.OPS.L01.02 | Put Together, Take Away | join, take away within 10 | k-numbers U11, U12 (PR stack); g0-math/join, take; Yard K4 | U11-12 rebuilt on live 1-8 | K-M11, K-M12 |
| MATH.OPS.L01.01 | Add It Up | add or take away? stories | g0-math/which | game half | K-M13 |
| MATH.OPS.L01.03 | Break It Apart | two parts make the whole | k-numbers U8 (live), U9 (PR stack); g0-math/parts | engine lesson parts of 5; U9 rebuilt | K-M8, K-M9 |
| MATH.OPS.L01.04 | Ten Friends | what makes 10 | k-numbers U10 (PR stack); g0-math/ten; Yard K3 | U10 rebuilt | K-M10 |
| MATH.PV.L01.01 | Teen Tens | 11-19 as ten and some more | k-numbers U13 (PR stack); g0-math/teen; Yard K2 | U13 rebuilt | K-M14 |
| MATH.GEO.L01.01 | Shape Names | name flat shapes | k-shapes find-* games (own engine) | engine lessons | Shapes K-S1..S5 |
| MATH.GEO.L01.02 | Where Is It? | above, below, beside, between | g0-math/where; Market fruit shelf; k-shapes where-is-it | — | K-M21 |
| MATH.MEAS.L01.01 | Longer or Shorter | compare length | g0-math/long; Market ribbon shop; k-shapes big-and-small, heavy-and-light | — | K-M20; Shapes K-S9, K-S10 |
| MATH.STAT.L01.01 | Sort and Count | sort, then count each pile | k-shapes sort-colors (Clean-up boxes) | engine lesson | K-M22 |
| MATH.GEO.L01.03 | Build Shapes | build and compose shapes | k-shapes build-shapes, shape-party-1..3, solid-shapes, flat-or-solid | engine lessons | Shapes K-S6..S8 |
| MATH.MIX.L01.01 | Mixed Review | everything | k-numbers U15 graduation, k-shapes graduation | rebuilt | K-M23, K-S14 |

### 1.2 Grade 1 Math (1.0 G1M, 22 games) → 2.0
2.0 has **25 engine lessons** in `v2/app/g1-math/` (seat 2L0; batches L1-MATH-A to F, A-E passed review; F in re-review) and the older 3D units `unit1.html` (Orchard Hill, count to 120) and `unit2.html` (the Harbor, count on and back), which are games, not lessons. Every 1.0 G1M skill has a 2.0 lesson:

| 1.0 id | Skill | 2.0 lesson(s) | Game half now | Missing |
|---|---|---|---|---|
| NUM.L02.01 | count to 120 | count20, tens1 | Builders' Yard (Little Yard) | 101-120 (Orchard Hill unit1 as its game: rung G1-M3) |
| OPS.L02.03 | hop on, hop back | cback | Sky Bridges C1 | — |
| OPS.L02.04 | doubles | dbl | Sky Bridges A2, A4 | — |
| OPS.L02.05 | make a ten | ten | Sky Bridges A3 | — |
| OPS.L02.01 | facts within 20 | add1 | Sky Bridges A1 | — |
| OPS.L02.02 | add and take with blocks | addsub | Sky Bridges S1 | — |
| OPS.L02.06 | missing number | miss | Sky Bridges A7 | — |
| OPS.L02.07 | add three numbers | add3n | none yet | game level (2G2) |
| OPS.L02.08 | equal sign | eqs | none yet | game level (2G2) |
| OPS.L02.09 | story problems | story | none yet | game level |
| PV.L02.01 | tens and ones | tens2, tens3, tens4, pv1 | Builders' Yard | — |
| PV.L02.02 | compare >, <, = | cmp | Builders' Yard | — |
| PV.L02.03 | 10 more, 10 less | tenml | Builders' Yard | — |
| OPS.L02.10 | add tens | addt | Builders' Yard | — |
| OPS.L02.11 | take away tens | takt | Builders' Yard | — |
| MEAS.L02.01 | measure with units | meas | Market ribbon counter | — |
| MEAS.L02.02 | time, hour and half hour | clock | Market tower clock | — |
| MEAS.L02.03 | coins | coins | Market fruit stall | — |
| STAT.L02.01 | picture graphs | graph | Market "What we sold" | — |
| GEO.L02.01 | shapes by their rules | shp | Market sign-maker | — |
| GEO.L02.02 | halves and quarters | half | The Bakery B1 | — |
| MIX.L02.01 | mixed review | none (program row "Add and take away review, book 1.4" is empty) | — | engine review lesson (G1-M27) |

### 1.3 K Reading and letters (1.0 KR 14 + KWR 9) → 2.0
2.0 has **K ABC** (`v2/app/k-abc/`, own 3D engine, year map `v2/curriculum/k-abc/MAP.md`, 14 units): Units 1-3 and Review A in v2-all; Unit 4 on branch `v2-k-abc-unit4` (not in); a calm sample (`v2-k-abc-calm`, not in). No engine lessons.

| 1.0 id | 1.0 game | 2.0 K ABC unit (MAP.md) | Built in 2.0 | 2.0 home (rung, 2.3) |
|---|---|---|---|---|
| READ.PA.L01.01 | Book Explorer | U1 Ears On (left to right) | U1 games | K-R1 |
| READ.PA.L01.02 | Rhyme Time | U1 | U1 | K-R2 |
| READ.PA.L01.03 | Clap the Beats | U1 | U1 | K-R3 |
| READ.PA.L01.04 | First Sound Detective | U1 | U1 | K-R4 |
| WRIT.HAND.L01.01 | Pencil Power | U1 (finger paths) | U1 | K-R1..R4 (trace warm-ups) |
| READ.PHON.L01.02 | Sound Match | U2-U6 letter kit | U2, U3, RevA; U4 on branch | K-R5..R30 |
| WRIT.HAND.L01.02 | Letter Builder | U2-U6 trace in each kit | U2, U3 | same rungs |
| READ.PA.L01.05 | Blend It | U2, U3 blending; U9 | U2, U3 | K-R9, K-R14, K-R37 |
| READ.PA.L01.06 | Chop It | U3 sound boxes; U9 | U3 | K-R14, K-R37 |
| READ.PHON.L01.01 | Letter Lineup | U7 letter names, ABC song | none | K-R33 |
| WRIT.HAND.L01.03 | Small Letters | U7 Tatty letters and small letters | none | K-R34 |
| WRIT.HAND.L01.04 | Name Writer | U7 | none | K-R34 |
| READ.PHON.L01.03 | Short Vowel Sounds | U8 | none | K-R35 |
| READ.PHON.L01.04 | Read CVC | U8 | none | K-R36 |
| LANG.MECH.L01.01 | Sound It Out | U9 every sound | none | K-R37 |
| READ.FLU.L01.01 | Snap Words | U10 heart words | none | K-R38, K-R39 |
| WRIT.SENT.L01.01 | My First Sentence | U11 | none | K-R41 |
| LANG.GRAM.L01.01, .02 | Naming Words, Action Words | U11 | none | K-R42 |
| READ.COMP.L01.01, .02 | Tiny Tales, Story Listener | U13 little stories | none | K-R44, K-R45 |
| READ.MIX.L01.01, WRIT.MIX.L01.01 | Mixed Review | RevA/B/C, U14 graduation | RevA | K-R15, K-R32, K-R40, K-R46 |

### 1.4 Grade 1 Reading (1.0 G1R 13 + G1W 9) → 2.0
2.0 has **Word Study Level 1** (`v2/app/g1-words/ws1..ws16b`, 21 engine lessons on the Level 1 maker `l1-unit.js`, seat 1L0; all with Snowline as the game half) and **reading comprehension Level 1** (program rows RDG.L01.01-05, planned for seat RD, not built; `T-0002` is a Grade 1 Review Room draft).

| 1.0 id | 1.0 game | 2.0 now | Missing | Rung (2.4) |
|---|---|---|---|---|
| READ.PA.L02.01 | Swap a Sound | ws1-ws5 (short vowels, swap a sound) | — | G1-R1..R5 |
| READ.PHON.L02.02 | Blend Builders | ws6 blends | — | G1-R7 |
| READ.PHON.L02.01 | Digraph Duo | ws7, ws8, ws8b, ws8c | — | G1-R8..R11 |
| READ.LV.L02.01 | Magic E | ws9, ws10, ws11 | — | G1-R12, R14, R15 |
| READ.LV.L02.02 | Vowel Teams 1 | ws9b, ws12, ws13, ws14, ws16, ws16b | — | G1-R13, R16..R18, R20, R21 |
| (none) | r-controlled | ws15 | — | G1-R19 |
| READ.PHON.L02.03 | Two-Part Words | none | engine lesson (1L0's maker) | G1-R22 |
| READ.PHON.L02.04 | Ending Smart (-s, -ed, -ing) | none | engine lesson | G1-R23 |
| READ.FLU.L02.01 | Snap Words 2 | heart words inside ws units | one heart-words review lesson | G1-R24 |
| READ.FLU.L02.02 | Smooth Reader | none | fluency lesson (read a decodable story aloud with the guide) | G1-R25 |
| READ.VOC.L02.01 | Word Sort | sorts inside ws units | — (taught in each unit) | — |
| READ.LIT.L02.01, READ.COMP.L02.01 | Story Parts, Ask and Answer | RDG.L01.01-05 planned (RD) | 5 lessons | G1-R26..R30 |
| LANG.GRAM.L02.01-.03, LANG.MECH.L02.01-.03, WRIT.SENT.L02.01, WRIT.HAND.L02.01 | G1 Writing (One or Many, Describing Words, Then and Now, Asking or Telling, Proper Names, Pattern Speller, Tell What Happened, Neat Lines) | grammar/ starts at Level 2 | 7 lessons (grammar maker `gr-unit.js` at Level 1) | G1-W1..W7 |
| READ.MIX.L02.01 | Mixed Review | none | review lesson | G1-R31 |

### 1.5 K Shapes → 2.0
2.0 has **K Shapes** (`v2/app/k-shapes/`, 25 games on its own kit `kit.js`; PRs 257, 260, 293, 301; no engine lessons). It covers 1.0 MATH.GEO.L01.01 and .03 (and the sort, compare and pattern skills). Ladder 2.2.

### 1.6 Kriyah (1.0 KK 47) → Kriyah Kingdom (Prompt E)
Not built here. 1.0 KK L01 (20 games) and L02 (8) and the 2.0 K Kriyah Units 1-10 fold into Kriyah Kingdom (`docs/kriah/INTO-2.0.md`, Prompt E). On the castle path they are **Kriyah stones** that open Kriyah Kingdom's lesson for today (section 3).

### 1.7 Not on the 1.0 K-1 path: K-1 Science and world, Electives (KSC 18, G1S 30, KEL 40)
K1Only shows a K-1 boy only Math, Reading and Kriyah, so these One Bite lessons reach him only if a teacher opens them. Their 2.0 home: a later **Science and world** ladder and an **Electives** shelf on the castle path, after Math and English are on it. HOS QUESTION: should K-1 Science, Social Studies and Electives (logic, speaking, music, art) become stones on the K-1 garden path, or stay out of K-1 as in 1.0 today?

### 1.8 The K-1 features (STUDENT-FEATURES rows K1-K5) → 2.0
| Row | 1.0 | 2.0 home |
|---|---|---|
| K1 who | roster grade 0/1 (`klMe`), or map all Level ≤ 2 | `royal/k1.js isK1()`: grade from the server only (K1-CASTLE section 1); the "map all Level ≤ 2" guess is dropped on purpose (never K-1 by a guess) |
| K2 path | full-screen path, skill order, next unlocks, peek of 3, "N more" | the garden path: stones in ladder order, the next glows, done = gold star, up to 3 quiet locked stones after (K1-CASTLE 5) |
| K3 game window | full screen, voice bridge, retry | the castle's game frame (`k1Game`), the stage's guide voice |
| K4 no pop-ups, no menus, no money bar | K1Only wraps | the castle has no pop-ups; the money jar is the stage's (server-set) and My Jar door |
| K5 depends on old pieces | SignOutBar, QuestPage, Speed.js | none: 2.0 sign-in and save |

---------------------------------------------------------------------------------------------------
## 2. The ladders: one per subject, K and Grade 1. Every rung = a lesson (first half) + its game level (second half), in skill order
Status: **built** (on the engine, reviewed or in review), **game** (only the game half exists), **to build**, **rebuild** (exists, must move onto the engine / the live Units 1-8).
Decided (2026-12-18, K1M) and why:
- **K Numbers Units 1-15 become game halves, not lessons.** They are games (own engine, `frame.js`/`kit.js`), loved and live (1-8). The lesson half of each rung is an engine lesson in `g0-math/` (the guide speaks every line). Units 9-15 are rebuilt on the live Units 1-8 (STATUS A4) as the game halves of K-M9..K-M14, K-M19, K-M23. So nothing is built twice and nothing live is thrown away.
- **Numbers to 10 come first** (HoS 2026-12-18: "learn their numbers as the most basic entry"); then parts and making 10, add and take away, then the teens and to 20 (Mrs. Khaver's 10-20 book order for g0-math), then to 100, measuring, position, sorting.
- **K ABC units become game halves too**; each letter or skill gets a short engine lesson (K: 8 practice items, every line spoken, big pictures) in front of it.
- **Kriyah**: its stones come from Kriyah Kingdom's own ladder; we never re-order it.

### 2.1 Math, Kindergarten (K-M)
| Rung | Skill ("I can ...") | Lesson (first half) | Game level (second half) | Status |
|---|---|---|---|---|
| K-M1 | see how many, 1 to 5, at a glance | g0-math/look5 | k-numbers U1: Peek (`peek.html`) | built, PASSED (K1M-A) |
| K-M2 | count to 10 from any number, and back | g0-math/say10 | k-numbers U2: Count and jump (`jump.html`) | built, review asked (K1M-A) |
| K-M3 | count things, one touch each, to 10 | g0-math/count10 | k-numbers U3: Give me (`giveme.html`) | built (review with K1M-C) |
| K-M4 | read and write 0 to 5 | g0-math/num05 | k-numbers U4: Match the number (`match4.html`) | built (review with K1M-C) |
| K-M5 | read and write 6 to 10 | g0-math/num610 | k-numbers U5: Bead push (`beads.html`) | built (review with K1M-C) |
| K-M6 | numbers in order to 10: just before, smallest to biggest | g0-math/order10 | k-numbers U6: Path race (`race6.html`) | built (review with K1M-C) |
| K-M7 | more, less, the same, to 10 | g0-math/more10 | k-numbers U7 More or less (`more7.html`) | built (review with K1M-C) |
| K-M8 | two parts make 5 | g0-math/parts5 | k-numbers U8 Parts of 5 | built (review with K1M-C) |
| K-M9 | two parts make the whole, to 10 | g0-math/parts | k-numbers U9 Parts of 10 | lesson built; game rebuild |
| K-M10 | what makes 10 | g0-math/ten | k-numbers U10 Making 10; Yard K3 | built; U10 rebuild |
| K-M11 | put together | g0-math/join | k-numbers U11; Yard K4 | built; U11 rebuild |
| K-M12 | take away within 10 | g0-math/take | k-numbers U12; Yard K4 | built; U12 rebuild |
| K-M13 | add or take away? stories | g0-math/which | k-numbers U12 story stops | built; game rebuild |
| K-M14 | 11 to 20 is 10 and some more | g0-math/teen | k-numbers U13 Teen numbers; Yard K2 | built; U13 rebuild |
| K-M15 | count each one once, to 20 | g0-math/count | Yard K1 Count the blocks | built |
| K-M16 | after and before, to 20 | g0-math/next | none yet | built; game ask (2G) |
| K-M17 | missing numbers to 20 | g0-math/miss | none yet | built; game ask (2G) |
| K-M18 | more and less to 20 | g0-math/more | none yet | built; game ask (2G) |
| K-M19 | count to 100 by ones and tens | g0-math/tens | k-numbers U14 Counting to 100; Yard K5 | built; U14 rebuild |
| K-M20 | longer and shorter | g0-math/long | Market ribbon shop | built |
| K-M21 | where is it? | g0-math/where | Market fruit shelf | built |
| K-M22 | sort, then count each pile | g0-math/sort | k-shapes sort-colors (Clean-up boxes) | built (review with K1M-C) |
| K-M23 | everything this year | g0-math/kreview | k-numbers U15 Graduation | built (review with K1M-C) |

### 2.2 Shapes, Kindergarten (K-S)
Lessons in `g0-math/` (engine); games are the K Shapes games (`k-shapes/`, own kit: moved onto the stage frame when rebuilt).
| Rung | Skill | Lesson | Game | Status |
|---|---|---|---|---|
| K-S1 | circles | g0-math/circle | k-shapes find-circles | to build; game built |
| K-S2 | squares | g0-math/square | find-squares | to build; game built |
| K-S3 | triangles | g0-math/triangle | find-triangles | to build; game built |
| K-S4 | rectangles | g0-math/rect | find-rectangles | to build; game built |
| K-S5 | hexagons | g0-math/hexagon | find-hexagons | to build; game built |
| K-S6 | count sides and corners | g0-math/corners | count-corners, mystery-shape, fix-shape | to build; games built |
| K-S7 | flat or solid | g0-math/solid | flat-or-solid, solid-shapes | to build; games built |
| K-S8 | build with shapes | g0-math/buildshp | build-shapes, shape-party-1..3 | to build; games built |
| K-S9 | big and small | g0-math/bigsmall | big-and-small | to build; game built |
| K-S10 | heavy and light | g0-math/heavy | heavy-and-light | to build; game built |
| K-S11 | sort by color, shape, size | (K-M22) | shape-sorter, sort-colors | with K-M22 |
| K-S12 | patterns: what comes next | g0-math/pattern | pattern-train, what-comes-next, copy-and-sing | to build; games built |
| K-S13 | fix the pattern; line them up | g0-math/pattern2 | fix-the-pattern, line-them-up | to build; games built |
| K-S14 | shapes all year | (K-M23) | k-shapes graduation | with K-M23 |
(where-is-it belongs to K-M21.)

### 2.3 English reading and letters, Kindergarten (K-R)
Lessons in `v2/app/k-read/` on the engine (K: every line spoken, pictures carry the words); games are the K ABC games (`k-abc/`). **WS1 2026-12-20: K-R1..K-R15 built** (maker `k-read/kr-unit.js`, table `k-read/mk.js`, one file per rung `rN.js`; game halves in `games/half.js`; K ABC `play.html?from=lesson` hands back). K-R16 on wait for their K ABC games (Units 4-14); the maker already has the acts (letter, start, two piles, build).
| Rung | Skill | K ABC game half | Status |
|---|---|---|---|
| K-R1 | books go left to right, top to bottom | U1 opener/print game | lesson BUILT `k-read/r1` (WS1); game built |
| K-R2 | hear rhymes | U1 rhyme game | lesson BUILT (WS1, `k-read/`); built |
| K-R3 | clap word parts | U1 clap game | lesson BUILT (WS1, `k-read/`); built |
| K-R4 | hear the first sound | U1 first-sound game | lesson BUILT (WS1, `k-read/`); built |
| K-R5..K-R8 | s, a, t, p (one rung each: meet, trace, hunt) | U2 letter kits | lesson BUILT (WS1, `k-read/`); built |
| K-R9 | blend s a t p into words | U2 blend game | lesson BUILT (WS1, `k-read/`); built |
| K-R10..K-R13 | i, n, m, d | U3 letter kits | lesson BUILT (WS1, `k-read/`); built |
| K-R14 | hear 2-3 sounds in a word (sound boxes) | U3 sound boxes | lesson BUILT (WS1, `k-read/`); built |
| K-R15 | review A | U-RA | lesson BUILT (WS1, `k-read/`); built |
| K-R16..K-R20 | g, o, c, k, e | U4 (brought into v2-all 2026-12-20 by WS1) | BUILT (`k-read/r16..r20`, game halves: the U4 sound hunts) |
| K-R21..K-R26 | u, r, h, b, f, l | U5 | BUILT 2026-12-21 (WS1; 18-question practice until the U5 game exists; ff ll ss wait for the U5 game) |
| K-R27..K-R31 | j, v, w, y, z | U6 | BUILT 2026-12-21 (WS1; x and qu are read in K-R32) |
| K-R32 | review B: read words with x and qu | Review B | BUILT 2026-12-21 (WS1) |
| K-R33 | letter names, the ABC song | U7 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R34 | capital and small letters; write my name | U7 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R35 | short vowel sounds | U8 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R36 | read a short word (CVC) | U8 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R37 | every sound in a word | U9 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R38, K-R39 | heart words (two rungs) | U10 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R40 | review C | Review C | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R41 | my first sentence | U11 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R42 | naming words and action words | U11 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R43 | sh, ch, th; -s for more than one | U12 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R44, K-R45 | little stories: listen, then read | U13 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |
| K-R46 | graduation | U14 | BUILT 2026-12-21 (WS1; 18-question practice, no game half yet) |

### 2.4 Math, Grade 1 (G1-M): `v2/app/g1-math/`, all built (book order, program.json Math grade 1)
G1-M1 count20 · G1-M2 tens1 · G1-M3 count to 120 (lesson to build: `g1-math/c120`; game Orchard Hill `unit1.html` on the stage frame) · G1-M4 tens2 · G1-M5 tens3 · G1-M6 tens4 · G1-M7 addt · G1-M8 dbl · G1-M9 pv1 · G1-M10 cback · G1-M11 clock · G1-M12 ten · G1-M13 add1 · G1-M14 addsub · G1-M15 miss · G1-M16 add3n · G1-M17 cmp · G1-M18 tenml · G1-M19 takt · G1-M20 eqs · G1-M21 story · G1-M22 coins · G1-M23 meas · G1-M24 shp · G1-M25 half · G1-M26 graph · G1-M27 review (to build). Game halves as in 1.2; Harbor `unit2.html` becomes the game half of cback (with Sky Bridges C1). Missing game levels: add3n, eqs, story, clock-to-hour fine (Market), review.

### 2.5 English reading, Grade 1 (G1-R, G1-W)
G1-R1..R21: g1-words ws1, ws2, ws3, ws4, ws5, ws5b, ws6, ws7, ws8, ws8b, ws8c, ws9, ws9b, ws10, ws11, ws12, ws13, ws14, ws15, ws16, ws16b (built; Snowline) · G1-R22 two-part words (g1-words/parts, BUILT 2026-12-21) · G1-R23 endings -s, -ed, -ing (g1-words/ends, BUILT 2026-12-21) · G1-R24 heart words review · G1-R25 smooth reading · G1-R26..R30 RDG.L01.01-05 (who and what; where and when; word bank; retell first, next, last; the middah) · G1-W1..W7 Level 1 grammar and writing (one or many; describing words; then and now; asking or telling; proper names; neat lines and a sentence; tell what happened) · G1-R31 review. Built: R1-R21. To build: the rest (R22-R25 with 1L0's maker; R26-R30 with RD; W1-W7 with the grammar maker).

### 2.6 Kriyah (K-K, G1-K): Kriyah Kingdom's own ladder
Stones only; their order and content are Kriyah Kingdom's (`docs/kriah/ONE-LADDER.md`, Prompt E).

---------------------------------------------------------------------------------------------------
## 3. On the path (the castle's garden path, `v2/app/royal/k1.js`)
- One data file, `v2/app/k1/ladder.js` (`self.K1_LADDER = { 0: {Math:[...], Shapes:[...], English:[...], Kriyah:'kingdom'}, 1: {...} }`), each rung `{id, name, lesson, game, pic}` in the order of section 2. The castle's `k1Packs(grade)` reads it in place of reading `k-numbers/units.js` and `k-kriyah/units.js` directly; nothing else changes in k1.js (it already shows only assigned stones plus 3 quiet ones, the next glows, done = gold star).
- A rung's stone opens its lesson (`/g0-math/<id>.html?k1=1`); the lesson's one gold button at Done opens its game half (`games/half.js`, 'half-done' returns him to the path). Done = the lesson's Done with its game half played (the star).
- Kriyah stones open Kriyah Kingdom's lesson for today (address from Prompt E's INTO-2.0 plan).
- Assigned ids: the castle's `k1FromDay` takes `nk:<id>` and `kk:<id>`; this job adds `k1:<rung id>` (e.g. `k1:K-M1`).

## 4. Checks every rung passes before its card says ready
LESSON-STAGE section 0 (all five) · every MISTAKES line (script: `node docs/v2-all/program/mistakes.js <pages> -v`) · `G2ONLY=g0-math/<id> node v2/tests/g2-math-pv.js` (Done at 1366 and 390, with misses) · `node v2/tests/half.js` · a fresh review (every answer right, no score under 3) in `docs/v2-all/reviews/` · K rules: full screen, no pop-ups, his grade only, skill order, every line spoken, at most 8 practice items for K.

## 5. Pictures
Library first (`art/CATALOG.md`): g1-* storybook sets, core-f-cast-*, the k-numbers, k-shapes and k-abc art. A K world kit (the cast in 6-8 poses, 4-6 backgrounds, 30-60 cut-outs) is ordered only after the catalog search, by email to the image account (numbered list, file names, screen, size, exact prompt), after checking the Art Inbox and issue #1489.
